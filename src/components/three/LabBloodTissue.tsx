import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Droplets, Pause, Play } from 'lucide-react';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type BloodPart = 'plasma' | 'rbc' | 'wbc' | 'platelets';

const BLOOD_PART_INFO: Record<
  BloodPart,
  { name: string; textbookRole: string; features: string[]; color: string }
> = {
  plasma: {
    name: 'Blood Plasma (Fluid Matrix)',
    textbookRole:
      'Liquid extracellular matrix of blood tissue (~90% water) containing dissolved proteins, digested nutrients, hormones, mineral ions, and metabolic wastes.',
    features: [
      'Maintains blood volume and transports CO2, urea, hormones & nutrients',
      'Contains plasma proteins such as fibrinogen (clotting) and albumin',
    ],
    color: '#fde047',
  },
  rbc: {
    name: 'Red Blood Cells (Erythrocytes)',
    textbookRole:
      'Biconcave disc-shaped cells lacking a nucleus when mature; packed with haemoglobin pigment to transport oxygen from lungs to respiring tissues.',
    features: [
      'Biconcave shape maximizes surface-area-to-volume ratio for O2 diffusion',
      'Absence of nucleus leaves extra internal space for haemoglobin',
    ],
    color: '#ef4444',
  },
  wbc: {
    name: 'White Blood Cells (Leucocytes)',
    textbookRole:
      'Nucleated colourless blood cells larger than erythrocytes that defend the body against disease-causing microorganisms via phagocytosis and antibody production.',
    features: [
      'Contain prominent lobed or spherical nuclei',
      'Can change shape and squeeze across capillary walls into infected tissues',
    ],
    color: '#38bdf8',
  },
  platelets: {
    name: 'Platelets (Thrombocytes)',
    textbookRole:
      'Tiny non-nucleated cytoplasmic fragments that initiate blood clotting at wound sites to prevent excessive blood loss and entry of pathogens.',
    features: [
      'Release clotting factors converting soluble fibrinogen into insoluble fibrin mesh',
      'Smallest formed elements suspended in blood plasma',
    ],
    color: '#fbbf24',
  },
};

