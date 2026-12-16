import React, { useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type MeristemZone = 'apical-shoot' | 'intercalary' | 'lateral' | 'apical-root';

const MERISTEM_DETAILS: Record<
  MeristemZone,
  { title: string; location: string; growthType: string; description: string }
> = {
  'apical-shoot': {
    title: 'Apical Meristem (Shoot Apex)',
    location: 'Growing tip of the shoot',
    growthType: 'Primary growth — increases plant height',
    description:
      'Small actively dividing cells with thin walls and prominent nuclei produce new cells that elongate the stem upward and form leaves.',
  },
  intercalary: {
    title: 'Intercalary Meristem (Nodes)',
    location: 'Nodes and base of internodes (prominent in grasses)',
    growthType: 'Increases length of internodes',
    description:
      'Located between mature permanent regions at stem nodes; enables rapid stem elongation and regrowth when grass tips are grazed or cut.',
  },
  lateral: {
    title: 'Lateral Meristem (Cambium)',
    location: 'Lateral cylinder along dicot stems and roots',
    growthType: 'Secondary growth — increases diameter (girth)',
    description:
      'Vascular cambium between xylem and phloem divides laterally to widen the stem and root thickness in dicotyledons.',
  },
  'apical-root': {
    title: 'Apical Meristem (Root Apex)',
    location: 'Growing tip of the root behind the protective root cap',
    growthType: 'Primary growth — increases root length',
    description:
      'Observed in Activity 1.2 (Banyan prop root / Pandanus stilt root): soft, light-coloured apex behind the root cap actively divides by mitosis.',
  },
};

const MeristemPlantScene: React.FC<{
  selected: MeristemZone;
  onSelect: (z: MeristemZone) => void;
  heightFactor: number;
  internodeFactor: number;
  girthFactor: number;
  showLabels: boolean;
}> = ({ selected, onSelect, heightFactor, internodeFactor, girthFactor, showLabels }) => {
  const stemHeight = 1.6 + heightFactor * 1.1 + internodeFactor * 0.7;
  const stemRadius = 0.2 + girthFactor * 0.26;
  const nodeY = -0.3 + internodeFactor * 0.45;
  const shootY = -1.1 + stemHeight;

  return (
    <group position={[0, -0.2, 0]}>
      {/* Soil Horizon Divider */}
      <mesh position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 2.2, 48]} />
        <meshStandardMaterial color="#1e293b" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>

      {/* Main Stem Cylinder (Lateral Meristem expands diameter) */}
      <mesh
        position={[0, -1.1 + stemHeight / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('lateral');
        }}
      >
        <cylinderGeometry args={[stemRadius * 0.85, stemRadius, stemHeight, 24]} />
        <meshStandardMaterial
          color={selected === 'lateral' ? '#f59e0b' : '#15803d'}
          emissive={selected === 'lateral' ? '#b45309' : '#000000'}
          emissiveIntensity={0.4}
          roughness={0.55}
        />
      </mesh>

      {/* Lateral Cambium Ring Highlight */}
      <mesh
        position={[0, -0.55, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('lateral');
        }}
      >
        <cylinderGeometry args={[stemRadius + 0.03, stemRadius + 0.03, 0.65, 24, 1, true]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#d97706"
          emissiveIntensity={selected === 'lateral' ? 0.7 : 0.25}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Intercalary Node Ring + Leaves */}
      <group
        position={[0, nodeY, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('intercalary');
        }}
      >
        <mesh>
          <torusGeometry args={[stemRadius + 0.05, 0.055, 12, 24]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={selected === 'intercalary' ? 0.8 : 0.25}
          />
        </mesh>
        <mesh position={[0.62, 0.14, 0]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.9, 0.04, 0.34]} />
          <meshStandardMaterial color="#10b981" roughness={0.45} />
        </mesh>
        <mesh position={[-0.62, 0.14, 0]} rotation={[0, 0, 0.45]}>
          <boxGeometry args={[0.9, 0.04, 0.34]} />
          <meshStandardMaterial color="#10b981" roughness={0.45} />
        </mesh>
      </group>

      {/* Shoot Apical Meristem Cone */}
      <mesh
        position={[0, shootY + 0.16, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('apical-shoot');
        }}
      >
        <coneGeometry args={[stemRadius * 0.9, 0.45, 20]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={selected === 'apical-shoot' ? 0.85 : 0.3}
          roughness={0.3}
        />
      </mesh>

      {/* Primary Root & Root Apex */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[stemRadius * 0.72, 0.08, 0.9, 18]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>
      <mesh
        position={[0, -2.12, 0]}
        rotation={[Math.PI, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect('apical-root');
        }}
      >
        <coneGeometry args={[0.13, 0.32, 16]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#9333ea"
          emissiveIntensity={selected === 'apical-root' ? 0.9 : 0.35}
        />
      </mesh>

      {showLabels && (
        <>
          <Html position={[0.45, shootY + 0.2, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('apical-shoot')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
            >
              Apical Meristem (Shoot)
            </button>
          </Html>
          <Html position={[-0.9, nodeY + 0.25, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('intercalary')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
            >
              Intercalary Meristem
            </button>
          </Html>
          <Html position={[0.95, -0.55, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('lateral')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
            >
              Lateral Meristem (Cambium)
            </button>
          </Html>
          <Html position={[0.6, -2.1, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('apical-root')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-violet-300 border border-violet-500/40 whitespace-nowrap cursor-pointer"
            >
              Root Apex + Root Cap
            </button>
          </Html>
        </>
      )}
    </group>
  );
};

export const LabMeristemGrowth: React.FC<{ onTaskComplete: () => void }> = ({ onTaskComplete }) => {
  const [selected, setSelected] = useState<MeristemZone>('apical-shoot');
  const [heightFactor, setHeightFactor] = useState(0.35);
  const [internodeFactor, setInternodeFactor] = useState(0.35);
  const [girthFactor, setGirthFactor] = useState(0.25);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [explored, setExplored] = useState<Set<MeristemZone>>(new Set(['apical-shoot']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (z: MeristemZone) => {
    setSelected(z);
    const next = new Set(explored);
    next.add(z);
    setExplored(next);
    if (next.size >= 3) onTaskComplete();
  };

  const detail = MERISTEM_DETAILS[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>Meristematic Growth</span>
        <span className="font-mono-num text-emerald-400">Zones {explored.size}/4</span>
      </div>
      <h3 className="text-base font-semibold text-emerald-300">{detail.title}</h3>
      <p className="text-xs text-cyan-300 mt-0.5">{detail.growthType}</p>
      <p className="text-[11px] text-slate-400 mt-1">Location: {detail.location}</p>
      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{detail.description}</p>
    </div>
  );

  const dockNode = (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="text-xs text-slate-300 flex flex-col gap-1">
          <span className="flex justify-between">
            <span>Apical Height Growth</span>
            <span className="font-mono-num text-emerald-400">{Math.round(heightFactor * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={heightFactor}
            onChange={(e) => {
              setHeightFactor(Number(e.target.value));
              handleSelect('apical-shoot');
            }}
            className="accent-emerald-400 cursor-pointer"
          />
        </label>

        <label className="text-xs text-slate-300 flex flex-col gap-1">
          <span className="flex justify-between">
            <span>Internode Elongation</span>
            <span className="font-mono-num text-cyan-400">{Math.round(internodeFactor * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={internodeFactor}
            onChange={(e) => {
              setInternodeFactor(Number(e.target.value));
              handleSelect('intercalary');
            }}
            className="accent-cyan-400 cursor-pointer"
          />
        </label>

        <label className="text-xs text-slate-300 flex flex-col gap-1">
          <span className="flex justify-between">
            <span>Lateral Girth (Cambium)</span>
            <span className="font-mono-num text-amber-400">{Math.round(girthFactor * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={girthFactor}
            onChange={(e) => {
              setGirthFactor(Number(e.target.value));
              handleSelect('lateral');
            }}
            className="accent-amber-400 cursor-pointer"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
        {(['apical-shoot', 'intercalary', 'lateral', 'apical-root'] as MeristemZone[]).map((z) => (
          <button
            key={z}
            type="button"
            onClick={() => handleSelect(z)}
            className={`min-h-[32px] px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              selected === z
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {MERISTEM_DETAILS[z].title.split(' (')[0]}
          </button>
        ))}
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-6">
      <svg viewBox="0 0 320 280" className="w-64 h-64">
        <line x1="20" y1="200" x2="300" y2="200" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
        <rect
          x={160 - (14 + girthFactor * 16)}
          y={60 - heightFactor * 30}
          width={(14 + girthFactor * 16) * 2}
          height={140 + heightFactor * 30}
          rx="4"
          fill="#15803d"
        />
        <polygon
          points={`160,${38 - heightFactor * 30} ${145},${62 - heightFactor * 30} ${175},${62 - heightFactor * 30}`}
          fill="#34d399"
          onClick={() => handleSelect('apical-shoot')}
          className="cursor-pointer"
        />
        <rect
          x={140}
          y={135 - internodeFactor * 20}
          width={40}
          height={8}
          rx="4"
          fill="#22d3ee"
          onClick={() => handleSelect('intercalary')}
          className="cursor-pointer"
        />
        <polygon
          points="152,250 168,250 160,268"
          fill="#a855f7"
          onClick={() => handleSelect('apical-root')}
          className="cursor-pointer"
        />
      </svg>
      <p className="text-xs text-slate-400">2D Interactive Growth Model — adjust sliders below</p>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Meristematic Growth Zones (Figures 1.2–1.4)"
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
        <LabViewport cameraPosition={[0, 1.0, 5.8]} fov={45} fallback2D={fallback2DNode}>
          <MeristemPlantScene
            selected={selected}
            onSelect={handleSelect}
            heightFactor={heightFactor}
            internodeFactor={internodeFactor}
            girthFactor={girthFactor}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={[0, 1.0, 5.8]}
            minDistance={3.0}
            maxDistance={9.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.65}
          />
        </LabViewport>
      }
    />
  );
};
