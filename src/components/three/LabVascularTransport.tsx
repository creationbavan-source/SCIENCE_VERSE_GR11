import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type VascularElement =
  | 'vessel'
  | 'tracheid'
  | 'xylem-support'
  | 'sieve-tube'
  | 'companion-cell'
  | 'phloem-support';

type VascularFocus = 'both' | 'xylem' | 'phloem';

const VASCULAR_INFO: Record<
  VascularElement,
  { name: string; tissue: string; status: string; functionText: string; color: string }
> = {
  vessel: {
    name: 'Xylem Vessel Element',
    tissue: 'Xylem (Complex Permanent Tissue)',
    status: 'Dead at maturity · Dissolved end walls · Lignified rings',
    functionText:
      'Placed end-to-end with completely dissolved cross-walls to form continuous hollow tubes that transport water and mineral salts upward (unidirectional) from roots to leaves.',
    color: '#38bdf8',
  },
  tracheid: {
    name: 'Tracheid',
    tissue: 'Xylem (Complex Permanent Tissue)',
    status: 'Dead at maturity · Tapering ends · Lateral pits',
    functionText:
      'Elongated spindle-shaped dead cells with thick lignified walls and lateral pits; water passes upward from tracheid to tracheid through pits.',
    color: '#7dd3fc',
  },
  'xylem-support': {
    name: 'Xylem Fibre & Xylem Parenchyma',
    tissue: 'Xylem Supporting & Living Cells',
    status: 'Xylem Fibre (Dead) · Xylem Parenchyma (Living)',
    functionText:
      'Xylem fibres have thick lignified walls for mechanical strength. Xylem parenchyma is the ONLY living cell type in xylem, storing food and aiding lateral water conduction.',
    color: '#fbbf24',
  },
  'sieve-tube': {
    name: 'Sieve Tube Element & Sieve Plates',
    tissue: 'Phloem (Complex Permanent Tissue)',
    status: 'Living at maturity · Lacks nucleus · Perforated sieve plates',
    functionText:
      'Elongated living cells joined end-to-end by perforated transverse sieve plates with sieve pores. Translocates synthesized organic food (sucrose) bidirectionally (up and down).',
    color: '#c084fc',
  },
  'companion-cell': {
    name: 'Companion Cell',
    tissue: 'Phloem (Complex Permanent Tissue)',
    status: 'Living · Prominent nucleus & dense cytoplasm',
    functionText:
      'Closely associated alongside each sieve tube element; its active nucleus and mitochondria regulate metabolic activities and food loading in the adjacent sieve tube.',
    color: '#34d399',
  },
  'phloem-support': {
    name: 'Phloem Parenchyma & Phloem Fibre',
    tissue: 'Phloem Storage & Mechanical Cells',
    status: 'Phloem Parenchyma (Living) · Phloem Fibre (Dead)',
    functionText:
      'Phloem parenchyma stores organic food laterally, while thick-walled lignified phloem fibres provide mechanical support — the ONLY dead cells in phloem tissue.',
    color: '#f472b6',
  },
};

const PORE_ANGLES = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2);

