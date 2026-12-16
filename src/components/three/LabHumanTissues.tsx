import React, { useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type HumanTissueType = 'epithelial' | 'connective' | 'muscle' | 'nervous';

const HUMAN_TISSUE_DETAILS: Record<
  HumanTissueType,
  {
    name: string;
    color: string;
    locations: string[];
    functions: string[];
    keyFeatures: string;
  }
> = {
  epithelial: {
    name: 'Epithelial Tissue',
    color: '#34d399',
    locations: ['Outer skin epidermis', 'Lining of digestive tract & trachea', 'Kidney nephrons & alveoli'],
    functions: ['Protection', 'Absorption', 'Perception', 'Secretion', 'Filtration'],
    keyFeatures: 'Tightly packed cells resting on a non-cellular basement membrane; no direct blood supply.',
  },
  connective: {
    name: 'Connective Tissue',
    color: '#f59e0b',
    locations: ['Bones & cartilage in limbs/skeleton', 'Tendons & ligaments', 'Adipose tissue under skin & Blood in vessels'],
    functions: ['Connection & binding', 'Mechanical support & protection', 'Transport (blood) & energy storage (fat)'],
    keyFeatures: 'Scattered cells and protein fibres embedded in an extracellular matrix (liquid, jelly-like, or calcified).',
  },
  muscle: {
    name: 'Muscle Tissue',
    color: '#fb7185',
    locations: ['Attached to bones (Skeletal)', 'Walls of gut & blood vessels (Smooth)', 'Wall of the heart (Cardiac)'],
    functions: ['Voluntary body movement', 'Peristalsis & blood vessel regulation', 'Rhythmic lifelong pumping of blood'],
    keyFeatures: 'Contractile muscle fibres capable of contraction and relaxation.',
  },
  nervous: {
    name: 'Nervous Tissue',
    color: '#22d3ee',
    locations: ['Brain and Spinal cord (CNS)', 'Peripheral nerves and Ganglia'],
    functions: ['Receiving external & internal stimuli', 'Transmitting rapid nerve impulses', 'Coordinating body responses'],
    keyFeatures: 'Composed of neurons (cell body, dendrites, axon, myelin sheath, Nodes of Ranvier).',
  },
};

const HumanBodyScene: React.FC<{
  selected: HumanTissueType;
  onSelect: (t: HumanTissueType) => void;
  showLabels: boolean;
}> = ({ selected, onSelect, showLabels }) => {
  return (
    <group position={[0, -0.1, 0]}>
      {/* Head */}
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.45} roughness={0.3} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.56, 0.44, 1.55, 24]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.38} roughness={0.3} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.78, 0.52, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.14, 1.15, 8, 16]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.38} roughness={0.3} />
      </mesh>
      <mesh position={[0.78, 0.52, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.14, 1.15, 8, 16]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.38} roughness={0.3} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.24, -1.05, 0]}>
        <capsuleGeometry args={[0.18, 1.25, 8, 16]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.38} roughness={0.3} />
      </mesh>
      <mesh position={[0.24, -1.05, 0]}>
        <capsuleGeometry args={[0.18, 1.25, 8, 16]} />
        <meshPhysicalMaterial color="#1e293b" transparent opacity={0.38} roughness={0.3} />
      </mesh>

      {/* 1. Nervous Tissue Hotspot: Brain + Spinal Cord */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect('nervous');
        }}
      >
        <mesh position={[0, 1.72, 0]}>
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={selected === 'nervous' ? 1.1 : 0.35}
          />
        </mesh>
        <mesh position={[0, 0.65, -0.14]}>
          <cylinderGeometry args={[0.055, 0.055, 1.7, 12]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={selected === 'nervous' ? 1.0 : 0.3}
          />
        </mesh>
      </group>

      {/* 2. Muscle Tissue Hotspot: Heart + Arm Skeletal Muscle */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect('muscle');
        }}
      >
        <mesh position={[0.08, 0.85, 0.14]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial
            color="#fb7185"
            emissive="#e11d48"
            emissiveIntensity={selected === 'muscle' ? 1.1 : 0.35}
          />
        </mesh>
        <mesh position={[-0.78, 0.65, 0.05]} rotation={[0, 0, 0.2]}>
          <capsuleGeometry args={[0.1, 0.48, 8, 12]} />
          <meshStandardMaterial
            color="#fb7185"
            emissive="#e11d48"
            emissiveIntensity={selected === 'muscle' ? 0.9 : 0.25}
          />
        </mesh>
      </group>

      {/* 3. Connective Tissue Hotspot: Femur Bone + Blood Vessel */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect('connective');
        }}
      >
        <mesh position={[0.24, -0.92, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 1.1, 14]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={selected === 'connective' ? 1.0 : 0.3}
          />
        </mesh>
        <mesh position={[0.78, 0.52, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.9, 12]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={selected === 'connective' ? 1.0 : 0.3}
          />
        </mesh>
      </group>

      {/* 4. Epithelial Tissue Hotspot: Skin Surface Patch */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect('epithelial');
        }}
      >
        <mesh position={[-0.28, 0.35, 0.38]}>
          <boxGeometry args={[0.38, 0.5, 0.08]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#10b981"
            emissiveIntensity={selected === 'epithelial' ? 1.0 : 0.3}
          />
        </mesh>
      </group>

      {showLabels && (
        <>
          <Html position={[0.65, 1.82, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('nervous')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
            >
              Nervous Tissue
            </button>
          </Html>
          <Html position={[0.75, 0.95, 0.25]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('muscle')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-rose-300 border border-rose-500/40 whitespace-nowrap cursor-pointer"
            >
              Muscle Tissue
            </button>
          </Html>
          <Html position={[-0.95, 0.3, 0.3]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('epithelial')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
            >
              Epithelial Tissue
            </button>
          </Html>
          <Html position={[0.85, -0.85, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelect('connective')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
            >
              Connective Tissue
            </button>
          </Html>
        </>
      )}
    </group>
  );
};

export const LabHumanTissues: React.FC<{ onTaskComplete: () => void }> = ({ onTaskComplete }) => {
  const [selected, setSelected] = useState<HumanTissueType>('epithelial');
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [visited, setVisited] = useState<Set<HumanTissueType>>(new Set(['epithelial']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (t: HumanTissueType) => {
    setSelected(t);
    const next = new Set(visited);
    next.add(t);
    setVisited(next);
    if (next.size >= 4) onTaskComplete();
  };

  const detail = HUMAN_TISSUE_DETAILS[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>Human Body Tissues (Figure 1.14)</span>
        <span className="font-mono-num text-emerald-400">Explored {visited.size}/4</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: detail.color }}>
        {detail.name}
      </h3>
      <p className="text-xs text-slate-300 mt-1">{detail.keyFeatures}</p>
      <div className="mt-2 text-[11px] text-slate-300">
        <div className="font-semibold text-slate-200">Locations:</div>
        <div>{detail.locations.join(' · ')}</div>
      </div>
      <div className="mt-1.5 text-[11px] text-slate-300">
        <div className="font-semibold text-slate-200">Functions:</div>
        <div>{detail.functions.join(' · ')}</div>
      </div>
    </div>
  );

  const dockNode = (
    <div className="flex flex-wrap gap-1.5">
      {(Object.keys(HUMAN_TISSUE_DETAILS) as HumanTissueType[]).map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => handleSelect(key)}
          className={`min-h-[34px] px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
            selected === key
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
          }`}
        >
          {HUMAN_TISSUE_DETAILS[key].name}
        </button>
      ))}
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-6">
      <svg viewBox="0 0 220 260" className="w-52 h-56">
        <circle cx="110" cy="38" r="22" fill="#1e293b" stroke="#22d3ee" strokeWidth="2" onClick={() => handleSelect('nervous')} className="cursor-pointer" />
        <rect x="78" y="65" width="64" height="90" rx="18" fill="#1e293b" stroke="#34d399" strokeWidth="2" onClick={() => handleSelect('epithelial')} className="cursor-pointer" />
        <circle cx="118" cy="98" r="12" fill="#fb7185" onClick={() => handleSelect('muscle')} className="cursor-pointer" />
        <rect x="92" y="160" width="12" height="75" rx="6" fill="#f59e0b" onClick={() => handleSelect('connective')} className="cursor-pointer" />
        <rect x="116" y="160" width="12" height="75" rx="6" fill="#f59e0b" onClick={() => handleSelect('connective')} className="cursor-pointer" />
      </svg>
      <p className="text-xs text-slate-400">Tap any anatomical zone to inspect human tissues</p>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Four Main Animal Tissue Types"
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
        <LabViewport cameraPosition={[0, 0.5, 5.5]} fov={45} fallback2D={fallback2DNode}>
          <HumanBodyScene selected={selected} onSelect={handleSelect} showLabels={showLabels} />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={[0, 0.5, 5.5]}
            minDistance={3.0}
            maxDistance={9.0}
            autoRotate={autoRotate}
            autoRotateSpeed={0.65}
          />
        </LabViewport>
      }
    />
  );
};
