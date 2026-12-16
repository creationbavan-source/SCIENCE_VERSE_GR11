import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Zap } from 'lucide-react';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type NeuronPart =
  | 'dendrites'
  | 'cell-body'
  | 'nucleus'
  | 'mitochondria'
  | 'golgi'
  | 'er'
  | 'axon'
  | 'myelin'
  | 'nodes'
  | 'terminals';

export type NeuronKind = 'motor' | 'sensory' | 'inter';

const PART_INFO: Record<NeuronPart, { name: string; role: string; color: string }> = {
  dendrites: {
    name: 'Dendrites',
    role: 'Short, branched cytoplasmic projections receiving stimuli from receptors or other neurons and transmitting impulses TOWARD the cell body.',
    color: '#34d399',
  },
  'cell-body': {
    name: 'Cell Body (Soma)',
    role: 'Metabolic center of the neuron containing a prominent nucleus, abundant mitochondria, Golgi body, and endoplasmic reticulum.',
    color: '#22d3ee',
  },
  nucleus: {
    name: 'Nucleus',
    role: 'Large spherical central organelle inside the cell body controlling gene expression, protein synthesis, and neuron maintenance.',
    color: '#c084fc',
  },
  mitochondria: {
    name: 'Mitochondria',
    role: 'Abundant energy-generating organelles supplying ATP needed to maintain ion gradients and fire continuous nerve impulses.',
    color: '#fb923c',
  },
  golgi: {
    name: 'Golgi Body',
    role: 'Stacked membranous cisternae inside the cell body that package proteins and neurotransmitter vesicles.',
    color: '#f472b6',
  },
  er: {
    name: 'Endoplasmic Reticulum',
    role: 'Membrane network (Nissl granules / rough ER) inside the cell body synthesizing proteins needed by the long axon.',
    color: '#67e8f9',
  },
  axon: {
    name: 'Axon',
    role: 'Single long nerve fibre arising from the cell body that conducts electrical nerve impulses AWAY from the cell body.',
    color: '#38bdf8',
  },
  myelin: {
    name: 'Myelin Sheath',
    role: 'Insulating fatty sheath wrapping the axon; prevents ion leakage and dramatically speeds up nerve impulse conduction.',
    color: '#fde047',
  },
  nodes: {
    name: 'Nodes of Ranvier',
    role: 'Unmyelinated gaps between adjacent myelin segments where the nerve impulse jumps rapidly from node to node.',
    color: '#38bdf8',
  },
  terminals: {
    name: 'Axon Terminals',
    role: 'Branched distal endings of the axon that pass the signal across synapses to effectors (muscles/glands) or the next neuron.',
    color: '#a855f7',
  },
};

const NEURON_TYPE_SUMMARY: Record<
  NeuronKind,
  { title: string; cellBodyLoc: string; direction: string }
> = {
  motor: {
    title: 'Motor Neuron',
    cellBodyLoc: 'Star-shaped cell body inside the CNS (long myelinated axon)',
    direction: 'CNS → Effectors (Muscles or Glands)',
  },
  sensory: {
    title: 'Sensory Neuron',
    cellBodyLoc: 'Cell body on a side stalk inside a Ganglion (outside CNS)',
    direction: 'Receptors (Sense organs) → CNS',
  },
  inter: {
    title: 'Interneuron (Relay)',
    cellBodyLoc: 'Compact neuron located entirely inside the CNS',
    direction: 'Sensory Neuron → Motor Neuron (within CNS)',
  },
};

const NODE_POSITIONS = [-0.25, 0.65, 1.55];

