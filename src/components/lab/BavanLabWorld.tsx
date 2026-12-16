import React, { Component, ErrorInfo, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Html, Lightformer, OrbitControls } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  DoorOpen,
  FlaskConical,
  LogOut,
  Play,
  Smartphone,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { BavanLabStationId, LabId } from '../../types/curriculum';
import { AssistantCompanion } from '../assistant/AssistantCompanion';
import { MicroscopeView } from '../views/MicroscopeView';
import { detectWebGLCapabilities } from '../three/WebGLGuard';
import { LabPlantTissue } from '../three/LabPlantTissue';
import { LabMeristemGrowth } from '../three/LabMeristemGrowth';
import { LabSimpleCells } from '../three/LabSimpleCells';
import { LabVascularTransport } from '../three/LabVascularTransport';
import { LabBloodTissue } from '../three/LabBloodTissue';
import { LabMuscleComparison } from '../three/LabMuscleComparison';
import { LabNeuron } from '../three/LabNeuron';

export interface BavanStationMeta {
  id: BavanLabStationId;
  number: number;
  title: string;
  shortLabel: string;
  category: 'Tools' | 'Plant Tissues' | 'Animal Tissues';
  color: string;
  objective: string;
  procedure: string[];
  position: [number, number, number];
  cameraOffset: [number, number, number];
  checkQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const BAVAN_LAB_STATIONS: BavanStationMeta[] = [
  {
    id: 'microscope-lab',
    number: 1,
    title: 'MICROSCOPE LAB',
    shortLabel: 'Microscope',
    category: 'Tools',
    color: '#22d3ee',
    objective: 'Calibrate optical magnification (40×–400×) and identify Grade 11 specimen slides.',
    procedure: [
      'Select any slide specimen from the tray and set magnification to 100× or 400×.',
      'Use fine focus to inspect cell walls, nuclei, or striations and verify identification.',
    ],
    position: [-7.2, 0, -5.2],
    cameraOffset: [2.2, 2.3, 3.0],
    checkQuestion: {
      prompt: 'Which magnification adjustment brings faint cell structures into crisp focus at 400×?',
      options: [
        'Fine focus knob while regulating condenser light',
        'Removing the objective lens completely',
        'Increasing slide thickness ten times',
      ],
      correctIndex: 0,
      explanation: 'At high power (400×), fine focusing sharpens cellular details safely without hitting the slide.',
    },
  },
  {
    id: 'plant-cell-lab',
    number: 2,
    title: 'PLANT CELL LAB',
    shortLabel: 'Plant Cell & Stem',
    category: 'Plant Tissues',
    color: '#34d399',
    objective: 'Inspect the dicot stem cross-section (Fig 1.5) from Epidermis inward to Xylem.',
    procedure: [
      'Tap the concentric tissue rings: Epidermis, Collenchyma, Parenchyma, Sclerenchyma, Phloem, Cambium, and Xylem.',
      'Observe how vascular bundles sit arranged in a ring inside dicotyledonous stems.',
    ],
    position: [-6.4, 0, -9.2],
    cameraOffset: [2.3, 2.2, 2.6],
    checkQuestion: {
      prompt: 'In a dicot stem vascular bundle (Fig 1.5), which meristematic layer lies between xylem and phloem?',
      options: ['Vascular cambium', 'Root cap', 'Cuticle'],
      correctIndex: 0,
      explanation: 'Cambium lies between xylem and phloem in dicot stems and drives secondary thickening.',
    },
  },
  {
    id: 'meristem-lab',
    number: 3,
    title: 'MERISTEMATIC TISSUE LAB',
    shortLabel: 'Meristems',
    category: 'Plant Tissues',
    color: '#10b981',
    objective: 'Compare Apical, Intercalary, and Lateral (Cambium) growth zones and all 6 textbook features.',
    procedure: [
      'Activate shoot and root tip growth sliders to observe primary vertical elongation.',
      'Switch to Lateral Cambium view to observe increase in stem diameter (girth).',
    ],
    position: [-4.2, 0, -12.6],
    cameraOffset: [1.6, 2.2, 3.1],
    checkQuestion: {
      prompt: 'Which textbook feature accurately describes meristematic cells?',
      options: [
        'Small living cells with thin walls, dense cytoplasm, large nucleus, and no/tiny vacuoles',
        'Dead lignified cells with large central air cavities',
        'Multinucleated fibres with cross striations',
      ],
      correctIndex: 0,
      explanation: 'Actively dividing meristematic cells lack large vacuoles and possess thin walls and prominent nuclei.',
    },
  },
  {
    id: 'parenchyma-lab',
    number: 4,
    title: 'PARENCHYMA LAB',
    shortLabel: 'Parenchyma',
    category: 'Plant Tissues',
    color: '#4ade80',
    objective: 'Examine spherical/isodiametric living cells with thin cellulose walls and intercellular spaces.',
    procedure: [
      'Rotate the cutaway parenchyma cluster to observe the large central vacuole and thin peripheral cytoplasm.',
      'Inspect intercellular air spaces enabling gas exchange and soft tissue packing.',
    ],
    position: [-1.4, 0, -14.2],
    cameraOffset: [0.5, 2.1, 3.3],
    checkQuestion: {
      prompt: 'Which pair of roles correctly belongs to parenchyma tissue (p. 6)?',
      options: [
        'Food/water storage, photosynthesis (chlorenchyma), and turgidity support',
        'Conducting nerve impulses and blood clotting',
        'Providing rigid dead mechanical strength with thick lignin',
      ],
      correctIndex: 0,
      explanation: 'Living parenchyma stores food and water, performs photosynthesis when containing chloroplasts, and gives turgid support.',
    },
  },
  {
    id: 'collenchyma-lab',
    number: 5,
    title: 'COLLENCHYMA LAB',
    shortLabel: 'Collenchyma',
    category: 'Plant Tissues',
    color: '#06b6d4',
    objective: 'Study unevenly thickened cell corners (cellulose + pectin) providing flexible mechanical support.',
    procedure: [
      'Inspect the polygonal elongated cells in 3D and zoom toward the thickened corners.',
      'Note the absence of intercellular spaces while remaining living at maturity.',
    ],
    position: [1.6, 0, -14.2],
    cameraOffset: [-0.5, 2.1, 3.3],
    checkQuestion: {
      prompt: 'Where are the extra cellulose thickenings concentrated in collenchyma cells?',
      options: [
        'At the corners of polygonal living cells',
        'Only along perforated sieve plates',
        'Evenly around dead hollow lumens with lignin',
      ],
      correctIndex: 0,
      explanation: 'Collenchyma is uniquely characterized by uneven wall thickening at the cell corners, giving flexible strength to stems and petioles.',
    },
  },
  {
    id: 'sclerenchyma-lab',
    number: 6,
    title: 'SCLERENCHYMA LAB',
    shortLabel: 'Sclerenchyma',
    category: 'Plant Tissues',
    color: '#f59e0b',
    objective: 'Observe dead cells with uniformly thick lignified walls: Fibres and Sclereids (Stone cells).',
    procedure: [
      'Inspect the thick secondary lignin deposit and narrow empty lumen lacking living protoplasm.',
      'Compare elongated sclerenchyma fibres (coconut coir/hemp) with compact rounded sclereids (guava/pear grit).',
    ],
    position: [4.4, 0, -12.6],
    cameraOffset: [-1.6, 2.2, 3.1],
    checkQuestion: {
      prompt: 'Why are mature sclerenchyma cells dead when fulfilling their mechanical role?',
      options: [
        'Uniformly thick lignified secondary walls obliterate protoplasm, leaving rigid hollow support',
        'They dissolve into liquid blood plasma',
        'They lack any cell wall at all',
      ],
      correctIndex: 0,
      explanation: 'Heavy lignin deposition forms strong non-living walls that support mature plant parts such as seed coats and coir fibres.',
    },
  },
  {
    id: 'xylem-phloem-lab',
    number: 7,
    title: 'XYLEM AND PHLOEM LAB',
    shortLabel: 'Xylem & Phloem',
    category: 'Plant Tissues',
    color: '#38bdf8',
    objective: 'Simulate upward water transport in Xylem and bidirectional sugar translocation in Phloem.',
    procedure: [
      'Toggle between Xylem (vessels, tracheids, fibres, parenchyma) and Phloem (sieve tubes, companion cells, parenchyma, fibres).',
      'Observe animated particle movement directions across dissolved end walls vs sieve plates.',
    ],
    position: [6.5, 0, -9.2],
    cameraOffset: [-2.3, 2.2, 2.6],
    checkQuestion: {
      prompt: 'Which statement accurately contrasts Xylem and Phloem transport (p. 9–10)?',
      options: [
        'Xylem conducts water/minerals upward via dead vessels; Phloem translocates food bidirectionally via living sieve tubes',
        'Xylem transports sucrose downward only; Phloem transports mineral salts upward only',
        'Both tissues consist entirely of dead cells without nuclei',
      ],
      correctIndex: 0,
      explanation: 'Xylem vessels/tracheids are dead tubes carrying water upward; living sieve tubes assisted by companion cells translocate organic food.',
    },
  },
  {
    id: 'blood-lab',
    number: 8,
    title: 'BLOOD LAB',
    shortLabel: 'Blood Tissue',
    category: 'Animal Tissues',
    color: '#ef4444',
    objective: 'Examine blood connective tissue: Plasma matrix, Biconcave RBCs, Nucleated WBCs, and Platelets.',
    procedure: [
      'Adjust blood stream speed and click Red Blood Cells, White Blood Cells, Platelets, and Plasma.',
      'Compare non-nucleated biconcave erythrocytes with larger lobed-nucleus leucocytes.',
    ],
    position: [7.2, 0, -5.2],
    cameraOffset: [-2.2, 2.3, 3.0],
    checkQuestion: {
      prompt: 'Which blood component lacks a nucleus when mature and contains haemoglobin for oxygen transport?',
      options: [
        'Red Blood Cells (Erythrocytes)',
        'White Blood Cells (Leucocytes)',
        'Epithelial columnar cells',
      ],
      correctIndex: 0,
      explanation: 'Mature mammalian red blood cells are biconcave, non-nucleated discs packed with oxygen-carrying haemoglobin.',
    },
  },
  {
    id: 'muscle-lab',
    number: 9,
    title: 'MUSCLE LAB',
    shortLabel: 'Muscle Types',
    category: 'Animal Tissues',
    color: '#fb7185',
    objective: 'Compare Smooth, Skeletal, and Cardiac muscle shape, nuclei, striations, and intercalated discs.',
    procedure: [
      'Trigger contraction animations across all three muscle types side by side.',
      'Locate peripheral multiple nuclei in skeletal fibres vs central single nuclei and intercalated discs in cardiac muscle.',
    ],
    position: [4.8, 0, -2.0],
    cameraOffset: [-1.8, 2.1, 2.8],
    checkQuestion: {
      prompt: 'Which combination uniquely identifies Cardiac Muscle tissue (p. 14)?',
      options: [
        'Branched striated fibres, single central nucleus, intercalated discs, involuntary & never fatigues',
        'Spindle-shaped unbranched cells without striations under voluntary control',
        'Unbranched cylindrical multinucleated fibres attached to bones',
      ],
      correctIndex: 0,
      explanation: 'Cardiac muscle cells branch and interconnect via intercalated discs to beat rhythmically without fatigue.',
    },
  },
  {
    id: 'neuron-lab',
    number: 10,
    title: 'NEURON LAB',
    shortLabel: 'Neuron & Impulse',
    category: 'Animal Tissues',
    color: '#a855f7',
    objective: 'Fire action-potential impulses along a detailed 3D neuron with Dendrites, Soma, Axon, and Myelin.',
    procedure: [
      'Inspect organelles in the cell body (nucleus, mitochondria, Golgi body, ER) and click Nodes of Ranvier.',
      'Toggle myelin sheath and fire an impulse pulse to observe faster saltatory conduction.',
    ],
    position: [-4.8, 0, -2.0],
    cameraOffset: [1.8, 2.1, 2.8],
    checkQuestion: {
      prompt: 'Which part of a neuron receives incoming stimuli and conducts impulses TOWARD the cell body?',
      options: ['Dendrites', 'Axon terminals', 'Myelin sheath'],
      correctIndex: 0,
      explanation: 'Dendrites carry nerve impulses toward the cell body, while the long axon conducts impulses away from it.',
    },
  },
];

export function mapLabIdToStation(labId?: LabId): BavanLabStationId | null {
  switch (labId) {
    case 'plant-cell-lab':
      return 'plant-cell-lab';
    case 'meristem-growth-lab':
      return 'meristem-lab';
    case 'simple-cells-lab':
      return 'parenchyma-lab';
    case 'vascular-transport-lab':
      return 'xylem-phloem-lab';
    case 'muscle-lab':
      return 'muscle-lab';
    case 'neuron-lab':
      return 'neuron-lab';
    case 'human-tissue-lab':
      return 'blood-lab';
    default:
      return null;
  }
}

type WorldPhase = 'exterior' | 'entering' | 'hall' | 'station-focus' | 'exiting';

class WorldErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_err: Error, _info: ErrorInfo) {}
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const StationHologramMesh: React.FC<{ color: string; index: number; active: boolean }> = ({
  color,
  index,
  active,
}) => {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * (active ? 1.4 : 0.7) + index;
    ref.current.position.y = 1.45 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.08;
  });

  return (
    <group ref={ref} position={[0, 1.45, 0]}>
      {index % 3 === 0 ? (
        <mesh>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 1.1 : 0.65}
            wireframe={false}
            roughness={0.2}
          />
        </mesh>
      ) : index % 3 === 1 ? (
        <mesh rotation={[0.4, 0, 0.3]}>
          <torusGeometry args={[0.28, 0.09, 14, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 1.1 : 0.65}
            roughness={0.25}
          />
        </mesh>
      ) : (
        <mesh>
          <cylinderGeometry args={[0.18, 0.24, 0.48, 12]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={active ? 1.1 : 0.65}
            roughness={0.25}
          />
        </mesh>
      )}
    </group>
  );
};

