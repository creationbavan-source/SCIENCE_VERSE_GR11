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

export type PlantTissueRegion =
  | 'epidermis'
  | 'collenchyma'
  | 'parenchyma'
  | 'sclerenchyma'
  | 'phloem'
  | 'cambium'
  | 'xylem';

interface RegionInfo {
  id: PlantTissueRegion;
  name: string;
  color: string;
  type: string;
  summary: string;
  keyPoints: string[];
}

export const PLANT_REGION_INFO: Record<PlantTissueRegion, RegionInfo> = {
  epidermis: {
    id: 'epidermis',
    name: 'Epidermis',
    color: '#34d399',
    type: 'Protective Outer Layer',
    summary: 'Single outermost layer of tightly packed living cells protecting inner stem tissues, coated with a waxy cuticle.',
    keyPoints: [
      'Tightly packed living cells with no intercellular spaces',
      'Protects against mechanical injury, pathogens, and water loss',
      'Observed in Activity 1.1 & 1.3 (Balsam / Pumpkin stem)',
    ],
  },
  collenchyma: {
    id: 'collenchyma',
    name: 'Collenchyma',
    color: '#22d3ee',
    type: 'Simple Permanent Tissue (Hypodermis)',
    summary: 'Living elongated cells beneath the epidermis with unevenly thickened cellulose corners and no intercellular spaces.',
    keyPoints: [
      'Extra cellulose deposited at cell corners',
      'Provides flexible mechanical support to young herbaceous stems',
      'Carries out photosynthesis when chloroplasts are present',
    ],
  },
  parenchyma: {
    id: 'parenchyma',
    name: 'Parenchyma (Cortex & Pith)',
    color: '#10b981',
    type: 'Simple Permanent Tissue',
    summary: 'Thin-walled living isodiametric cells filling both the outer cortex and central pith with prominent intercellular air spaces.',
    keyPoints: [
      'Thin cellulose walls, large central vacuole, peripheral nucleus',
      'Prominent intercellular spaces allow gas exchange',
      'Stores food & water, photosynthesizes, and gives turgor support',
    ],
  },
  sclerenchyma: {
    id: 'sclerenchyma',
    name: 'Sclerenchyma (Bundle Cap)',
    color: '#f59e0b',
    type: 'Simple Permanent Tissue',
    summary: 'Dead cells at maturity with uniformly thickened lignified walls forming protective caps over each vascular bundle.',
    keyPoints: [
      'Heavy lignin deposition (lignification) with very narrow lumen',
      'Provides rigid mechanical strength around vascular bundles',
      'Includes Fibres (coconut husk) & Sclereids (coconut shell, guava)',
    ],
  },
  phloem: {
    id: 'phloem',
    name: 'Phloem',
    color: '#a855f7',
    type: 'Complex Permanent Tissue',
    summary: 'Outer region of each vascular bundle translocating synthesized organic food throughout the plant.',
    keyPoints: [
      'Sieve tube elements, companion cells, phloem parenchyma (living)',
      'Phloem fibres are the only dead cells in phloem',
      'Sieve plates with sieve pores enable bidirectional translocation',
    ],
  },
  cambium: {
    id: 'cambium',
    name: 'Cambium (Lateral Meristem)',
    color: '#eab308',
    type: 'Meristematic Tissue in Dicots',
    summary: 'Thin strip of actively dividing meristematic cells situated between phloem and xylem in dicotyledonous stems.',
    keyPoints: [
      'Responsible for secondary growth (increasing stem girth/diameter)',
      'Produces new secondary xylem inward and secondary phloem outward',
      'Characteristic feature of dicot stems (Figure 1.5)',
    ],
  },
  xylem: {
    id: 'xylem',
    name: 'Xylem',
    color: '#38bdf8',
    type: 'Complex Permanent Tissue',
    summary: 'Inner region of each vascular bundle transporting water and mineral salts upward and providing mechanical support.',
    keyPoints: [
      'Large thick-walled hollow metaxylem & smaller protoxylem vessels',
      'Vessels, tracheids, xylem fibres (dead) + xylem parenchyma (living)',
      'Lignified walls prevent vessel collapse under tension',
    ],
  },
};