const NeuronScene: React.FC<{
  selectedPart: NeuronPart;
  onSelectPart: (p: NeuronPart) => void;
  neuronType: NeuronKind;
  myelinated: boolean;
  loopImpulse: boolean;
  singlePulseNonce: number;
  showLabels: boolean;
}> = ({
  selectedPart,
  onSelectPart,
  neuronType,
  myelinated,
  loopImpulse,
  singlePulseNonce,
  showLabels,
}) => {
  const impulseSphereRef = useRef<THREE.Mesh>(null);
  const impulseRingRef = useRef<THREE.Mesh>(null);
  const nodeMatRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const progressRef = useRef(0);
  const singlePulseActiveRef = useRef(false);
  const lastNonceRef = useRef(singlePulseNonce);

  const isSensory = neuronType === 'sensory';
  const isInter = neuronType === 'inter';
  const hasMyelin = !isInter && myelinated;

  const cellBodyPos: [number, number, number] = isSensory
    ? [0.1, 0.88, 0]
    : isInter
    ? [-0.65, 0, 0]
    : [-1.85, 0, 0];

  // Curved TubeGeometry branches for Dendrites
  const dendriteGeometries = useMemo(() => {
    const specs = [
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.35, 0.35, 0.12), new THREE.Vector3(-0.72, 0.58, 0.2)],
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.42, 0.1, -0.1), new THREE.Vector3(-0.82, 0.16, -0.18)],
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.4, -0.15, 0.14), new THREE.Vector3(-0.8, -0.22, 0.2)],
      [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.32, -0.38, -0.12), new THREE.Vector3(-0.68, -0.62, -0.22)],
      [new THREE.Vector3(-0.35, 0.35, 0.12), new THREE.Vector3(-0.55, 0.52, 0.02), new THREE.Vector3(-0.75, 0.72, -0.05)],
    ];
    return specs.map((pts) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.032, 8, false));
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (singlePulseNonce !== lastNonceRef.current) {
      lastNonceRef.current = singlePulseNonce;
      progressRef.current = 0;
      singlePulseActiveRef.current = true;
    }

    const active = loopImpulse || singlePulseActiveRef.current;
    if (!impulseSphereRef.current || !impulseRingRef.current) return;

    if (!active) {
      impulseSphereRef.current.visible = false;
      impulseRingRef.current.visible = false;
      return;
    }

    // Myelinated conduction is visibly faster than unmyelinated / interneuron
    const speed = hasMyelin ? 0.68 : 0.34;
    progressRef.current += dt * speed;
    if (progressRef.current >= 1) {
      if (loopImpulse) {
        progressRef.current = progressRef.current % 1;
      } else {
        progressRef.current = 0;
        singlePulseActiveRef.current = false;
        impulseSphereRef.current.visible = false;
        impulseRingRef.current.visible = false;
        return;
      }
    }

    const p = progressRef.current;
    const startX = -2.55;
    const endX = isInter ? 1.35 : 2.55;
    let x = startX + p * (endX - startX);
    let y = 0;

    // Sensory neuron impulse bypasses side stalk past ganglion
    if (isSensory && Math.abs(x - 0.1) < 0.22 && p > 0.38 && p < 0.52) {
      y = 0.08;
    }

    // Saltatory jump acceleration near Nodes of Ranvier
    if (hasMyelin && x > -0.7 && x < 2.05) {
      const nearestNode = NODE_POSITIONS.reduce((best, n) =>
        Math.abs(n - x) < Math.abs(best - x) ? n : best
      );
      if (Math.abs(nearestNode - x) > 0.12) {
        y += Math.sin(((x + 0.7) / 2.75) * Math.PI * 6) * 0.08;
      }
    }

    impulseSphereRef.current.visible = true;
    impulseRingRef.current.visible = true;
    impulseSphereRef.current.position.set(x, y, 0);
    impulseRingRef.current.position.set(x, y, 0);
    const pulseScale = 1 + Math.sin(p * Math.PI * 12) * 0.18;
    impulseRingRef.current.scale.setScalar(pulseScale);

    // Light up Nodes of Ranvier as impulse passes
    NODE_POSITIONS.forEach((nx, i) => {
      const mat = nodeMatRefs.current[i];
      if (!mat) return;
      const dist = Math.abs(x - nx);
      mat.emissiveIntensity = dist < 0.25 ? 2.0 : 0.45;
    });
  });

  const dendriteOrigin: [number, number, number] = isSensory
    ? [-2.15, 0, 0]
    : [cellBodyPos[0] - 0.36, 0, 0];

  return (
    <group position={[0, -0.05, 0]}>
      {/* 1. CELL BODY (Translucent Soma Cutaway revealing organelles) */}
      <group position={cellBodyPos}>
        {/* Translucent Ganglion halo in Sensory mode */}
        {isSensory && (
          <mesh>
            <sphereGeometry args={[0.72, 24, 24]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              transparent
              opacity={0.14}
              roughness={0.2}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Soma Outer Membrane */}
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('cell-body');
          }}
        >
          <dodecahedronGeometry args={[0.52, 1]} />
          <meshPhysicalMaterial
            color={selectedPart === 'cell-body' ? '#22d3ee' : '#0891b2'}
            transparent
            opacity={0.42}
            roughness={0.2}
            clearcoat={0.6}
          />
        </mesh>

        {/* Nucleus */}
        <mesh
          position={[0, 0.02, 0.04]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('nucleus');
          }}
        >
          <sphereGeometry args={[0.19, 18, 18]} />
          <meshStandardMaterial
            color={selectedPart === 'nucleus' ? '#e879f9' : '#a855f7'}
            emissive="#9333ea"
            emissiveIntensity={selectedPart === 'nucleus' ? 0.6 : 0.2}
            roughness={0.3}
          />
        </mesh>

        {/* Mitochondria (Capsules) */}
        {[
          [-0.22, 0.2, 0.16],
          [0.2, -0.22, 0.16],
        ].map((mp, idx) => (
          <mesh
            key={idx}
            position={mp as [number, number, number]}
            rotation={[0.4, 0.3, idx === 0 ? 0.7 : -0.6]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectPart('mitochondria');
            }}
          >
            <capsuleGeometry args={[0.045, 0.1, 6, 12]} />
            <meshStandardMaterial
              color="#fb923c"
              emissive={selectedPart === 'mitochondria' ? '#ea580c' : '#000000'}
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}

        {/* Golgi Body (Stacked crescents) */}
        <group
          position={[0.24, 0.16, 0.14]}
          rotation={[0, 0, -0.5]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('golgi');
          }}
        >
          {[-0.04, 0, 0.04].map((gy, idx) => (
            <mesh key={idx} position={[0, gy, 0]}>
              <torusGeometry args={[0.075 - idx * 0.008, 0.015, 8, 16, Math.PI]} />
              <meshStandardMaterial
                color="#f472b6"
                emissive={selectedPart === 'golgi' ? '#db2777' : '#000000'}
                emissiveIntensity={0.7}
              />
            </mesh>
          ))}
        </group>

        {/* Endoplasmic Reticulum */}
        <group
          position={[-0.22, -0.18, 0.14]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart('er');
          }}
        >
          {[0, 0.045].map((ez, idx) => (
            <mesh key={idx} position={[0, 0, ez]} rotation={[0.3, 0.2, 0]}>
              <boxGeometry args={[0.16, 0.09, 0.02]} />
              <meshStandardMaterial
                color="#67e8f9"
                emissive={selectedPart === 'er' ? '#0891b2' : '#000000'}
                emissiveIntensity={0.7}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Sensory side stalk connecting soma in ganglion to main axon */}
      {isSensory && (
        <mesh position={[0.1, 0.42, 0]}>
          <cylinderGeometry args={[0.065, 0.065, 0.78, 12]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.35} />
        </mesh>
      )}

      {/* 2. DENDRITES (Organic TubeGeometry Tree) */}
      <group
        position={dendriteOrigin}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('dendrites');
        }}
      >
        {dendriteGeometries.map((geom, i) => (
          <mesh key={i} geometry={geom}>
            <meshStandardMaterial
              color={selectedPart === 'dendrites' ? '#6ee7b7' : '#10b981'}
              emissive={selectedPart === 'dendrites' ? '#059669' : '#000000'}
              emissiveIntensity={0.45}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>

      {/* 3. MAIN AXON SHAFT */}
      <mesh
        position={[isInter ? 0.35 : 0.15, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('axon');
        }}
      >
        <cylinderGeometry args={[0.075, 0.075, isInter ? 2.0 : 4.6, 16]} />
        <meshStandardMaterial
          color={selectedPart === 'axon' ? '#7dd3fc' : '#0284c7'}
          roughness={0.28}
        />
      </mesh>

      {/* 4. MYELIN SHEATH SEGMENTS & NODES OF RANVIER */}
      {hasMyelin &&
        [-0.7, 0.2, 1.1, 2.0].map((mx, idx) => (
          <group key={idx}>
            <mesh
              position={[mx, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectPart('myelin');
              }}
            >
              <capsuleGeometry args={[0.18, 0.48, 10, 18]} />
              <meshPhysicalMaterial
                color={selectedPart === 'myelin' ? '#fef08a' : '#eab308'}
                roughness={0.28}
                clearcoat={0.4}
              />
            </mesh>
            {idx < 3 && (
              <mesh
                position={[NODE_POSITIONS[idx], 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPart('nodes');
                }}
              >
                <torusGeometry args={[0.115, 0.032, 10, 20]} />
                <meshStandardMaterial
                  ref={(el) => {
                    nodeMatRefs.current[idx] = el;
                  }}
                  color={selectedPart === 'nodes' ? '#f43f5e' : '#38bdf8'}
                  emissive="#0ea5e9"
                  emissiveIntensity={0.45}
                />
              </mesh>
            )}
          </group>
        ))}

      {/* 5. AXON TERMINALS + SYNAPTIC KNOBS */}
      <group
        position={[isInter ? 1.35 : 2.45, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('terminals');
        }}
      >
        {[-0.32, 0, 0.32].map((ty, i) => (
          <group key={i}>
            <mesh position={[0.22, ty * 0.65, 0]} rotation={[0, 0, Math.PI / 2 - ty * 0.9]}>
              <cylinderGeometry args={[0.025, 0.045, 0.55, 10]} />
              <meshStandardMaterial
                color={selectedPart === 'terminals' ? '#d8b4fe' : '#a855f7'}
              />
            </mesh>
            <mesh position={[0.48, ty, 0]}>
              <sphereGeometry args={[0.068, 12, 12]} />
              <meshStandardMaterial
                color="#e879f9"
                emissive="#a855f7"
                emissiveIntensity={0.5}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6. ANIMATED NERVE IMPULSE WAVE */}
      <mesh ref={impulseSphereRef} visible={false}>
        <sphereGeometry args={[0.2, 18, 18]} />
        <meshStandardMaterial
          color="#6ee7b7"
          emissive="#10b981"
          emissiveIntensity={1.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={impulseRingRef} rotation={[0, Math.PI / 2, 0]} visible={false}>
        <torusGeometry args={[0.26, 0.028, 10, 24]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={1.5}
          transparent
          opacity={0.8}
        />
      </mesh>

      {showLabels && (
        <>
          <Html position={[-2.75, 0.85, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelectPart('dendrites')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
            >
              Dendrites
            </button>
          </Html>
          <Html position={[cellBodyPos[0], cellBodyPos[1] + 0.82, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelectPart('cell-body')}
              className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
            >
              {isSensory ? 'Cell Body (Ganglion)' : 'Cell Body · Organelles'}
            </button>
          </Html>
          {hasMyelin && (
            <>
              <Html position={[0.2, -0.48, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelectPart('myelin')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                >
                  Myelin Sheath
                </button>
              </Html>
              <Html position={[0.65, 0.5, 0]} center distanceFactor={8.5}>
                <button
                  type="button"
                  onClick={() => onSelectPart('nodes')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-sky-300 border border-sky-500/40 whitespace-nowrap cursor-pointer"
                >
                  Node of Ranvier
                </button>
              </Html>
            </>
          )}
          <Html position={[isInter ? 1.8 : 2.85, -0.62, 0]} center distanceFactor={8.5}>
            <button
              type="button"
              onClick={() => onSelectPart('terminals')}
              className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-violet-300 border border-violet-500/40 whitespace-nowrap cursor-pointer"
            >
              Axon Terminals
            </button>
          </Html>
        </>
      )}
    </group>
  );
};

export const LabNeuron: React.FC<{ onTaskComplete: () => void }> = ({ onTaskComplete }) => {
  const [selectedPart, setSelectedPart] = useState<NeuronPart>('cell-body');
  const [neuronType, setNeuronType] = useState<NeuronKind>('motor');
  const [myelinated, setMyelinated] = useState(true);
  const [loopImpulse, setLoopImpulse] = useState(true);
  const [singlePulseNonce, setSinglePulseNonce] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [visitedParts, setVisitedParts] = useState<Set<NeuronPart>>(new Set(['cell-body']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelectPart = (p: NeuronPart) => {
    setSelectedPart(p);
    const next = new Set(visitedParts);
    next.add(p);
    setVisitedParts(next);
    if (next.size >= 5) onTaskComplete();
  };

  const partDetail = PART_INFO[selectedPart];
  const typeSummary = NEURON_TYPE_SUMMARY[neuronType];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>{typeSummary.title}</span>
        <span className="font-mono-num text-emerald-400">Parts {visitedParts.size}/10</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: partDetail.color }}>
        {partDetail.name}
      </h3>
      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{partDetail.role}</p>
      <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-slate-400 space-y-0.5">
        <div>
          <span className="text-slate-200">Impulse Path:</span> {typeSummary.direction}
        </div>
        <div>
          <span className="text-slate-200">Cell Body:</span> {typeSummary.cellBodyLoc}
        </div>
        {neuronType !== 'inter' && (
          <div>
            <span className="text-slate-200">Conduction:</span>{' '}
            {myelinated
              ? 'Fast saltatory conduction across Nodes of Ranvier'
              : 'Slower continuous conduction (unmyelinated)'}
          </div>
        )}
      </div>
    </div>
  );

  const dockNode = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-lg">
          {(['motor', 'sensory', 'inter'] as NeuronKind[]).map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => setNeuronType(kind)}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                neuronType === kind ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {NEURON_TYPE_SUMMARY[kind].title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setLoopImpulse(false);
              setSinglePulseNonce((n) => n + 1);
            }}
            className="min-h-[34px] px-3 py-1 rounded text-xs font-medium bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5" />
            Fire Impulse
          </button>
          <button
            type="button"
            onClick={() => setLoopImpulse((v) => !v)}
            className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium border cursor-pointer whitespace-nowrap ${
              loopImpulse
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-900 border-white/10 text-slate-300'
            }`}
          >
            {loopImpulse ? 'Continuous: On' : 'Continuous: Off'}
          </button>
          {neuronType !== 'inter' && (
            <button
              type="button"
              onClick={() => setMyelinated((v) => !v)}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium border cursor-pointer whitespace-nowrap ${
                myelinated
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              {myelinated ? 'Myelin: Present' : 'Myelin: Absent'}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
        {(Object.keys(PART_INFO) as NeuronPart[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => handleSelectPart(p)}
            className={`min-h-[30px] px-2 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              selectedPart === p
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {PART_INFO[p].name}
          </button>
        ))}
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center">
      <svg viewBox="0 0 420 160" className="w-full max-w-md h-40">
        <line x1="120" y1="80" x2="355" y2="80" stroke="#38bdf8" strokeWidth="6" />
        {[170, 225, 280].map((mx) => (
          <rect key={mx} x={mx} y="66" width="38" height="28" rx="12" fill="#eab308" />
        ))}
        <circle cx="95" cy="80" r="28" fill="#0891b2" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="95" cy="80" r="10" fill="#a855f7" />
        <line x1="38" y1="55" x2="72" y2="72" stroke="#34d399" strokeWidth="3" />
        <line x1="34" y1="82" x2="68" y2="82" stroke="#34d399" strokeWidth="3" />
        <line x1="40" y1="108" x2="72" y2="88" stroke="#34d399" strokeWidth="3" />
      </svg>
      <div className="text-sm font-semibold text-cyan-300">{typeSummary.title}</div>
      <p className="text-xs text-slate-300 mt-0.5">{typeSummary.direction}</p>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Nervous Tissue · Neuron Impulse Lab (Figures 1.21–1.22)"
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
        <LabViewport cameraPosition={[0, 0.75, 6.2]} fov={44} fallback2D={fallback2DNode}>
          <NeuronScene
            selectedPart={selectedPart}
            onSelectPart={handleSelectPart}
            neuronType={neuronType}
            myelinated={myelinated}
            loopImpulse={loopImpulse}
            singlePulseNonce={singlePulseNonce}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={[0, 0.75, 6.2]}
            minDistance={2.8}
            maxDistance={10.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.55}
          />
        </LabViewport>
      }
    />
  );
};