const BloodScene: React.FC<{
  selectedPart: BloodPart;
  onSelectPart: (part: BloodPart) => void;
  flowRunning: boolean;
  flowSpeed: number;
  showLabels: boolean;
}> = ({ selectedPart, onSelectPart, flowRunning, flowSpeed, showLabels }) => {
  const rbcRefs = useRef<(THREE.Group | null)[]>([]);
  const wbcRef = useRef<THREE.Group | null>(null);
  const plateletRefs = useRef<(THREE.Mesh | null)[]>([]);

  const rbcSpecs = useMemo(
    () => [
      { pos: [-2.1, 0.3, 0.25], rot: [0.4, 0.2, 0.7], speed: 0.75 },
      { pos: [-0.8, -0.35, -0.3], rot: [1.1, 0.5, 0.1], speed: 0.9 },
      { pos: [0.4, 0.45, -0.15], rot: [0.2, 1.0, 0.5], speed: 0.82 },
      { pos: [1.7, -0.25, 0.3], rot: [0.8, 0.3, 1.2], speed: 0.96 },
      { pos: [-1.4, -0.1, 0.55], rot: [0.6, 0.9, 0.4], speed: 0.78 },
      { pos: [1.0, 0.05, -0.5], rot: [1.3, 0.1, 0.6], speed: 0.88 },
    ],
    []
  );

  const plateletSpecs = useMemo(
    () => [
      { pos: [-1.6, 0.55, -0.2], speed: 1.05 },
      { pos: [-0.2, -0.58, 0.35], speed: 1.15 },
      { pos: [1.2, 0.48, 0.4], speed: 0.98 },
      { pos: [2.2, -0.45, -0.2], speed: 1.1 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (flowRunning) {
      rbcRefs.current.forEach((grp, idx) => {
        if (!grp) return;
        const spec = rbcSpecs[idx];
        grp.position.x += dt * spec.speed * flowSpeed;
        grp.rotation.x += dt * 0.6 * flowSpeed;
        grp.rotation.z += dt * 0.4 * flowSpeed;
        if (grp.position.x > 2.8) grp.position.x = -2.8;
      });

      if (wbcRef.current) {
        wbcRef.current.position.x += dt * 0.48 * flowSpeed;
        wbcRef.current.position.y = Math.sin(t * 1.4) * 0.14 - 0.05;
        if (wbcRef.current.position.x > 2.7) wbcRef.current.position.x = -2.7;
      }

      plateletRefs.current.forEach((mesh, idx) => {
        if (!mesh) return;
        const spec = plateletSpecs[idx];
        mesh.position.x += dt * spec.speed * flowSpeed;
        mesh.rotation.y += dt * 1.4;
        if (mesh.position.x > 2.8) mesh.position.x = -2.8;
      });
    }
  });

  return (
    <group>
      {/* Translucent Blood Vessel Cutaway Tube */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('plasma');
        }}
      >
        <cylinderGeometry args={[1.38, 1.38, 6.2, 40, 1, true]} />
        <meshPhysicalMaterial
          color={selectedPart === 'plasma' ? '#fbbf24' : '#7f1d1d'}
          transparent
          opacity={0.22}
          roughness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Plasma Glowing Matrix Core */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('plasma');
        }}
      >
        <cylinderGeometry args={[1.28, 1.28, 6.0, 32]} />
        <meshStandardMaterial
          color="#fef08a"
          transparent
          opacity={selectedPart === 'plasma' ? 0.16 : 0.07}
          emissive="#ca8a04"
          emissiveIntensity={selectedPart === 'plasma' ? 0.45 : 0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Biconcave Red Blood Cells */}
      {rbcSpecs.map((spec, idx) => (
        <group
          key={idx}
          ref={(el) => {
            rbcRefs.current[idx] = el;
          }}
          position={spec.pos as [number, number, number]}
          rotation={spec.rot as [number, number, number]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('rbc');
          }}
        >
          {/* Outer Torus Rim + Inner Disc for Biconcave Shape */}
          <mesh>
            <torusGeometry args={[0.26, 0.11, 16, 28]} />
            <meshStandardMaterial
              color={selectedPart === 'rbc' ? '#f87171' : '#dc2626'}
              roughness={0.32}
              emissive={selectedPart === 'rbc' ? '#ef4444' : '#7f1d1d'}
              emissiveIntensity={selectedPart === 'rbc' ? 0.45 : 0.18}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.08, 24]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Prominent White Blood Cell (Leucocyte with Lobed Nucleus) */}
      <group
        ref={wbcRef}
        position={[-0.2, 0.05, 0.12]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('wbc');
        }}
      >
        <mesh>
          <sphereGeometry args={[0.46, 28, 28]} />
          <meshPhysicalMaterial
            color={selectedPart === 'wbc' ? '#bae6fd' : '#e2e8f0'}
            transparent
            opacity={0.78}
            roughness={0.22}
            emissive={selectedPart === 'wbc' ? '#38bdf8' : '#0ea5e9'}
            emissiveIntensity={selectedPart === 'wbc' ? 0.45 : 0.15}
          />
        </mesh>
        {/* Multi-lobed Violet Nucleus */}
        <mesh position={[-0.1, 0.08, 0]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#7c3aed" emissive="#6d28d9" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.12, -0.05, 0.05]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#6d28d9" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.02, 0.13, -0.08]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#a855f7" emissive="#6d28d9" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Platelets (Irregular Fragments) */}
      {plateletSpecs.map((spec, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            plateletRefs.current[idx] = el;
          }}
          position={spec.pos as [number, number, number]}
          scale={[1.2, 0.75, 1]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('platelets');
          }}
        >
          <dodecahedronGeometry args={[0.12, 0]} />
          <meshStandardMaterial
            color={selectedPart === 'platelets' ? '#fde047' : '#f59e0b'}
            roughness={0.35}
            emissive="#d97706"
            emissiveIntensity={selectedPart === 'platelets' ? 0.55 : 0.2}
          />
        </mesh>
      ))}

      {showLabels && (
        <>
          <Html position={[-1.9, 1.48, 0]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart('plasma')}
              className="px-2 py-0.5 rounded bg-slate-950/90 border border-amber-400/60 text-[11px] text-amber-200 whitespace-nowrap cursor-pointer"
            >
              Plasma (~55%)
            </button>
          </Html>
          <Html position={[1.4, 0.72, 0.4]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart('rbc')}
              className="px-2 py-0.5 rounded bg-slate-950/90 border border-rose-400/60 text-[11px] text-rose-200 whitespace-nowrap cursor-pointer"
            >
              Red Blood Cell (No Nucleus)
            </button>
          </Html>
          <Html position={[-0.2, 0.65, 0.2]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart('wbc')}
              className="px-2 py-0.5 rounded bg-slate-950/90 border border-sky-400/60 text-[11px] text-sky-200 whitespace-nowrap cursor-pointer"
            >
              White Blood Cell (Nucleated)
            </button>
          </Html>
          <Html position={[1.35, -0.75, 0.3]} center distanceFactor={8}>
            <button
              type="button"
              onClick={() => onSelectPart('platelets')}
              className="px-2 py-0.5 rounded bg-slate-950/90 border border-amber-300/60 text-[11px] text-amber-200 whitespace-nowrap cursor-pointer"
            >
              Platelets (Clotting)
            </button>
          </Html>
        </>
      )}
    </group>
  );
};