interface BavanLabSceneProps {
  phase: WorldPhase;
  selectedStationId: BavanLabStationId | null;
  completedStations: BavanLabStationId[];
  onPhaseReachHall: () => void;
  onPhaseReachExterior: () => void;
  onSelectStation: (id: BavanLabStationId) => void;
}

const BavanLab3DScene: React.FC<BavanLabSceneProps> = ({
  phase,
  selectedStationId,
  completedStations,
  onPhaseReachHall,
  onPhaseReachExterior,
  onSelectStation,
}) => {
  const { camera } = useThree();
  const leftDoorRef = useRef<THREE.Mesh | null>(null);
  const rightDoorRef = useRef<THREE.Mesh | null>(null);
  const doorOpenRef = useRef(0);
  const camTargetRef = useRef(new THREE.Vector3(0, 2.2, 2.0));
  const lookAtVec = useRef(new THREE.Vector3(0, 2.2, 2.0));
  const particlesRef = useRef<THREE.Points | null>(null);
  const transitionDoneRef = useRef(false);

  useEffect(() => {
    transitionDoneRef.current = false;
  }, [phase, selectedStationId]);

  const particlePositions = useMemo(() => {
    const count = 160;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = 0.5 + Math.random() * 8;
      arr[i * 3 + 2] = 12 - Math.random() * 28;
    }
    return arr;
  }, []);

  const selectedStation = useMemo(
    () => BAVAN_LAB_STATIONS.find((s) => s.id === selectedStationId) ?? null,
    [selectedStationId]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }

    // Twin sliding doors
    const targetDoor =
      phase === 'entering' || phase === 'hall' || phase === 'station-focus' ? 1 : 0;
    doorOpenRef.current = THREE.MathUtils.damp(doorOpenRef.current, targetDoor, 4.5, dt);

    if (leftDoorRef.current && rightDoorRef.current) {
      leftDoorRef.current.position.x = -0.92 - doorOpenRef.current * 1.55;
      rightDoorRef.current.position.x = 0.92 + doorOpenRef.current * 1.55;
    }

    // Smooth camera choreography
    let desiredPos: [number, number, number] = [0, 3.3, 14.5];
    let desiredLook: [number, number, number] = [0, 2.4, 2.0];

    if (phase === 'exterior') {
      desiredPos = [Math.sin(state.clock.elapsedTime * 0.25) * 0.8, 3.2, 14.2];
      desiredLook = [0, 2.4, 2.0];
    } else if (phase === 'entering') {
      if (doorOpenRef.current < 0.45) {
        desiredPos = [0, 2.4, 7.2];
        desiredLook = [0, 1.8, -6.0];
      } else {
        desiredPos = [0, 2.8, -1.8];
        desiredLook = [0, 1.3, -10.5];
      }
      if (doorOpenRef.current > 0.85 && camera.position.z < -1.1 && !transitionDoneRef.current) {
        transitionDoneRef.current = true;
        onPhaseReachHall();
      }
    } else if (phase === 'hall') {
      desiredPos = [0, 3.2, -1.2];
      desiredLook = [0, 1.2, -10.2];
    } else if (phase === 'station-focus' && selectedStation) {
      const [sx, sy, sz] = selectedStation.position;
      const [ox, oy, oz] = selectedStation.cameraOffset;
      desiredPos = [sx + ox, sy + oy, sz + oz];
      desiredLook = [sx, sy + 1.1, sz];
    } else if (phase === 'exiting') {
      desiredPos = [0, 3.3, 14.2];
      desiredLook = [0, 2.4, 2.0];
      if (camera.position.z > 12.2 && !transitionDoneRef.current) {
        transitionDoneRef.current = true;
        onPhaseReachExterior();
      }
    }

    const speed = phase === 'entering' || phase === 'exiting' ? 3.2 : 4.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos[0], speed, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos[1], speed, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos[2], speed, dt);

    camTargetRef.current.x = THREE.MathUtils.damp(camTargetRef.current.x, desiredLook[0], speed, dt);
    camTargetRef.current.y = THREE.MathUtils.damp(camTargetRef.current.y, desiredLook[1], speed, dt);
    camTargetRef.current.z = THREE.MathUtils.damp(camTargetRef.current.z, desiredLook[2], speed, dt);
    lookAtVec.current.copy(camTargetRef.current);

    if (phase !== 'hall') {
      camera.lookAt(lookAtVec.current);
    }
  });

  return (
    <>
      {phase === 'hall' && (
        <OrbitControls
          makeDefault
          target={[0, 1.2, -9.5]}
          enableDamping
          dampingFactor={0.08}
          minDistance={3}
          maxDistance={16}
          maxPolarAngle={Math.PI * 0.48}
        />
      )}

      {/* Ambient Floating Bio-Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#34d399" size={0.08} transparent opacity={0.6} />
      </points>

      {/* ==================== EXTERIOR CAMPUS & FACADE ==================== */}
      <group>
        {/* Exterior Ground & Glowing Approach Walkway */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 8]}>
          <planeGeometry args={[40, 24]} />
          <meshStandardMaterial color="#050914" roughness={0.8} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.02, 10.5]}>
          <boxGeometry args={[4.2, 0.06, 12]} />
          <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[-2.05, 0.06, 10.5]}>
          <boxGeometry args={[0.12, 0.05, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>
        <mesh position={[2.05, 0.06, 10.5]}>
          <boxGeometry args={[0.12, 0.05, 12]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>

        {/* Main Futuristic Facade Wall & Wings (around z = 4) */}
        {/* Left Facade Wing */}
        <mesh position={[-5.4, 2.8, 3.8]}>
          <boxGeometry args={[7.2, 5.6, 1.2]} />
          <meshStandardMaterial color="#0b1326" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Right Facade Wing */}
        <mesh position={[5.4, 2.8, 3.8]}>
          <boxGeometry args={[7.2, 5.6, 1.2]} />
          <meshStandardMaterial color="#0b1326" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Upper Arch Lintel */}
        <mesh position={[0, 4.9, 3.8]}>
          <boxGeometry args={[4.6, 2.1, 1.4]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Glowing Cyan Architectural Pillars */}
        {[-7.2, -2.2, 2.2, 7.2].map((px, i) => (
          <group key={i} position={[px, 2.8, 4.5]}>
            <mesh>
              <boxGeometry args={[0.38, 5.6, 0.4]} />
              <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.22]}>
              <boxGeometry args={[0.12, 5.2, 0.05]} />
              <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.1} />
            </mesh>
          </group>
        ))}

        {/* Holographic Glass Canopy & Roof Halo */}
        <mesh position={[0, 6.2, -4]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[11, 11, 0.35, 32, 1, true]} />
          <meshStandardMaterial
            color="#0e7490"
            transparent
            opacity={0.28}
            emissive="#0891b2"
            emissiveIntensity={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Glowing Exterior Sign Board */}
        <mesh position={[0, 5.05, 4.55]}>
          <boxGeometry args={[5.4, 1.05, 0.18]} />
          <meshStandardMaterial
            color="#020617"
            emissive="#0ea5e9"
            emissiveIntensity={0.28}
            metalness={0.8}
          />
        </mesh>
        {(phase === 'exterior' || phase === 'exiting') && (
          <Html position={[0, 5.05, 4.7]} center distanceFactor={11}>
            <div className="px-5 py-2 rounded-xl bg-[#040710]/95 border-2 border-cyan-400/80 shadow-[0_0_25px_rgba(34,211,238,0.45)] text-center pointer-events-none select-none">
              <div className="text-xl sm:text-2xl font-extrabold tracking-[0.22em] text-white whitespace-nowrap">
                BAVAN LAB
              </div>
              <div className="text-[10px] font-semibold tracking-widest text-emerald-300 uppercase whitespace-nowrap">
                3D Biological Research Wing · 10 Stations
              </div>
            </div>
          </Html>
        )}

        {/* Twin Animated Airlock Doors (Centered at x = ±0.92, z = 3.8) */}
        <mesh ref={leftDoorRef} position={[-0.92, 1.9, 3.85]}>
          <boxGeometry args={[1.8, 3.7, 0.24]} />
          <meshPhysicalMaterial
            color="#082f49"
            metalness={0.5}
            roughness={0.18}
            transparent
            opacity={0.88}
            emissive="#0ea5e9"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh ref={rightDoorRef} position={[0.92, 1.9, 3.85]}>
          <boxGeometry args={[1.8, 3.7, 0.24]} />
          <meshPhysicalMaterial
            color="#082f49"
            metalness={0.5}
            roughness={0.18}
            transparent
            opacity={0.88}
            emissive="#10b981"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {/* ==================== INTERIOR RESEARCH HALL ==================== */}
      <group>
        {/* Main Hall Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -8]}>
          <circleGeometry args={[14.5, 48]} />
          <meshStandardMaterial color="#070d1c" metalness={0.55} roughness={0.35} />
        </mesh>

        {/* Concentric Glowing Floor Rings */}
        {[3.2, 6.4, 9.6].map((radius, idx) => (
          <mesh
            key={radius}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.02, -8]}
          >
            <ringGeometry args={[radius - 0.06, radius + 0.06, 64]} />
            <meshStandardMaterial
              color={idx === 1 ? '#10b981' : '#22d3ee'}
              emissive={idx === 1 ? '#10b981' : '#22d3ee'}
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}

        {/* Overhead Ceiling Light Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5.9, -8]}>
          <torusGeometry args={[6.8, 0.12, 12, 64]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </mesh>

        {/* Central Holographic Bio-Core Column */}
        <group position={[0, 0, -8]}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.9, 1.15, 0.8, 24]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <icosahedronGeometry args={[0.68, 1]} />
            <meshStandardMaterial
              color="#10b981"
              emissive="#10b981"
              emissiveIntensity={0.85}
              wireframe
            />
          </mesh>
        </group>

        {/* All 10 Interactive Workstations */}
        {BAVAN_LAB_STATIONS.map((station) => {
          const isSelected = selectedStationId === station.id;
          const isDone = completedStations.includes(station.id);
          const ringColor = isDone ? '#10b981' : isSelected ? '#fde047' : station.color;

          return (
            <group
              key={station.id}
              position={station.position}
              onClick={(e) => {
                e.stopPropagation();
                onSelectStation(station.id);
              }}
            >
              {/* Workstation Pedestal */}
              <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.72, 0.88, 0.9, 20]} />
                <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.3} />
              </mesh>
              {/* Tabletop Glowing Disc */}
              <mesh position={[0, 0.94, 0]}>
                <cylinderGeometry args={[0.85, 0.85, 0.08, 24]} />
                <meshStandardMaterial
                  color={ringColor}
                  emissive={ringColor}
                  emissiveIntensity={isSelected ? 1.15 : 0.55}
                />
              </mesh>

              {/* Floating Miniature 3D Indicator */}
              <StationHologramMesh
                color={station.color}
                index={station.number}
                active={isSelected}
              />

              {/* Interactive Floating Nameplate */}
              {(phase === 'hall' || phase === 'station-focus') && (
                <Html position={[0, 2.25, 0]} center distanceFactor={11}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectStation(station.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap shadow-lg ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 border-white scale-110'
                        : isDone
                        ? 'bg-[#062e23]/95 text-emerald-200 border-emerald-400/70'
                        : 'bg-[#070b16]/95 text-slate-100 border-cyan-400/60 hover:border-white'
                    }`}
                  >
                    {String(station.number).padStart(2, '0')}. {station.title}
                    {isDone ? ' ✓' : ''}
                  </button>
                </Html>
              )}
            </group>
          );
        })}
      </group>
    </>
  );
};

interface BavanLabWorldProps {
  initialStationId?: BavanLabStationId | null;
  onExitWorld: () => void;
}

export const BavanLabWorld: React.FC<BavanLabWorldProps> = ({
  initialStationId = null,
  onExitWorld,
}) => {
  const { state, completeBavanLabStation, completeLabTask, setPerformanceMode } = useProgress();
  const { playSfx, speak, setAmbienceScene, stopSpeech } = useAudioSystem();

  const [phase, setPhase] = useState<WorldPhase>('exterior');
  const [selectedStationId, setSelectedStationId] = useState<BavanLabStationId | null>(
    initialStationId
  );
  const [activeWorkbenchStation, setActiveWorkbenchStation] =
    useState<BavanLabStationId | null>(null);
  const [checkAnswer, setCheckAnswer] = useState<number | null>(null);
  const [checkSubmitted, setCheckSubmitted] = useState(false);

  const [caps, setCaps] = useState<{ supported: boolean; isSoftwareGl: boolean }>({
    supported: true,
    isSoftwareGl: false,
  });
  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setCaps(detectWebGLCapabilities());
    if (typeof window !== 'undefined') {
      setIsMobileDevice(
        window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches
      );
    }
    return () => {
      setAmbienceScene('academy');
      stopSpeech();
    };
  }, [setAmbienceScene, stopSpeech]);

  const assistant = getAssistantById(state.selectedAssistant);
  const completedStations = state.completedBavanLabStations ?? [];
  const selectedStation =
    BAVAN_LAB_STATIONS.find((s) => s.id === selectedStationId) ?? null;
  const workbenchStation =
    BAVAN_LAB_STATIONS.find((s) => s.id === activeWorkbenchStation) ?? null;

  const use2DMode = state.performanceMode === '2d' || !caps.supported || contextLost;

  const handleOpenLab = () => {
    playSfx('door');
    setAmbienceScene('lab');
    if (use2DMode) {
      setPhase('hall');
      if (initialStationId) {
        handleApproachStation(initialStationId);
      } else {
        speak(
          `Welcome inside the BAVAN LAB, ${state.studentName || 'Explorer'}! Select any of the 10 interactive stations to begin.`,
          assistant.id
        );
      }
      return;
    }
    setPhase('entering');
  };

  const handleReachHall = () => {
    setPhase(initialStationId ? 'station-focus' : 'hall');
    if (initialStationId) {
      const target = BAVAN_LAB_STATIONS.find((s) => s.id === initialStationId);
      if (target) {
        speak(assistant.lines.labWelcome(target.title), assistant.id);
      }
    } else {
      speak(
        `Welcome inside the BAVAN LAB, ${state.studentName || 'Explorer'}! Choose any of our 10 experiment stations to explore.`,
        assistant.id
      );
    }
  };

  const handleApproachStation = (id: BavanLabStationId) => {
    playSfx('select');
    setSelectedStationId(id);
    setPhase('station-focus');
    const st = BAVAN_LAB_STATIONS.find((s) => s.id === id);
    if (st) {
      speak(assistant.lines.labWelcome(st.title), assistant.id);
    }
  };

  const handleLaunchWorkbench = (id: BavanLabStationId) => {
    playSfx('experiment');
    setCheckAnswer(null);
    setCheckSubmitted(false);
    setActiveWorkbenchStation(id);
  };

  const handleExitLab = () => {
    playSfx('door');
    setAmbienceScene('academy');
    setActiveWorkbenchStation(null);
    setSelectedStationId(null);
    if (use2DMode || phase === 'exterior') {
      onExitWorld();
      return;
    }
    setPhase('exiting');
  };

  const handleSubmitStationCheck = () => {
    if (!workbenchStation || checkAnswer === null) return;
    setCheckSubmitted(true);
    if (checkAnswer === workbenchStation.checkQuestion.correctIndex) {
      playSfx('achievement');
      completeBavanLabStation(workbenchStation.id);
      speak(
        `Experiment verified! ${assistant.lines.correctAnswer} You earned 50 XP!`,
        assistant.id
      );
    } else {
      playSfx('wrong');
      speak(assistant.lines.wrongAnswer, assistant.id);
    }
  };

  const renderWorkbenchExperiment = (stationId: BavanLabStationId) => {
    switch (stationId) {
      case 'microscope-lab':
        return <MicroscopeView />;
      case 'plant-cell-lab':
        return (
          <LabPlantTissue
            onTaskComplete={() => completeLabTask('plant-cell-lab')}
            onOpenSimpleCells={() => {
              setActiveWorkbenchStation('parenchyma-lab');
            }}
          />
        );
      case 'meristem-lab':
        return <LabMeristemGrowth onTaskComplete={() => completeLabTask('meristem-growth-lab')} />;
      case 'parenchyma-lab':
        return (
          <LabSimpleCells
            initialFocus="parenchyma"
            onTaskComplete={() => completeLabTask('simple-cells-lab')}
          />
        );
      case 'collenchyma-lab':
        return (
          <LabSimpleCells
            initialFocus="collenchyma"
            onTaskComplete={() => completeLabTask('simple-cells-lab')}
          />
        );
      case 'sclerenchyma-lab':
        return (
          <LabSimpleCells
            initialFocus="sclerenchyma"
            onTaskComplete={() => completeLabTask('simple-cells-lab')}
          />
        );
      case 'xylem-phloem-lab':
        return (
          <LabVascularTransport onTaskComplete={() => completeLabTask('vascular-transport-lab')} />
        );
      case 'blood-lab':
        return <LabBloodTissue onTaskComplete={() => completeLabTask('human-tissue-lab')} />;
      case 'muscle-lab':
        return <LabMuscleComparison onTaskComplete={() => completeLabTask('muscle-lab')} />;
      case 'neuron-lab':
        return <LabNeuron onTaskComplete={() => completeLabTask('neuron-lab')} />;
    }
  };

  const fallback2DView = (
    <div className="w-full h-full overflow-y-auto bg-gradient-to-b from-[#050811] via-[#081022] to-[#050811] p-4 sm:p-8 flex flex-col items-center justify-center">
      {phase === 'exterior' ? (
        <div className="max-w-2xl w-full rounded-3xl bg-[#0a1020] border border-cyan-400/40 p-8 text-center space-y-6">
          <div className="text-xs font-bold tracking-[0.25em] text-emerald-400 uppercase">
            2D Facility Mode · Android &amp; Low-Power Friendly
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-widest text-white">
            BAVAN LAB
          </h2>
          <p className="text-sm text-slate-300">
            Step inside the futuristic 10-station Grade 11 Biology research facility. Each station provides interactive specimen manipulation and +50 XP mastery checks.
          </p>
          <button
            type="button"
            onClick={handleOpenLab}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            <DoorOpen className="w-5 h-5" />
            OPEN LAB
          </button>
        </div>
      ) : (
        <div className="max-w-5xl w-full space-y-4 pt-12 pb-28">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-bold text-white">BAVAN LAB · Research Floor (10 Stations)</h2>
            <p className="text-xs text-slate-400">
              Select any station to get guidance from {assistant.name} and run the interactive experiment.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {BAVAN_LAB_STATIONS.map((st) => {
              const done = completedStations.includes(st.id);
              const active = selectedStationId === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleApproachStation(st.id)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-500/20 border-emerald-400 text-white'
                      : 'bg-[#0a1020] border-white/10 text-slate-200 hover:border-cyan-400/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-num">
                    <span style={{ color: st.color }}>
                      STATION {String(st.number).padStart(2, '0')}
                    </span>
                    {done && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="text-sm font-bold text-white mt-1.5">{st.title}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{st.objective}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 h-[100dvh] z-50 bg-[#050811] flex flex-col overflow-hidden">
      {/* Top Floating HUD */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3 bg-[#070b16]/95 border-b border-white/10">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onExitWorld();
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-white/15 text-slate-200 hover:text-white cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Academy</span>
          </button>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold tracking-wider text-white flex items-center gap-1.5 truncate">
              <FlaskConical className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">BAVAN LAB</span>
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              {completedStations.length}/10 Stations (+50 XP)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 3D / 2D Performance Toggle */}
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setPerformanceMode(use2DMode ? '3d' : '2d');
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:border-cyan-400/50 cursor-pointer whitespace-nowrap"
          >
            {use2DMode ? <Cpu className="w-3.5 h-3.5 text-emerald-400" /> : <Smartphone className="w-3.5 h-3.5 text-cyan-400" />}
            <span className="hidden sm:inline">{use2DMode ? 'Try 3D World' : '2D Lite Mode'}</span>
            <span className="sm:hidden">{use2DMode ? '3D' : '2D'}</span>
          </button>

          {phase !== 'exterior' && (
            <button
              type="button"
              onClick={handleExitLab}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold bg-rose-500/20 border border-rose-400/60 text-rose-200 hover:bg-rose-500/30 cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              EXIT LAB
            </button>
          )}
        </div>
      </div>

      {/* Main 3D / 2D Facility Stage */}
      <div
        className={`relative flex-1 overflow-hidden ${use2DMode ? '' : 'touch-none'}`}
        style={use2DMode ? undefined : { touchAction: 'none' }}
      >
        {use2DMode ? (
          fallback2DView
        ) : (
          <WorldErrorBoundary fallback={fallback2DView}>
            <Canvas
              dpr={caps.isSoftwareGl ? 1 : isMobileDevice ? [1, 1.25] : [1, 1.5]}
              camera={{
                position: [0, 3.3, 14.5],
                fov: isMobileDevice ? 60 : 48,
                near: 0.1,
                far: 120,
              }}
              gl={{
                antialias: !caps.isSoftwareGl,
                powerPreference: 'high-performance',
                alpha: false,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
              onCreated={({ gl }) => {
                const dom = gl.domElement;
                dom.addEventListener(
                  'webglcontextlost',
                  (e) => {
                    e.preventDefault();
                    setContextLost(true);
                  },
                  false
                );
                dom.addEventListener('webglcontextrestored', () => setContextLost(false), false);
              }}
            >
              <color attach="background" args={['#040710']} />
              <fog attach="fog" args={['#040710', 18, 42]} />
              <ambientLight intensity={0.45} />
              <hemisphereLight args={['#7dd3fc', '#090d1a', 0.7]} />
              <directionalLight position={[6, 12, 10]} intensity={1.35} color="#fffbeb" />
              <pointLight position={[0, 4.5, -8]} intensity={1.5} color="#10b981" />
              <pointLight position={[-6, 3.5, -10]} intensity={1.1} color="#22d3ee" />
              <pointLight position={[6, 3.5, -10]} intensity={1.1} color="#a855f7" />
              <Environment resolution={isMobileDevice ? 64 : 128}>
                <Lightformer form="rect" intensity={1.4} color="#e0f2fe" scale={[10, 4, 1]} position={[0, 7, 2]} target={[0, 0, -6]} />
                <Lightformer form="rect" intensity={1.0} color="#10b981" scale={[6, 3, 1]} position={[-8, 3, -8]} target={[0, 0, -8]} />
              </Environment>
              <BavanLab3DScene
                phase={phase}
                selectedStationId={selectedStationId}
                completedStations={completedStations}
                onPhaseReachHall={handleReachHall}
                onPhaseReachExterior={onExitWorld}
                onSelectStation={handleApproachStation}
              />
            </Canvas>
          </WorldErrorBoundary>
        )}

        {/* EXTERIOR "OPEN LAB" CTA OVERLAY */}
        {phase === 'exterior' && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 px-4 w-full max-w-md pointer-events-none">
            <button
              type="button"
              onClick={handleOpenLab}
              className="pointer-events-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-extrabold tracking-wider bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all shadow-[0_0_32px_rgba(16,185,129,0.55)] cursor-pointer whitespace-nowrap"
            >
              <DoorOpen className="w-5 h-5" />
              OPEN LAB
            </button>
            <div className="px-3.5 py-1.5 rounded-lg bg-[#070b16]/95 border border-white/15 text-xs text-slate-300 text-center">
              Doors slide open and fly the camera directly inside the 10-station research hall
            </div>
          </div>
        )}

        {/* ENTERING / EXITING TRANSITION BANNER */}
        {(phase === 'entering' || phase === 'exiting') && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 px-5 py-2.5 rounded-xl bg-[#070b16]/95 border border-cyan-400/50 text-xs font-semibold text-cyan-200 pointer-events-none">
            {phase === 'entering'
              ? 'Opening airlock doors · Entering BAVAN LAB Research Hall...'
              : 'Closing airlock doors · Returning to exterior campus...'}
          </div>
        )}

        {/* SELECTED STATION ASSISTANT GUIDANCE DRAWER (Bottom sheet on mobile, top-left panel on desktop) */}
        {phase === 'station-focus' && selectedStation && !activeWorkbenchStation && (
          <motion.div
            initial={state.reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-[4.75rem] left-2.5 right-2.5 max-h-[52dvh] md:bottom-auto md:top-4 md:left-4 md:right-auto md:w-[430px] md:max-h-[calc(100%-7.5rem)] z-20 rounded-2xl bg-[#070b16]/95 border border-cyan-400/45 p-3.5 sm:p-4 space-y-3 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: selectedStation.color }}>
                  Station {String(selectedStation.number).padStart(2, '0')} · {selectedStation.category}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{selectedStation.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setSelectedStationId(null);
                  setPhase('hall');
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Overview
              </button>
            </div>

            <AssistantCompanion
              compact
              message={assistant.lines.labWelcome(selectedStation.title)}
              speechLabel="Hear Guide"
              onSpeakClick={() =>
                speak(
                  `${assistant.lines.labWelcome(selectedStation.title)} ${selectedStation.objective}`,
                  assistant.id
                )
              }
            />

            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 space-y-1.5">
              <div className="text-xs font-semibold text-emerald-300">Experiment Objective</div>
              <p className="text-xs text-slate-200 leading-relaxed">{selectedStation.objective}</p>
              <ul className="space-y-1 text-[11px] text-slate-300 pt-1">
                {selectedStation.procedure.map((step, i) => (
                  <li key={i}>
                    {i + 1}. {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleLaunchWorkbench(selectedStation.id)}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Launch Interactive Experiment
              </button>
              <button
                type="button"
                onClick={() =>
                  speak(
                    `${selectedStation.objective} ${selectedStation.procedure.join(' ')}`,
                    assistant.id
                  )
                }
                aria-label="Speak station procedure"
                className="min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-slate-900 border border-white/15 text-cyan-300 hover:text-white cursor-pointer inline-flex items-center justify-center"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* BOTTOM STATION QUICK-SELECT DOCK (Inside Hall) */}
        {(phase === 'hall' || phase === 'station-focus') && !activeWorkbenchStation && (
          <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 z-20 pb-safe">
            <div className="max-w-6xl mx-auto rounded-2xl bg-[#070b16]/95 border border-white/15 p-2 flex items-center gap-1.5 overflow-x-auto">
              {BAVAN_LAB_STATIONS.map((st) => {
                const active = selectedStationId === st.id;
                const done = completedStations.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleApproachStation(st.id)}
                    className={`shrink-0 min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                      active
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : done
                        ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/50'
                        : 'bg-slate-900 text-slate-200 border-white/10 hover:border-cyan-400/50'
                    }`}
                  >
                    <span className="font-mono-num opacity-75">{st.number}.</span>
                    <span>{st.shortLabel}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* FULL INTERACTIVE EXPERIMENT WORKBENCH OVERLAY */}
      <AnimatePresence>
        {workbenchStation && (
          <motion.div
            initial={state.reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={state.reducedMotion ? {} : { opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050811]/98 overflow-y-auto p-4 sm:p-6"
          >
            <div className="max-w-7xl mx-auto space-y-5">
              {/* Workbench Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    BAVAN LAB · Station {String(workbenchStation.number).padStart(2, '0')} Experiment
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {workbenchStation.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setActiveWorkbenchStation(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-white/15 text-slate-200 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Return to 3D Lab Hall
                </button>
              </div>

              {/* Assistant Companion */}
              <AssistantCompanion
                compact
                message={`You are inside ${workbenchStation.title}. Manipulate the live specimen below, then answer the Understanding Check to earn +50 XP!`}
                speechLabel="Hear Instructions"
                onSpeakClick={() =>
                  speak(
                    `${assistant.lines.labWelcome(workbenchStation.title)} ${workbenchStation.objective}`,
                    assistant.id
                  )
                }
              />

              {/* Live Manipulable 3D / Microscope Lab */}
              <div className="rounded-2xl border border-white/10 bg-[#070b16] p-3 sm:p-4">
                {renderWorkbenchExperiment(workbenchStation.id)}
              </div>

              {/* Post-Experiment Understanding Check (+50 XP) */}
              <div className="rounded-2xl bg-[#0a1020] border border-emerald-400/35 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Station Understanding Check (+50 XP)
                  </div>
                  {completedStations.includes(workbenchStation.id) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      Station Verified
                    </span>
                  )}
                </div>

                <div className="text-sm font-medium text-slate-100">
                  {workbenchStation.checkQuestion.prompt}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {workbenchStation.checkQuestion.options.map((opt, idx) => {
                    const selected = checkAnswer === idx;
                    let cls =
                      'bg-slate-950/80 border-white/10 text-slate-300 hover:border-cyan-400/50';
                    if (checkSubmitted) {
                      if (idx === workbenchStation.checkQuestion.correctIndex) {
                        cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                      } else if (selected) {
                        cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                      }
                    } else if (selected) {
                      cls = 'bg-cyan-500/20 border-cyan-400 text-white';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          playSfx('click');
                          setCheckAnswer(idx);
                          setCheckSubmitted(false);
                        }}
                        className={`text-left p-3 rounded-xl text-xs border transition-colors cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {checkSubmitted && (
                  <div
                    className={`text-xs ${
                      checkAnswer === workbenchStation.checkQuestion.correctIndex
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {workbenchStation.checkQuestion.explanation}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={checkAnswer === null}
                    onClick={handleSubmitStationCheck}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-40 cursor-pointer"
                  >
                    Verify &amp; Claim +50 XP
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click');
                      setActiveWorkbenchStation(null);
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-900 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
                  >
                    Back to Lab Hall
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