const StemCrossSectionScene: React.FC<{
  selected: PlantTissueRegion;
  onSelect: (r: PlantTissueRegion) => void;
  explodeFactor: number;
  showLabels: boolean;
}> = ({ selected, onSelect, explodeFactor, showLabels }) => {
  const epidermisGroupRef = useRef<THREE.Group>(null);
  const collenchymaGroupRef = useRef<THREE.Group>(null);
  const cortexGroupRef = useRef<THREE.Group>(null);
  const vascularGroupRef = useRef<THREE.Group>(null);
  const pithGroupRef = useRef<THREE.Group>(null);

  const bundleAngles = useMemo(
    () => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * Math.PI * 2),
    []
  );

  // Epidermal cell ring positions
  const epidermisCells = useMemo(() => {
    const count = 36;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      return { x: Math.cos(a) * 2.52, z: Math.sin(a) * 2.52, angle: a };
    });
  }, []);

  // Cortex parenchyma cells between collenchyma and vascular ring
  const cortexCells = useMemo(() => {
    const items: { x: number; z: number; r: number }[] = [];
    for (let ring = 0; ring < 2; ring++) {
      const rad = ring === 0 ? 2.12 : 1.84;
      const count = ring === 0 ? 22 : 18;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + ring * 0.14;
        items.push({ x: Math.cos(a) * rad, z: Math.sin(a) * rad, r: 0.12 });
      }
    }
    return items;
  }, []);

  // Central pith parenchyma cells with visible intercellular spaces
  const pithCells = useMemo(() => {
    const items: { x: number; z: number; s: number }[] = [{ x: 0, z: 0, s: 0.15 }];
    for (let ring = 1; ring <= 3; ring++) {
      const rad = ring * 0.27;
      const count = ring * 6;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + ring * 0.2;
        items.push({
          x: Math.cos(a) * rad,
          z: Math.sin(a) * rad,
          s: 0.115 + (i % 2) * 0.015,
        });
      }
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (epidermisGroupRef.current) {
      epidermisGroupRef.current.position.y = THREE.MathUtils.damp(
        epidermisGroupRef.current.position.y,
        explodeFactor * 1.15,
        7,
        dt
      );
    }
    if (collenchymaGroupRef.current) {
      collenchymaGroupRef.current.position.y = THREE.MathUtils.damp(
        collenchymaGroupRef.current.position.y,
        explodeFactor * 0.65,
        7,
        dt
      );
    }
    if (cortexGroupRef.current) {
      cortexGroupRef.current.position.y = THREE.MathUtils.damp(
        cortexGroupRef.current.position.y,
        explodeFactor * 0.15,
        7,
        dt
      );
    }
    if (vascularGroupRef.current) {
      vascularGroupRef.current.position.y = THREE.MathUtils.damp(
        vascularGroupRef.current.position.y,
        -explodeFactor * 0.35,
        7,
        dt
      );
    }
    if (pithGroupRef.current) {
      pithGroupRef.current.position.y = THREE.MathUtils.damp(
        pithGroupRef.current.position.y,
        -explodeFactor * 0.85,
        7,
        dt
      );
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* 1. EPIDERMIS + WAXY CUTICLE */}
      <group ref={epidermisGroupRef}>
        {/* Waxy Cuticle thin outer sheen */}
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect('epidermis');
          }}
        >
          <cylinderGeometry args={[2.62, 2.62, 0.72, 48, 1, true]} />
          <meshPhysicalMaterial
            color="#6ee7b7"
            transparent
            opacity={selected === 'epidermis' ? 0.55 : 0.28}
            roughness={0.15}
            clearcoat={0.8}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Ring of individual epidermal cells */}
        {epidermisCells.map((c, idx) => (
          <mesh
            key={idx}
            position={[c.x, 0, c.z]}
            rotation={[0, -c.angle, 0]}
            scale={selected === 'epidermis' ? 1.08 : 1}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('epidermis');
            }}
          >
            <boxGeometry args={[0.14, 0.7, 0.38]} />
            <meshStandardMaterial
              color={selected === 'epidermis' ? '#34d399' : '#10b981'}
              emissive={selected === 'epidermis' ? '#059669' : '#000000'}
              emissiveIntensity={0.45}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* 2. COLLENCHYMA HYPODERMIS RING */}
      <group ref={collenchymaGroupRef}>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect('collenchyma');
          }}
        >
          <cylinderGeometry args={[2.4, 2.4, 0.74, 42, 1, true]} />
          <meshStandardMaterial
            color={selected === 'collenchyma' ? '#22d3ee' : '#0891b2'}
            emissive={selected === 'collenchyma' ? '#06b6d4' : '#000000'}
            emissiveIntensity={0.45}
            roughness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Hypodermis top cap ring */}
        <mesh
          position={[0, 0.37, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('collenchyma');
          }}
        >
          <ringGeometry args={[2.22, 2.4, 48]} />
          <meshStandardMaterial
            color={selected === 'collenchyma' ? '#67e8f9' : '#0e7490'}
            emissive={selected === 'collenchyma' ? '#06b6d4' : '#000000'}
            emissiveIntensity={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 3. CORTEX PARENCHYMA (Packed spherical cells with visible intercellular gaps) */}
      <group ref={cortexGroupRef}>
        <mesh
          position={[0, -0.05, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('parenchyma');
          }}
        >
          <cylinderGeometry args={[2.2, 2.2, 0.62, 42]} />
          <meshStandardMaterial
            color={selected === 'parenchyma' ? '#047857' : '#064e3b'}
            roughness={0.75}
          />
        </mesh>
        {cortexCells.map((cell, idx) => (
          <mesh
            key={idx}
            position={[cell.x, 0.27, cell.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('parenchyma');
            }}
          >
            <cylinderGeometry args={[cell.r, cell.r, 0.22, 12]} />
            <meshStandardMaterial
              color={selected === 'parenchyma' ? '#34d399' : '#059669'}
              emissive={selected === 'parenchyma' ? '#10b981' : '#000000'}
              emissiveIntensity={0.35}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* 4. 8 DICOT VASCULAR BUNDLES ARRANGED IN A RING */}
      <group ref={vascularGroupRef}>
        {bundleAngles.map((angle, i) => {
          const radius = 1.44;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          return (
            <group key={i} position={[x, 0.04, z]} rotation={[0, -angle, 0]}>
              {/* Sclerenchyma Bundle Cap (Outermost crescent) */}
              <mesh
                position={[0.3, 0.04, 0]}
                scale={selected === 'sclerenchyma' ? 1.14 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('sclerenchyma');
                }}
              >
                <cylinderGeometry args={[0.14, 0.16, 0.84, 6]} />
                <meshStandardMaterial
                  color="#f59e0b"
                  emissive={selected === 'sclerenchyma' ? '#d97706' : '#000000'}
                  emissiveIntensity={0.55}
                  roughness={0.45}
                />
              </mesh>

              {/* Phloem Region (Outer vascular) */}
              <group
                position={[0.13, 0.06, 0]}
                scale={selected === 'phloem' ? 1.14 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('phloem');
                }}
              >
                <mesh position={[0, 0, -0.06]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.86, 12]} />
                  <meshStandardMaterial
                    color="#a855f7"
                    emissive={selected === 'phloem' ? '#9333ea' : '#000000'}
                    emissiveIntensity={0.55}
                    roughness={0.35}
                  />
                </mesh>
                <mesh position={[0, 0, 0.06]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.86, 12]} />
                  <meshStandardMaterial
                    color="#c084fc"
                    emissive={selected === 'phloem' ? '#9333ea' : '#000000'}
                    emissiveIntensity={0.55}
                    roughness={0.35}
                  />
                </mesh>
              </group>

              {/* Cambium Strip (Dicot Lateral Meristem between Phloem and Xylem) */}
              <mesh
                position={[0.0, 0.08, 0]}
                scale={selected === 'cambium' ? 1.25 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('cambium');
                }}
              >
                <boxGeometry args={[0.045, 0.88, 0.34]} />
                <meshStandardMaterial
                  color="#facc15"
                  emissive={selected === 'cambium' ? '#eab308' : '#ca8a04'}
                  emissiveIntensity={selected === 'cambium' ? 0.9 : 0.25}
                  roughness={0.3}
                />
              </mesh>

              {/* Xylem Vessels (Inner large Metaxylem + smaller Protoxylem hollow tubes) */}
              <group
                position={[-0.2, 0.08, 0]}
                scale={selected === 'xylem' ? 1.14 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('xylem');
                }}
              >
                {/* Wide Metaxylem vessels */}
                <mesh position={[0.05, 0, -0.07]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.9, 14]} />
                  <meshStandardMaterial
                    color="#38bdf8"
                    emissive={selected === 'xylem' ? '#0284c7' : '#000000'}
                    emissiveIntensity={0.6}
                    roughness={0.25}
                  />
                </mesh>
                <mesh position={[0.05, 0, 0.07]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.9, 14]} />
                  <meshStandardMaterial
                    color="#38bdf8"
                    emissive={selected === 'xylem' ? '#0284c7' : '#000000'}
                    emissiveIntensity={0.6}
                    roughness={0.25}
                  />
                </mesh>
                {/* Inner narrower Protoxylem vessel */}
                <mesh position={[-0.08, 0, 0]}>
                  <cylinderGeometry args={[0.048, 0.048, 0.92, 12]} />
                  <meshStandardMaterial
                    color="#7dd3fc"
                    emissive={selected === 'xylem' ? '#0284c7' : '#000000'}
                    emissiveIntensity={0.6}
                    roughness={0.25}
                  />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>

      {/* 5. CENTRAL PITH PARENCHYMA */}
      <group ref={pithGroupRef}>
        <mesh
          position={[0, -0.08, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('parenchyma');
          }}
        >
          <cylinderGeometry args={[1.05, 1.05, 0.6, 32]} />
          <meshStandardMaterial
            color={selected === 'parenchyma' ? '#059669' : '#065f46'}
            roughness={0.7}
          />
        </mesh>
        {pithCells.map((cell, idx) => (
          <mesh
            key={idx}
            position={[cell.x, 0.24, cell.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('parenchyma');
            }}
          >
            <cylinderGeometry args={[cell.s, cell.s, 0.24, 14]} />
            <meshStandardMaterial
              color={selected === 'parenchyma' ? '#6ee7b7' : '#10b981'}
              emissive={selected === 'parenchyma' ? '#059669' : '#000000'}
              emissiveIntensity={0.35}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* 3D Clickable Anatomical Labels */}
      {showLabels && (
        <>
          <Html position={[2.65, 0.55 + explodeFactor * 1.15, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('epidermis')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
            >
              Epidermis
            </button>
          </Html>
          <Html position={[-2.35, 0.65 + explodeFactor * 0.65, 0.7]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('collenchyma')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
            >
              Collenchyma
            </button>
          </Html>
          <Html position={[0, 0.7 - explodeFactor * 0.85, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('parenchyma')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-emerald-200 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
            >
              Pith Parenchyma
            </button>
          </Html>
          <Html position={[1.75, 0.65 - explodeFactor * 0.35, 0.75]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('sclerenchyma')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
            >
              Sclerenchyma Cap
            </button>
          </Html>
          <Html position={[1.4, 0.75 - explodeFactor * 0.35, -0.95]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('phloem')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-violet-300 border border-violet-500/40 whitespace-nowrap cursor-pointer"
            >
              Phloem · Cambium · Xylem
            </button>
          </Html>
        </>
      )}
    </group>
  );
};

export const LabPlantTissue: React.FC<{
  onTaskComplete: () => void;
  onOpenSimpleCells?: () => void;
}> = ({ onTaskComplete, onOpenSimpleCells }) => {
  const [selected, setSelected] = useState<PlantTissueRegion>('parenchyma');
  const [explodeFactor, setExplodeFactor] = useState(0.25);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [visited, setVisited] = useState<Set<PlantTissueRegion>>(new Set(['parenchyma']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (region: PlantTissueRegion) => {
    setSelected(region);
    const next = new Set(visited);
    next.add(region);
    setVisited(next);
    if (next.size >= 5) {
      onTaskComplete();
    }
  };

  const info = PLANT_REGION_INFO[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1">
        <span>{info.type}</span>
        <span className="font-mono-num text-emerald-400">Inspected {visited.size}/7</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: info.color }}>
        {info.name}
      </h3>
      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{info.summary}</p>
      <ul className="mt-2 space-y-1">
        {info.keyPoints.map((pt, i) => (
          <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
            <span className="text-emerald-400 mt-0.5">•</span>
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      {onOpenSimpleCells && (
        <button
          type="button"
          onClick={onOpenSimpleCells}
          className="mt-3 w-full py-1.5 px-3 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-xs font-medium text-emerald-200 hover:bg-emerald-500/25 transition-colors cursor-pointer"
        >
          Inspect 3D Parenchyma, Collenchyma & Sclerenchyma Cells →
        </button>
      )}
    </div>
  );

  const dockNode = (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(PLANT_REGION_INFO) as PlantTissueRegion[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelect(key)}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                selected === key
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {PLANT_REGION_INFO[key].name.split(' (')[0]}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-300 min-w-[180px]">
          <span className="whitespace-nowrap text-slate-400">Layer Separation</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={explodeFactor}
            onChange={(e) => setExplodeFactor(Number(e.target.value))}
            className="w-24 sm:w-28 accent-emerald-400 cursor-pointer"
          />
          <span className="font-mono-num text-emerald-400 w-9 text-right">
            {Math.round(explodeFactor * 100)}%
          </span>
        </label>
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <svg viewBox="0 0 320 320" className="w-64 h-64 sm:w-72 sm:h-72">
        {/* Epidermis outer ring */}
        <circle
          cx="160"
          cy="160"
          r="138"
          fill="#064e3b"
          stroke="#34d399"
          strokeWidth={selected === 'epidermis' ? '8' : '5'}
          className="cursor-pointer"
          onClick={() => handleSelect('epidermis')}
        />
        {/* Collenchyma hypodermis */}
        <circle
          cx="160"
          cy="160"
          r="122"
          fill="#083344"
          stroke="#22d3ee"
          strokeWidth={selected === 'collenchyma' ? '8' : '5'}
          className="cursor-pointer"
          onClick={() => handleSelect('collenchyma')}
        />
        {/* Cortex & Pith Parenchyma */}
        <circle
          cx="160"
          cy="160"
          r="108"
          fill="#065f46"
          stroke="#10b981"
          strokeWidth={selected === 'parenchyma' ? '5' : '2'}
          className="cursor-pointer"
          onClick={() => handleSelect('parenchyma')}
        />
        {/* 8 Vascular Bundles */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          const bx = 160 + Math.cos(a) * 76;
          const by = 160 + Math.sin(a) * 76;
          const deg = (a * 180) / Math.PI;
          return (
            <g key={i} transform={`translate(${bx}, ${by}) rotate(${deg})`}>
              <rect
                x="10"
                y="-11"
                width="9"
                height="22"
                rx="4"
                fill="#f59e0b"
                className="cursor-pointer"
                onClick={() => handleSelect('sclerenchyma')}
              />
              <rect
                x="2"
                y="-9"
                width="8"
                height="18"
                rx="3"
                fill="#a855f7"
                className="cursor-pointer"
                onClick={() => handleSelect('phloem')}
              />
              <rect
                x="-1"
                y="-10"
                width="3"
                height="20"
                fill="#facc15"
                className="cursor-pointer"
                onClick={() => handleSelect('cambium')}
              />
              <circle
                cx="-9"
                cy="-5"
                r="5"
                fill="#38bdf8"
                className="cursor-pointer"
                onClick={() => handleSelect('xylem')}
              />
              <circle
                cx="-9"
                cy="5"
                r="5"
                fill="#38bdf8"
                className="cursor-pointer"
                onClick={() => handleSelect('xylem')}
              />
            </g>
          );
        })}
      </svg>
      <p className="text-xs text-slate-400 mt-1">
        Interactive 2D Dicot Stem Cross-Section — Tap any tissue ring or bundle
      </p>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Dicot Stem Cross-Section (Fig 1.5 · Activity 1.3)"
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
        <LabViewport cameraPosition={[0, 3.6, 5.4]} fov={44} fallback2D={fallback2DNode}>
          <StemCrossSectionScene
            selected={selected}
            onSelect={handleSelect}
            explodeFactor={explodeFactor}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={[0, 3.6, 5.4]}
            minDistance={2.8}
            maxDistance={9.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.65}
          />
        </LabViewport>
      }
    />
  );
};
