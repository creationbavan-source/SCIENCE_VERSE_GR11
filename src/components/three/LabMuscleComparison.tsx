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

export type MuscleKind = 'smooth' | 'skeletal' | 'cardiac';
type MuscleFocus = 'compare' | 'smooth' | 'skeletal' | 'cardiac';

const MUSCLE_INFO: Record<
  MuscleKind,
  {
    name: string;
    color: string;
    shape: string;
    nuclei: string;
    striations: string;
    control: string;
    fatigue: string;
    special: string;
  }
> = {
  smooth: {
    name: 'Smooth Muscle Tissue',
    color: '#34d399',
    shape: 'Spindle-shaped, unbranched cells with tapering ends',
    nuclei: 'Single central oval nucleus per cell',
    striations: 'Absent (non-striated)',
    control: 'Involuntary control',
    fatigue: 'Does not fatigue easily',
    special: 'Found in digestive tract (peristalsis), blood vessels, urinary bladder, and uterus.',
  },
  skeletal: {
    name: 'Skeletal Muscle Tissue',
    color: '#fb7185',
    shape: 'Long, cylindrical, unbranched multinucleated fibres',
    nuclei: 'Many peripheral nuclei pressed near cell membrane',
    striations: 'Prominent alternating dark & light cross striations',
    control: 'Voluntary control',
    fatigue: 'Fatigues easily during sustained effort',
    special: 'Attached to bones by tendons; abundant mitochondria supply ATP for rapid, strong movement.',
  },
  cardiac: {
    name: 'Cardiac Muscle Tissue',
    color: '#fbbf24',
    shape: 'Short, cylindrical, Y-branched interconnected network',
    nuclei: 'Single central nucleus per cell',
    striations: 'Faint cross striations',
    control: 'Involuntary (myogenic rhythmic beating)',
    fatigue: 'Never fatigues throughout life',
    special: 'Found exclusively in the wall of the heart; dark intercalated discs synchronize contractions.',
  },
};