export const LabBloodTissue: React.FC<{ onTaskComplete?: () => void }> = ({ onTaskComplete }) => {
  const [selectedPart, setSelectedPart] = useState<BloodPart>('rbc');
  const [inspected, setInspected] = useState<BloodPart[]>(['rbc']);
  const [flowRunning, setFlowRunning] = useState(true);
  const [flowSpeed, setFlowSpeed] = useState(1);
  const [autoRotate, setAutoRotate] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const rigRef = useRef<LabOrbitHandle | null>(null);

  const handleSelect = (part: BloodPart) => {
    setSelectedPart(part);
    setInspected((prev) => {
      const next = prev.includes(part) ? prev : [...prev, part];
      if (next.length >= 4) {
        onTaskComplete?.();
      }
      return next;
    });
  };

  const activeInfo = BLOOD_PART_INFO[selectedPart];

  const fallback2D = (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
      <div className="text-sm font-semibold text-rose-300">
        2D Interactive Blood Smear View (Fig 1.17)
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl">
        {(Object.keys(BLOOD_PART_INFO) as BloodPart[]).map((key) => {
          const item = BLOOD_PART_INFO[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelect(key)}
              className={`p-3 rounded-xl border text-left cursor-pointer ${
                selectedPart === key
                  ? 'bg-rose-500/20 border-rose-400 text-white'
                  : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              <div className="text-xs font-bold" style={{ color: item.color }}>
                {item.name}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 line-clamp-3">
                {item.textbookRole}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle={`Blood Connective Tissue (${inspected.length}/4 inspected)`}
      interactionHint="Drag to orbit vessel · Tap RBC, WBC, Platelets, or Plasma to inspect"
      viewport={
        <LabViewport cameraPosition={[0, 1.6, 5.4]} fallback2D={fallback2D}>
          <BloodScene
            selectedPart={selectedPart}
            onSelectPart={handleSelect}
            flowRunning={flowRunning}
            flowSpeed={flowSpeed}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={rigRef}
            defaultPosition={[0, 1.6, 5.4]}
            minDistance={2.8}
            maxDistance={9.5}
            autoRotate={autoRotate}
          />
        </LabViewport>
      }
      hudRight={
        <CameraHudControls
          onZoomIn={() => rigRef.current?.zoomIn()}
          onZoomOut={() => rigRef.current?.zoomOut()}
          onReset={() => rigRef.current?.reset()}
          autoRotate={autoRotate}
          onToggleAutoRotate={() => setAutoRotate((v) => !v)}
          showLabels={showLabels}
          onToggleLabels={() => setShowLabels((v) => !v)}
        />
      }
      inspector={
        <div className="space-y-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-rose-400 font-semibold">
              Specialized Connective Tissue · Page 12
            </div>
            <h4 className="text-sm font-bold text-white mt-0.5">{activeInfo.name}</h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {activeInfo.textbookRole}
            </p>
          </div>
          <ul className="space-y-1 text-[11px] text-slate-300">
            {activeInfo.features.map((f, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-emerald-400">•</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="text-[11px] text-slate-400">
            Components inspected: {inspected.length}/4
          </div>
        </div>
      }
      dock={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(BLOOD_PART_INFO) as BloodPart[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSelect(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedPart === key
                    ? 'bg-rose-500 text-white'
                    : 'bg-slate-900 border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {key === 'rbc'
                  ? 'Red Blood Cells'
                  : key === 'wbc'
                  ? 'White Blood Cells'
                  : key === 'platelets'
                  ? 'Platelets'
                  : 'Plasma'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFlowRunning((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-cyan-200 cursor-pointer whitespace-nowrap"
            >
              {flowRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {flowRunning ? 'Pause Flow' : 'Resume Flow'}
            </button>
            <button
              type="button"
              onClick={() => setFlowSpeed((s) => (s === 1 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 cursor-pointer whitespace-nowrap"
            >
              <Droplets className="w-3.5 h-3.5 text-rose-400" />
              Flow {flowSpeed}×
            </button>
          </div>
        </div>
      }
    />
  );
};