const VascularScene: React.FC<{
  focus: VascularFocus;
  selected: VascularElement;
  onSelect: (e: VascularElement) => void;
  flowRunning: boolean;
  flowSpeed: number;
  showLabels: boolean;
}> = ({ focus, selected, onSelect, flowRunning, flowSpeed, showLabels }) => {
  const waterParticlesRef = useRef<THREE.InstancedMesh>(null);
  const foodUpRef = useRef<THREE.InstancedMesh>(null);
  const foodDownRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const timeRef = useRef(0);

  const showXylem = focus === 'both' || focus === 'xylem';
  const showPhloem = focus === 'both' || focus === 'phloem';
  const xylemShift = focus === 'xylem' ? 1.45 : 0;
  const phloemShift = focus === 'phloem' ? -1.45 : 0;

  // Perforated sieve plate geometry with circular holes via Shape + ExtrudeGeometry
  const sievePlateGeom = useMemo(() => {
    const outer = new THREE.Shape();
    outer.absarc(0, 0, 0.35, 0, Math.PI * 2, false);
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, 0.055, 0, Math.PI * 2, true);
    outer.holes.push(centerHole);
    for (const a of PORE_ANGLES) {
      const hole = new THREE.Path();
      hole.absarc(Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0.05, 0, Math.PI * 2, true);
      outer.holes.push(hole);
    }
    const geom = new THREE.ExtrudeGeometry(outer, {
      depth: 0.05,
      bevelEnabled: false,
      curveSegments: 20,
    });
    geom.rotateX(Math.PI / 2);
    return geom;
  }, []);

  useFrame((_, delta) => {
    if (!flowRunning) return;
    timeRef.current += Math.min(delta, 0.05) * flowSpeed;
    const t = timeRef.current;

    // Xylem: upward water + mineral stream inside Vessel & Tracheid
    if (waterParticlesRef.current && showXylem) {
      for (let i = 0; i < 18; i++) {
        const y = (((i / 18) * 3.6 + t * 1.15) % 3.6) - 1.8;
        const laneX =
          i % 3 === 0
            ? -2.0 + xylemShift + Math.sin(t * 2 + i) * 0.06
            : i % 3 === 1
            ? -1.86 + xylemShift + Math.cos(t * 2 + i) * 0.05
            : -1.12 + xylemShift;
        const laneZ = Math.sin(i * 1.4) * 0.08;
        dummy.position.set(laneX, y, laneZ);
        dummy.scale.setScalar(i % 3 === 2 ? 0.72 : 1.0);
        dummy.updateMatrix();
        waterParticlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      waterParticlesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Phloem upward sucrose stream passing through sieve pores
    if (foodUpRef.current && showPhloem) {
      for (let i = 0; i < 10; i++) {
        const y = (((i / 10) * 3.5 + t * 0.72) % 3.5) - 1.75;
        const angle = PORE_ANGLES[i % 6];
        dummy.position.set(
          1.15 + phloemShift + Math.cos(angle) * 0.17,
          y,
          Math.sin(angle) * 0.17
        );
        dummy.scale.setScalar(0.95);
        dummy.updateMatrix();
        foodUpRef.current.setMatrixAt(i, dummy.matrix);
      }
      foodUpRef.current.instanceMatrix.needsUpdate = true;
    }

    // Phloem downward sucrose stream passing through sieve pores
    if (foodDownRef.current && showPhloem) {
      for (let i = 0; i < 10; i++) {
        const raw = ((i / 10) * 3.5 - t * 0.68) % 3.5;
        const y = (raw < 0 ? raw + 3.5 : raw) - 1.75;
        const angle = PORE_ANGLES[(i + 3) % 6];
        dummy.position.set(
          1.15 + phloemShift + Math.cos(angle) * 0.16,
          y,
          Math.sin(angle) * 0.16
        );
        dummy.scale.setScalar(0.95);
        dummy.updateMatrix();
        foodDownRef.current.setMatrixAt(i, dummy.matrix);
      }
      foodDownRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* ================= XYLEM TISSUE ================= */}
      {showXylem && (
        <group position={[xylemShift, 0, 0]}>
          {/* 1. Xylem Vessel Element (Cutaway hollow tube with spiral & annular lignin rings) */}
          <group
            position={[-1.95, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('vessel');
            }}
          >
            {/* Cutaway cylinder wall (open front 230 deg arc) */}
            <mesh rotation={[0, -0.55, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 3.6, 28, 1, true, 0, Math.PI * 1.45]} />
              <meshPhysicalMaterial
                color={selected === 'vessel' ? '#38bdf8' : '#0284c7'}
                transparent
                opacity={0.48}
                roughness={0.22}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Annular & Spiral Lignin Rings */}
            {[-1.4, -0.85, -0.3, 0.25, 0.8, 1.35].map((ry, idx) => (
              <mesh key={idx} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, idx % 2 === 0 ? 0 : 0.15]}>
                <torusGeometry args={[0.425, 0.036, 10, 28, Math.PI * 1.45]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.35} />
              </mesh>
            ))}
            {/* Upward Direction Arrow */}
            <mesh position={[0, 2.05, 0]}>
              <coneGeometry args={[0.14, 0.34, 14]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.8} />
            </mesh>
          </group>

          {/* 2. Tracheid (Tapered overlapping spindle cells with visible lateral pits) */}
          <group
            position={[-1.12, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('tracheid');
            }}
          >
            <mesh position={[0, -0.78, 0]}>
              <cylinderGeometry args={[0.04, 0.22, 1.8, 16]} />
              <meshPhysicalMaterial
                color={selected === 'tracheid' ? '#7dd3fc' : '#0369a1'}
                transparent
                opacity={0.55}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, 0.78, 0]}>
              <cylinderGeometry args={[0.22, 0.04, 1.8, 16]} />
              <meshPhysicalMaterial
                color={selected === 'tracheid' ? '#7dd3fc' : '#0369a1'}
                transparent
                opacity={0.55}
                roughness={0.3}
              />
            </mesh>
            {/* Lateral Pits */}
            {[-1.1, -0.5, 0.5, 1.1].map((py, idx) => (
              <mesh key={idx} position={[0.14, py, 0.12]}>
                <sphereGeometry args={[0.045, 10, 10]} />
                <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={0.6} />
              </mesh>
            ))}
          </group>

          {/* 3. Xylem Fibre (Dead thick-walled) + Xylem Parenchyma (Living) */}
          <group
            position={[-0.56, 0, 0.12]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('xylem-support');
            }}
          >
            {/* Xylem Fibre */}
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.02, 0.11, 1.5, 10]} />
              <meshStandardMaterial
                color={selected === 'xylem-support' ? '#fbbf24' : '#b45309'}
                roughness={0.5}
              />
            </mesh>
            {/* Living Xylem Parenchyma cell below with nucleus */}
            <mesh position={[0.04, -0.78, 0.1]}>
              <boxGeometry args={[0.24, 0.75, 0.24]} />
              <meshPhysicalMaterial
                color={selected === 'xylem-support' ? '#34d399' : '#059669'}
                transparent
                opacity={0.68}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0.06, -0.78, 0.22]}>
              <sphereGeometry args={[0.065, 12, 12]} />
              <meshStandardMaterial color="#a855f7" />
            </mesh>
          </group>

          {/* Animated Water & Mineral Particles */}
          <instancedMesh ref={waterParticlesRef} args={[undefined, undefined, 18]} frustumCulled={false}>
            <sphereGeometry args={[0.062, 12, 12]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.95} />
          </instancedMesh>

          {showLabels && (
            <>
              <Html position={[-1.95, 2.38, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('vessel')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-sky-300 border border-sky-500/40 whitespace-nowrap cursor-pointer"
                >
                  Xylem Vessel (↑ Water & Minerals)
                </button>
              </Html>
              <Html position={[-1.12, -2.05, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('tracheid')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
                >
                  Tracheid (Pits)
                </button>
              </Html>
              <Html position={[-0.4, 1.35, 0.2]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('xylem-support')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                >
                  Xylem Fibre & Parenchyma
                </button>
              </Html>
            </>
          )}
        </group>
      )}

      {/* ================= PHLOEM TISSUE ================= */}
      {showPhloem && (
        <group position={[phloemShift, 0, 0]}>
          {/* 1. Sieve Tube Element + True Perforated Sieve Plates */}
          <group
            position={[1.15, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('sieve-tube');
            }}
          >
            {/* Cutaway Sieve Tube Cylinder */}
            <mesh rotation={[0, -0.6, 0]}>
              <cylinderGeometry args={[0.37, 0.37, 3.6, 28, 1, true, 0, Math.PI * 1.45]} />
              <meshPhysicalMaterial
                color={selected === 'sieve-tube' ? '#c084fc' : '#7e22ce'}
                transparent
                opacity={0.44}
                roughness={0.22}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Perforated Sieve Plates with Sieve Pores */}
            {[-0.95, 0.1, 1.15].map((sy, idx) => (
              <mesh key={idx} geometry={sievePlateGeom} position={[0, sy, 0]}>
                <meshStandardMaterial color="#e879f9" roughness={0.3} metalness={0.1} />
              </mesh>
            ))}
            {/* Bidirectional translocation indicators */}
            <mesh position={[-0.48, 0.5, 0]}>
              <coneGeometry args={[0.1, 0.24, 12]} />
              <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={0.7} />
            </mesh>
            <mesh position={[-0.48, -0.5, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.1, 0.24, 12]} />
              <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={0.7} />
            </mesh>
          </group>

          {/* 2. Companion Cell beside Sieve Tube (Living with Prominent Nucleus & Mitochondria) */}
          <group
            position={[1.72, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('companion-cell');
            }}
          >
            <mesh>
              <capsuleGeometry args={[0.18, 2.9, 8, 16]} />
              <meshPhysicalMaterial
                color={selected === 'companion-cell' ? '#34d399' : '#059669'}
                transparent
                opacity={0.72}
                roughness={0.3}
              />
            </mesh>
            {/* Prominent Nucleus */}
            <mesh position={[0, 0.25, 0.14]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#f43f5e" roughness={0.25} />
            </mesh>
            {/* Mitochondria */}
            {[-0.55, 0.75].map((my, idx) => (
              <mesh key={idx} position={[0.04, my, 0.13]} rotation={[0.4, 0, 0.5]}>
                <capsuleGeometry args={[0.035, 0.08, 6, 10]} />
                <meshStandardMaterial color="#fb923c" />
              </mesh>
            ))}
          </group>

          {/* 3. Phloem Parenchyma & Phloem Fibre */}
          <group
            position={[2.22, 0, 0.12]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('phloem-support');
            }}
          >
            {/* Phloem Parenchyma */}
            <mesh position={[0, 0.55, 0]}>
              <boxGeometry args={[0.24, 1.1, 0.24]} />
              <meshPhysicalMaterial
                color={selected === 'phloem-support' ? '#f472b6' : '#10b981'}
                transparent
                opacity={0.65}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, 0.55, 0.13]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshStandardMaterial color="#a855f7" />
            </mesh>
            {/* Phloem Fibre (Dead) */}
            <mesh position={[0.04, -0.7, 0]}>
              <cylinderGeometry args={[0.09, 0.03, 1.45, 10]} />
              <meshStandardMaterial color="#d97706" roughness={0.5} />
            </mesh>
          </group>

          {/* Animated Organic Food Particles (Bidirectional through Sieve Pores) */}
          <instancedMesh ref={foodUpRef} args={[undefined, undefined, 10]} frustumCulled={false}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color="#fbbf24" emissive="#d97706" emissiveIntensity={0.95} />
          </instancedMesh>
          <instancedMesh ref={foodDownRef} args={[undefined, undefined, 10]} frustumCulled={false}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color="#fde047" emissive="#ca8a04" emissiveIntensity={0.9} />
          </instancedMesh>

          {showLabels && (
            <>
              <Html position={[1.15, 2.2, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('sieve-tube')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-violet-300 border border-violet-500/40 whitespace-nowrap cursor-pointer"
                >
                  Sieve Tube & Plates (↕ Food)
                </button>
              </Html>
              <Html position={[1.75, -2.02, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('companion-cell')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
                >
                  Companion Cell
                </button>
              </Html>
              <Html position={[2.3, 1.35, 0.1]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelect('phloem-support')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-pink-300 border border-pink-500/40 whitespace-nowrap cursor-pointer"
                >
                  Phloem Parenchyma & Fibre
                </button>
              </Html>
            </>
          )}
        </group>
      )}
    </group>
  );
};

export const LabVascularTransport: React.FC<{ onTaskComplete: () => void }> = ({ onTaskComplete }) => {
  const [focus, setFocus] = useState<VascularFocus>('both');
  const [selected, setSelected] = useState<VascularElement>('vessel');
  const [flowRunning, setFlowRunning] = useState(true);
  const [flowSpeed, setFlowSpeed] = useState(1);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [visited, setVisited] = useState<Set<VascularElement>>(new Set(['vessel']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (el: VascularElement) => {
    setSelected(el);
    const next = new Set(visited);
    next.add(el);
    setVisited(next);
    if (next.size >= 4) onTaskComplete();
  };

  const info = VASCULAR_INFO[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>{info.tissue}</span>
        <span className="font-mono-num text-emerald-400">Inspected {visited.size}/6</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: info.color }}>
        {info.name}
      </h3>
      <p className="text-[11px] text-amber-300 mt-0.5">{info.status}</p>
      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{info.functionText}</p>
      <div className="mt-2 pt-2 border-t border-white/10 grid grid-cols-2 gap-2 text-[11px]">
        <div className="p-2 rounded bg-sky-950/35 border border-sky-500/20 text-sky-200">
          Xylem: ↑ Water & Minerals
        </div>
        <div className="p-2 rounded bg-violet-950/35 border border-violet-500/20 text-violet-200">
          Phloem: ↕ Organic Food
        </div>
      </div>
    </div>
  );

  const dockNode = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg">
          {(
            [
              { id: 'both', label: 'Xylem vs Phloem' },
              { id: 'xylem', label: 'Xylem Focus' },
              { id: 'phloem', label: 'Phloem Focus' },
            ] as { id: VascularFocus; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFocus(f.id);
                if (f.id === 'xylem') handleSelect('vessel');
                if (f.id === 'phloem') handleSelect('sieve-tube');
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                focus === f.id ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFlowRunning((v) => !v)}
            className="min-h-[34px] px-3 py-1 rounded text-xs font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 cursor-pointer whitespace-nowrap"
          >
            {flowRunning ? 'Pause Flow' : 'Resume Flow'}
          </button>
          {[
            { label: 'Slow', val: 0.5 },
            { label: 'Normal', val: 1 },
            { label: 'Fast', val: 1.8 },
          ].map((sp) => (
            <button
              key={sp.label}
              type="button"
              onClick={() => setFlowSpeed(sp.val)}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium border cursor-pointer whitespace-nowrap ${
                flowSpeed === sp.val
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
        {(Object.keys(VASCULAR_INFO) as VascularElement[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => handleSelect(k)}
            className={`min-h-[32px] px-2.5 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              selected === k
                ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {VASCULAR_INFO[k].name}
          </button>
        ))}
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-5">
      <div className="grid grid-cols-2 gap-4 max-w-md w-full">
        <button
          type="button"
          onClick={() => handleSelect('vessel')}
          className="p-4 rounded-xl bg-sky-950/45 border border-sky-500/40 text-center cursor-pointer"
        >
          <div className="text-sm font-semibold text-sky-300">Xylem Tissue</div>
          <div className="text-xs text-slate-300 mt-1">↑ Water & Mineral Salts</div>
          <div className="text-[11px] text-amber-300 mt-2">Vessels · Tracheids · Fibres · Parenchyma</div>
        </button>
        <button
          type="button"
          onClick={() => handleSelect('sieve-tube')}
          className="p-4 rounded-xl bg-violet-950/45 border border-violet-500/40 text-center cursor-pointer"
        >
          <div className="text-sm font-semibold text-violet-300">Phloem Tissue</div>
          <div className="text-xs text-slate-300 mt-1">↕ Organic Food (Sucrose)</div>
          <div className="text-[11px] text-emerald-300 mt-2">Sieve Tubes · Companion Cells</div>
        </button>
      </div>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Complex Permanent Tissues (Figures 1.10–1.13)"
      inspector={inspectorNode}
      dock={dockNode}
      hudRight={
        <CameraHudControls
          onZoomIn={() => orbitRef.current?.zoomIn()}
          onZoomOut={() => orbitRef.current?.zoomOut()}
          onReset={() => orbitRef.current?.reset()}
          autoRotate={autoRotate}
          onToggleAutoRotate={() => setAutoRotate((v) => !v)}
          showLabels={showLabels}
          onToggleLabels={() => setShowLabels((v) => !v)}
        />
      }
      viewport={
        <LabViewport
          cameraPosition={focus === 'both' ? [0, 0.7, 6.4] : [0, 0.5, 4.6]}
          fov={44}
          fallback2D={fallback2DNode}
        >
          <VascularScene
            focus={focus}
            selected={selected}
            onSelect={handleSelect}
            flowRunning={flowRunning}
            flowSpeed={flowSpeed}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={focus === 'both' ? [0, 0.7, 6.4] : [0, 0.5, 4.6]}
            minDistance={2.8}
            maxDistance={10.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.65}
          />
        </LabViewport>
      }
    />
  );
};