function createStriationTexture(contrastStrong: boolean, baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 64);

  const bands = 16;
  const bandW = 256 / bands;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle =
      i % 2 === 0
        ? contrastStrong
          ? 'rgba(255, 228, 230, 0.55)'
          : 'rgba(254, 243, 199, 0.28)'
        : 'rgba(15, 23, 42, 0.45)';
    ctx.fillRect(i * bandW, 0, bandW * 0.65, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const MuscleComparisonScene: React.FC<{
  focus: MuscleFocus;
  selected: MuscleKind;
  onSelect: (m: MuscleKind) => void;
  animating: boolean;
  simulateFatigue: boolean;
  showLabels: boolean;
}> = ({ focus, selected, onSelect, animating, simulateFatigue, showLabels }) => {
  const smoothRef = useRef<THREE.Group>(null);
  const skeletalRef = useRef<THREE.Group>(null);
  const cardiacRef = useRef<THREE.Group>(null);
  const disc1Ref = useRef<THREE.MeshStandardMaterial>(null);
  const disc2Ref = useRef<THREE.MeshStandardMaterial>(null);
  const tRef = useRef(0);
  const fatigueTimeRef = useRef(0);

  const skeletalStriationTex = useMemo(() => createStriationTexture(true, '#e11d48'), []);
  const cardiacStriationTex = useMemo(() => createStriationTexture(false, '#d97706'), []);

  // Tapered smooth muscle spindle LatheGeometry
  const spindleGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.008, -1.35),
      new THREE.Vector2(0.09, -0.85),
      new THREE.Vector2(0.19, -0.35),
      new THREE.Vector2(0.22, 0),
      new THREE.Vector2(0.19, 0.35),
      new THREE.Vector2(0.09, 0.85),
      new THREE.Vector2(0.008, 1.35),
    ];
    const g = new THREE.LatheGeometry(pts, 20);
    g.rotateZ(Math.PI / 2);
    return g;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!animating) return;
    tRef.current += dt;
    if (simulateFatigue) {
      fatigueTimeRef.current = Math.min(fatigueTimeRef.current + dt, 14);
    } else {
      fatigueTimeRef.current = 0;
    }
    const t = tRef.current;

    // 1. Smooth Muscle: slow sustained undulating wave
    if (smoothRef.current) {
      const s = 1 - Math.sin(t * 1.5) * 0.08;
      smoothRef.current.scale.set(s, 1 + (1 - s) * 0.5, 1 + (1 - s) * 0.4);
    }

    // 2. Skeletal Muscle: rapid strong contraction that weakens if fatigue is active
    if (skeletalRef.current) {
      const stamina = simulateFatigue ? Math.max(0.15, 1 - fatigueTimeRef.current / 12) : 1;
      const speed = 3.8 * (0.45 + 0.55 * stamina);
      const pulse = Math.max(0, Math.sin(t * speed)) * stamina;
      const s = 1 - pulse * 0.14;
      skeletalRef.current.scale.set(s, 1 + pulse * 0.13, 1 + pulse * 0.13);
    }

    // 3. Cardiac Muscle: lifelong rhythmic heartbeat + glowing intercalated disc synchronization
    if (cardiacRef.current) {
      const beat = Math.pow(Math.max(0, Math.sin(t * 4.2)), 4);
      const s = 1 - beat * 0.12;
      cardiacRef.current.scale.set(s, 1 + beat * 0.11, 1 + beat * 0.11);
      const glow = 0.35 + beat * 1.35;
      if (disc1Ref.current) disc1Ref.current.emissiveIntensity = glow;
      if (disc2Ref.current) disc2Ref.current.emissiveIntensity = glow;
    }
  });

  const showSmooth = focus === 'compare' || focus === 'smooth';
  const showSkeletal = focus === 'compare' || focus === 'skeletal';
  const showCardiac = focus === 'compare' || focus === 'cardiac';

  const smoothY = focus === 'compare' ? 1.5 : 0;
  const skeletalY = 0;
  const cardiacY = focus === 'compare' ? -1.5 : 0;

  return (
    <group position={[0, 0, 0]}>
      {/* 1. SMOOTH MUSCLE */}
      {showSmooth && (
        <group
          ref={smoothRef}
          position={[0, smoothY, 0]}
          scale={focus === 'smooth' ? 1.25 : 1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('smooth');
          }}
        >
          {[
            { y: 0.12, z: -0.22, x: -0.25 },
            { y: -0.1, z: 0.02, x: 0.25 },
            { y: 0.08, z: 0.26, x: -0.1 },
          ].map((pos, idx) => (
            <group key={idx} position={[pos.x, pos.y, pos.z]}>
              <mesh geometry={spindleGeom}>
                <meshStandardMaterial
                  color={selected === 'smooth' ? '#34d399' : '#059669'}
                  roughness={0.38}
                />
              </mesh>
              {/* Single Central Oval Nucleus */}
              <mesh position={[0, 0, 0.16]} scale={[1.6, 0.85, 0.85]}>
                <sphereGeometry args={[0.09, 14, 14]} />
                <meshStandardMaterial color="#a855f7" roughness={0.3} />
              </mesh>
            </group>
          ))}
          {showLabels && (
            <Html position={[-2.2, 0.15, 0]} center distanceFactor={8.5}>
              <button
                type="button"
                onClick={() => onSelect('smooth')}
                className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
              >
                Smooth Muscle (Spindle · Non-striated)
              </button>
            </Html>
          )}
        </group>
      )}

      {/* 2. SKELETAL MUSCLE */}
      {showSkeletal && (
        <group
          ref={skeletalRef}
          position={[0, skeletalY, 0]}
          scale={focus === 'skeletal' ? 1.25 : 1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('skeletal');
          }}
        >
          {[-0.2, 0.22].map((zOff, fibreIdx) => (
            <group key={fibreIdx} position={[0, 0, zOff]}>
              {/* Long cylindrical striated fibre */}
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.24, 0.24, 3.4, 24]} />
                <meshStandardMaterial
                  map={skeletalStriationTex}
                  color={selected === 'skeletal' ? '#fda4af' : '#fb7185'}
                  roughness={0.42}
                />
              </mesh>
              {/* Multiple Peripheral Flattened Nuclei */}
              {[-1.15, -0.25, 0.75].map((nx, nIdx) => (
                <mesh
                  key={nIdx}
                  position={[nx + fibreIdx * 0.25, 0.21, 0.08]}
                  scale={[1.5, 0.7, 0.7]}
                >
                  <sphereGeometry args={[0.075, 12, 12]} />
                  <meshStandardMaterial color="#38bdf8" roughness={0.3} />
                </mesh>
              ))}
              {/* Abundant Mitochondria */}
              {[-0.7, 0.35].map((mx, mIdx) => (
                <mesh key={mIdx} position={[mx, -0.19, 0.12]} rotation={[0, 0, Math.PI / 2]}>
                  <capsuleGeometry args={[0.035, 0.07, 6, 10]} />
                  <meshStandardMaterial color="#f59e0b" />
                </mesh>
              ))}
            </group>
          ))}
          {showLabels && (
            <Html position={[-2.2, 0.2, 0]} center distanceFactor={8.5}>
              <button
                type="button"
                onClick={() => onSelect('skeletal')}
                className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-rose-300 border border-rose-500/40 whitespace-nowrap cursor-pointer"
              >
                Skeletal (Striated · Peripheral Nuclei)
              </button>
            </Html>
          )}
        </group>
      )}

      {/* 3. CARDIAC MUSCLE */}
      {showCardiac && (
        <group
          ref={cardiacRef}
          position={[0, cardiacY, 0]}
          scale={focus === 'cardiac' ? 1.25 : 1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect('cardiac');
          }}
        >
          {/* Main horizontal cylindrical fibre */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.23, 0.23, 3.2, 22]} />
            <meshStandardMaterial
              map={cardiacStriationTex}
              color={selected === 'cardiac' ? '#fcd34d' : '#d97706'}
              roughness={0.38}
            />
          </mesh>
          {/* Y-Branched interconnected fibres */}
          <mesh position={[0.45, 0.28, 0]} rotation={[0, 0, 0.65]}>
            <cylinderGeometry args={[0.16, 0.18, 1.1, 18]} />
            <meshStandardMaterial
              map={cardiacStriationTex}
              color={selected === 'cardiac' ? '#fcd34d' : '#d97706'}
              roughness={0.38}
            />
          </mesh>
          <mesh position={[-0.65, -0.26, 0]} rotation={[0, 0, 0.68]}>
            <cylinderGeometry args={[0.15, 0.17, 1.0, 18]} />
            <meshStandardMaterial
              map={cardiacStriationTex}
              color={selected === 'cardiac' ? '#fcd34d' : '#d97706'}
              roughness={0.38}
            />
          </mesh>
          {/* Glowing Intercalated Discs */}
          <mesh position={[-0.75, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.235, 0.036, 10, 24]} />
            <meshStandardMaterial ref={disc1Ref} color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.235, 0.036, 10, 24]} />
            <meshStandardMaterial ref={disc2Ref} color="#22d3ee" emissive="#06b6d4" emissiveIntensity={0.7} />
          </mesh>
          {/* Single Central Nuclei */}
          <mesh position={[0, 0, 0.18]} scale={[1.3, 0.9, 0.9]}>
            <sphereGeometry args={[0.105, 14, 14]} />
            <meshStandardMaterial color="#c084fc" />
          </mesh>
          {showLabels && (
            <Html position={[-2.15, 0.1, 0]} center distanceFactor={8.5}>
              <button
                type="button"
                onClick={() => onSelect('cardiac')}
                className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
              >
                Cardiac (Branched · Intercalated Discs)
              </button>
            </Html>
          )}
        </group>
      )}
    </group>
  );
};

export const LabMuscleComparison: React.FC<{ onTaskComplete: () => void }> = ({ onTaskComplete }) => {
  const [focus, setFocus] = useState<MuscleFocus>('compare');
  const [selected, setSelected] = useState<MuscleKind>('cardiac');
  const [animating, setAnimating] = useState(true);
  const [simulateFatigue, setSimulateFatigue] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [visited, setVisited] = useState<Set<MuscleKind>>(new Set(['cardiac']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (m: MuscleKind) => {
    setSelected(m);
    const next = new Set(visited);
    next.add(m);
    setVisited(next);
    if (next.size >= 3) onTaskComplete();
  };

  const info = MUSCLE_INFO[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
        <span>Muscle Tissue Lab (Figures 1.18–1.20)</span>
        <span className="font-mono-num text-emerald-400">Compared {visited.size}/3</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: info.color }}>
        {info.name}
      </h3>
      <div className="mt-1.5 space-y-1 text-xs text-slate-300">
        <div>
          <span className="text-slate-400">Shape:</span> {info.shape}
        </div>
        <div>
          <span className="text-slate-400">Nuclei:</span> {info.nuclei}
        </div>
        <div>
          <span className="text-slate-400">Striations:</span> {info.striations}
        </div>
        <div>
          <span className="text-slate-400">Control:</span> {info.control}
        </div>
        <div>
          <span className="text-slate-400">Fatigue:</span> {info.fatigue}
        </div>
        <p className="text-slate-300 pt-1">{info.special}</p>
      </div>
    </div>
  );

  const dockNode = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1 bg-slate-900 p-1 rounded-lg">
          {(
            [
              { id: 'compare', label: 'Compare All 3' },
              { id: 'smooth', label: 'Smooth' },
              { id: 'skeletal', label: 'Skeletal' },
              { id: 'cardiac', label: 'Cardiac' },
            ] as { id: MuscleFocus; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFocus(tab.id);
                if (tab.id !== 'compare') handleSelect(tab.id);
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                focus === tab.id ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAnimating((v) => !v)}
            className="min-h-[34px] px-3 py-1 rounded text-xs font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 cursor-pointer whitespace-nowrap"
          >
            {animating ? 'Pause Contraction' : 'Animate Contraction'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSimulateFatigue((v) => !v);
              handleSelect('skeletal');
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium border cursor-pointer whitespace-nowrap ${
              simulateFatigue
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-slate-900 border-white/10 text-slate-300'
            }`}
          >
            {simulateFatigue ? 'Skeletal Fatigue: Active' : 'Test Skeletal Fatigue'}
          </button>
        </div>
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-5 gap-2.5">
      {(['smooth', 'skeletal', 'cardiac'] as MuscleKind[]).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => handleSelect(m)}
          className={`w-full max-w-md p-3 rounded-xl border text-left transition-colors cursor-pointer ${
            selected === m
              ? 'bg-emerald-500/15 border-emerald-400 text-white'
              : 'bg-slate-900 border-white/10 text-slate-300'
          }`}
        >
          <div className="text-sm font-semibold">{MUSCLE_INFO[m].name}</div>
          <div className="text-xs text-slate-400 mt-0.5">
            {MUSCLE_INFO[m].shape} · {MUSCLE_INFO[m].control}
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Smooth, Skeletal & Cardiac Muscles"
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
          cameraPosition={focus === 'compare' ? [0, 0.45, 6.2] : [0, 0.3, 4.1]}
          fov={44}
          fallback2D={fallback2DNode}
        >
          <MuscleComparisonScene
            focus={focus}
            selected={selected}
            onSelect={handleSelect}
            animating={animating}
            simulateFatigue={simulateFatigue}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={focus === 'compare' ? [0, 0.45, 6.2] : [0, 0.3, 4.1]}
            minDistance={2.6}
            maxDistance={10}
            autoRotate={autoRotate}
            autoRotateSpeed={0.6}
          />
        </LabViewport>
      }
    />
  );
};
