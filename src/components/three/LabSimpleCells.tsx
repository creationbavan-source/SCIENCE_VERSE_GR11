import React, { useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  CameraHudControls,
  LabOrbitHandle,
  LabOrbitRig,
  LabViewport,
  ResponsiveLabFrame,
} from './WebGLGuard';

export type SimpleCellFeature =
  | 'parenchyma'
  | 'collenchyma'
  | 'sclerenchyma-fibre'
  | 'sclereid'
  | 'vacuole'
  | 'air-space'
  | 'corner-thickening'
  | 'lignin-pits';

type FocusView = 'compare' | 'parenchyma' | 'collenchyma' | 'sclerenchyma';

interface FeatureDetail {
  title: string;
  tissue: string;
  livingStatus: string;
  wallType: string;
  summary: string;
  examples: string[];
  color: string;
}

const FEATURE_INFO: Record<SimpleCellFeature, FeatureDetail> = {
  parenchyma: {
    title: 'Parenchyma Cell Cluster',
    tissue: 'Simple Permanent Tissue (Living)',
    livingStatus: 'Living · Thin primary cellulose cell wall',
    wallType: 'Thin, uniform cellulose wall',
    summary:
      'Spherical/isodiametric living cells with thin cellulose walls, large central vacuole, peripheral cytoplasm & nucleus, and intercellular spaces.',
    examples: ['Cortex & pith of stem', 'Cortex of root', 'Fleshy parts of fruits & seeds (endosperm)'],
    color: '#34d399',
  },
  vacuole: {
    title: 'Large Central Vacuole & Peripheral Nucleus',
    tissue: 'Parenchyma Living Protoplast',
    livingStatus: 'Living organelle system',
    wallType: 'Surrounded by tonoplast inside thin cytoplasm',
    summary:
      'Water enters the large central vacuole by osmosis, keeping herbaceous plants (e.g., Balsam) erect and pushing cytoplasm & nucleus to the periphery.',
    examples: ['Balsam herbaceous stem (turgor support)', 'Aloe, Bryophyllum & Cactus water storage'],
    color: '#38bdf8',
  },
  'air-space': {
    title: 'Intercellular Air Spaces',
    tissue: 'Characteristic of Parenchyma',
    livingStatus: 'Extracellular gaps between rounded cells',
    wallType: 'Triangular gaps where cell walls do not meet',
    summary:
      'Distinct intercellular spaces between loosely packed parenchyma cells facilitate gas exchange and photosynthesis in leaves.',
    examples: ['Leaf parenchyma (photosynthesis)', 'Stem cortex and pith', 'Root cortex'],
    color: '#6ee7b7',
  },
  collenchyma: {
    title: 'Collenchyma Elongated Cells',
    tissue: 'Simple Permanent Tissue (Living)',
    livingStatus: 'Living · Modified parenchyma cells',
    wallType: 'Cellulose thickening at cell corners',
    summary:
      'Elongated living cells polygonal in cross-section; intercellular spaces may be present or may not be present. Gives mechanical support before wood forms.',
    examples: ['Cylindrical tissue inner to epidermis of herbaceous stems', 'Veins of dicot leaves'],
    color: '#22d3ee',
  },
  'corner-thickening': {
    title: 'Corner Cellulose Thickenings',
    tissue: 'Distinctive Feature of Collenchyma',
    livingStatus: 'Cellulose thickening at corners',
    wallType: 'Thickened strictly at corners where cells meet',
    summary:
      'Corners are thickened with cellulose to give flexible support to dicot stems before wood formation, herbaceous plants, and dicot leaf veins.',
    examples: ['Herbaceous stems (e.g., Balsam)', 'Veins of dicot leaves'],
    color: '#67e8f9',
  },
  'sclerenchyma-fibre': {
    title: 'Sclerenchyma Fibre',
    tissue: 'Simple Permanent Tissue (Dead at Maturity)',
    livingStatus: 'Dead · Lignin deposited evenly on cell wall',
    wallType: 'Evenly thickened lignified cell wall with pits',
    summary:
      'Elongated, narrow dead cells with evenly thickened lignified cell walls, narrow lumen, and pits providing mechanical strength and support.',
    examples: ['Coconut fibres & Agave fibres', 'Xylem & Phloem fibres', 'Cotton wool'],
    color: '#f59e0b',
  },
  sclereid: {
    title: 'Sclereid (Stone Cell)',
    tissue: 'Simple Permanent Tissue (Dead at Maturity)',
    livingStatus: 'Dead · Heavily lignified cell',
    wallType: 'Thick uniform lignified wall with narrow lumen and pits',
    summary:
      'Thick-walled lignified dead cells with narrow lumen and pits, providing rigid mechanical protection and hard shells.',
    examples: ['Endocarp of coconut, Kaduru & mango', 'Pericarp of guava & pear; seed coat of coffee & dates'],
    color: '#fbbf24',
  },
  'lignin-pits': {
    title: 'Lignified Wall, Narrow Lumen & Pit Canals',
    tissue: 'Sclerenchyma Wall Specialization',
    livingStatus: 'Dead mechanical wall (Lignification)',
    wallType: 'Impermeable lignin deposited evenly over cellulose',
    summary:
      'Lignin makes walls rock-hard and waterproof so the protoplast dies at maturity, leaving a tiny central lumen and radiating pit canals in sclereids.',
    examples: ['Nut shells', 'Woody stem bundle caps'],
    color: '#fb923c',
  },
};

const SimpleCellsScene: React.FC<{
  focus: FocusView;
  selected: SimpleCellFeature;
  onSelect: (f: SimpleCellFeature) => void;
  showLabels: boolean;
}> = ({ focus, selected, onSelect, showLabels }) => {
  const showPar = focus === 'compare' || focus === 'parenchyma';
  const showCol = focus === 'compare' || focus === 'collenchyma';
  const showScl = focus === 'compare' || focus === 'sclerenchyma';

  const parPos: [number, number, number] = focus === 'compare' ? [-2.75, 0, 0] : [0, 0, 0];
  const colPos: [number, number, number] = focus === 'compare' ? [0, 0, 0] : [0, 0, 0];
  const sclPos: [number, number, number] = focus === 'compare' ? [2.8, 0, 0] : [0, 0, 0];

  // Spindle profile geometry for Sclerenchyma Fibre (half-cutaway via thetaLength)
  const fibreGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -1.25),
      new THREE.Vector2(0.14, -0.85),
      new THREE.Vector2(0.24, -0.35),
      new THREE.Vector2(0.26, 0),
      new THREE.Vector2(0.24, 0.35),
      new THREE.Vector2(0.14, 0.85),
      new THREE.Vector2(0.01, 1.25),
    ];
    return new THREE.LatheGeometry(pts, 24, 0, Math.PI * 1.45);
  }, []);

  const parOffsets: [number, number, number][] = [
    [-0.42, 0.35, -0.2],
    [0.42, 0.35, -0.2],
    [0, -0.45, 0.15],
  ];

  const colOffsets: [number, number, number][] = [
    [-0.36, 0, -0.18],
    [0.36, 0, -0.18],
    [0, 0, 0.44],
  ];

  return (
    <group position={[0, -0.05, 0]}>
      {/* 1. PARENCHYMA CLUSTER */}
      {showPar && (
        <group position={parPos} scale={focus === 'parenchyma' ? 1.35 : 1}>
          {parOffsets.map((pos, idx) => (
            <group
              key={idx}
              position={pos}
              onClick={(e) => {
                e.stopPropagation();
                onSelect('parenchyma');
              }}
            >
              {/* Thin Cellulose Wall */}
              <mesh>
                <sphereGeometry args={[0.46, 24, 24]} />
                <meshPhysicalMaterial
                  color={selected === 'parenchyma' ? '#34d399' : '#10b981'}
                  transparent
                  opacity={0.36}
                  roughness={0.2}
                  clearcoat={0.5}
                />
              </mesh>
              {/* Large Central Vacuole */}
              <mesh
                position={[0, 0, 0.04]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('vacuole');
                }}
              >
                <sphereGeometry args={[0.31, 20, 20]} />
                <meshPhysicalMaterial
                  color={selected === 'vacuole' ? '#7dd3fc' : '#38bdf8'}
                  transparent
                  opacity={0.75}
                  roughness={0.1}
                />
              </mesh>
              {/* Peripheral Nucleus */}
              <mesh
                position={[-0.27, 0.14, 0.22]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect('vacuole');
                }}
              >
                <sphereGeometry args={[0.085, 14, 14]} />
                <meshStandardMaterial color="#a855f7" roughness={0.35} />
              </mesh>
              {/* Chloroplasts */}
              {[0, 1, 2].map((ci) => (
                <mesh
                  key={ci}
                  position={[
                    Math.cos(ci * 2.1 + idx) * 0.34,
                    Math.sin(ci * 2.1) * 0.2,
                    0.2,
                  ]}
                >
                  <sphereGeometry args={[0.045, 10, 10]} />
                  <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.4} />
                </mesh>
              ))}
            </group>
          ))}

          {/* Clickable Intercellular Air Space marker in center of triangle */}
          <mesh
            position={[0, 0.06, -0.05]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('air-space');
            }}
          >
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial
              color="#6ee7b7"
              emissive="#10b981"
              emissiveIntensity={selected === 'air-space' ? 1.1 : 0.4}
              wireframe
            />
          </mesh>

          {showLabels && (
            <>
              <Html position={[0, 1.18, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('parenchyma')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-emerald-300 border border-emerald-500/40 whitespace-nowrap cursor-pointer"
                >
                  Parenchyma
                </button>
              </Html>
              <Html position={[0, -1.12, 0.2]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('air-space')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-sky-300 border border-sky-500/40 whitespace-nowrap cursor-pointer"
                >
                  Air Space · Vacuole
                </button>
              </Html>
            </>
          )}
        </group>
      )}

      {/* 2. COLLENCHYMA HEXAGONAL ELONGATED CELLS */}
      {showCol && (
        <group position={colPos} scale={focus === 'collenchyma' ? 1.25 : 1}>
          {colOffsets.map((pos, idx) => (
            <group
              key={idx}
              position={pos}
              onClick={(e) => {
                e.stopPropagation();
                onSelect('collenchyma');
              }}
            >
              {/* Hexagonal prism body */}
              <mesh>
                <cylinderGeometry args={[0.42, 0.42, 1.75, 6]} />
                <meshPhysicalMaterial
                  color={selected === 'collenchyma' ? '#22d3ee' : '#0891b2'}
                  transparent
                  opacity={0.42}
                  roughness={0.25}
                />
              </mesh>
              {/* 6 Unevenly Thickened Cellulose Corners */}
              {[0, 1, 2, 3, 4, 5].map((cIdx) => {
                const a = (cIdx / 6) * Math.PI * 2 + Math.PI / 6;
                return (
                  <mesh
                    key={cIdx}
                    position={[Math.cos(a) * 0.37, 0, Math.sin(a) * 0.37]}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect('corner-thickening');
                    }}
                  >
                    <cylinderGeometry args={[0.085, 0.085, 1.78, 10]} />
                    <meshStandardMaterial
                      color={selected === 'corner-thickening' ? '#a5f3fc' : '#22d3ee'}
                      emissive="#06b6d4"
                      emissiveIntensity={selected === 'corner-thickening' ? 0.65 : 0.2}
                      roughness={0.25}
                    />
                  </mesh>
                );
              })}
              {/* Inner Vacuole & Living Nucleus */}
              <mesh>
                <cylinderGeometry args={[0.2, 0.2, 1.45, 14]} />
                <meshStandardMaterial color="#38bdf8" transparent opacity={0.48} />
              </mesh>
              <mesh position={[0.06, 0.18 * (idx - 1), 0.14]}>
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshStandardMaterial color="#c084fc" roughness={0.35} />
              </mesh>
            </group>
          ))}

          {showLabels && (
            <>
              <Html position={[0, 1.22, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('collenchyma')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-cyan-300 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
                >
                  Collenchyma
                </button>
              </Html>
              <Html position={[0, -1.14, 0.3]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('corner-thickening')}
                  className="px-2 py-0.5 text-[11px] rounded bg-slate-950/90 text-cyan-200 border border-cyan-500/40 whitespace-nowrap cursor-pointer"
                >
                  Thickened Cellulose Corners
                </button>
              </Html>
            </>
          )}
        </group>
      )}

      {/* 3. SCLERENCHYMA: FIBRE + SCLEREID (STONE CELL) */}
      {showScl && (
        <group position={sclPos} scale={focus === 'sclerenchyma' ? 1.25 : 1}>
          {/* Sclerenchyma Fibre (Spindle with thick lignified cutaway wall + narrow lumen) */}
          <group
            position={[-0.48, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('sclerenchyma-fibre');
            }}
          >
            <mesh geometry={fibreGeom} rotation={[0, -0.45, 0]}>
              <meshStandardMaterial
                color={selected === 'sclerenchyma-fibre' ? '#fbbf24' : '#d97706'}
                roughness={0.5}
                metalness={0.12}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Very Narrow Central Lumen */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect('lignin-pits');
              }}
            >
              <cylinderGeometry args={[0.042, 0.042, 2.2, 12]} />
              <meshStandardMaterial color="#020617" roughness={0.95} />
            </mesh>
          </group>

          {/* Sclereid / Stone Cell (Thick uniform lignified wall + radiating pit canals) */}
          <group
            position={[0.56, -0.1, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect('sclereid');
            }}
          >
            {/* Outer thick lignified sphere cutaway */}
            <mesh>
              <sphereGeometry args={[0.52, 24, 24, 0, Math.PI * 1.4]} />
              <meshStandardMaterial
                color={selected === 'sclereid' ? '#f59e0b' : '#b45309'}
                roughness={0.55}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Narrow central lumen */}
            <mesh>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial color="#020617" roughness={0.9} />
            </mesh>
            {/* Radiating Pit Canals */}
            {[0, 1, 2, 3, 4, 5].map((pi) => {
              const pa = (pi / 6) * Math.PI * 2;
              return (
                <mesh
                  key={pi}
                  position={[Math.cos(pa) * 0.3, Math.sin(pa) * 0.3, 0.05]}
                  rotation={[0, 0, pa + Math.PI / 2]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect('lignin-pits');
                  }}
                >
                  <cylinderGeometry args={[0.022, 0.022, 0.42, 8]} />
                  <meshStandardMaterial color="#fde68a" emissive="#d97706" emissiveIntensity={0.3} />
                </mesh>
              );
            })}
          </group>

          {showLabels && (
            <>
              <Html position={[-0.48, 1.38, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('sclerenchyma-fibre')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-amber-300 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                >
                  Sclerenchyma Fibre
                </button>
              </Html>
              <Html position={[0.62, -0.82, 0]} center distanceFactor={8}>
                <button
                  type="button"
                  onClick={() => onSelect('sclereid')}
                  className="px-2 py-0.5 text-[11px] font-medium rounded bg-slate-950/90 text-amber-200 border border-amber-500/40 whitespace-nowrap cursor-pointer"
                >
                  Sclereid (Pit Canals)
                </button>
              </Html>
            </>
          )}
        </group>
      )}
    </group>
  );
};

export const LabSimpleCells: React.FC<{
  onTaskComplete: () => void;
  initialFocus?: FocusView;
}> = ({ onTaskComplete, initialFocus = 'compare' }) => {
  const [focus, setFocus] = useState<FocusView>(initialFocus);
  const [selected, setSelected] = useState<SimpleCellFeature>(
    initialFocus === 'collenchyma'
      ? 'collenchyma'
      : initialFocus === 'sclerenchyma'
      ? 'sclerenchyma-fibre'
      : 'parenchyma'
  );
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [visited, setVisited] = useState<Set<SimpleCellFeature>>(new Set(['parenchyma']));
  const orbitRef = useRef<LabOrbitHandle>(null);

  const handleSelect = (feature: SimpleCellFeature) => {
    setSelected(feature);
    const next = new Set(visited);
    next.add(feature);
    setVisited(next);
    if (next.size >= 4) onTaskComplete();
  };

  const handleFocusChange = (view: FocusView) => {
    setFocus(view);
    if (view === 'parenchyma') handleSelect('parenchyma');
    if (view === 'collenchyma') handleSelect('collenchyma');
    if (view === 'sclerenchyma') handleSelect('sclerenchyma-fibre');
  };

  const info = FEATURE_INFO[selected];

  const inspectorNode = (
    <div>
      <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-1">
        <span>{info.tissue}</span>
        <span className="font-mono-num text-emerald-400">Features {visited.size}/8</span>
      </div>
      <h3 className="text-base font-semibold" style={{ color: info.color }}>
        {info.title}
      </h3>
      <div className="text-[11px] text-amber-300 mt-0.5">{info.livingStatus}</div>
      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{info.summary}</p>
      <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-slate-300 space-y-1">
        <div>
          <span className="text-slate-400">Cell Wall:</span> {info.wallType}
        </div>
        <div>
          <span className="text-slate-400">Examples:</span> {info.examples.join(' · ')}
        </div>
      </div>
    </div>
  );

  const dockNode = (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-lg">
          {(
            [
              { id: 'compare', label: 'Compare All 3' },
              { id: 'parenchyma', label: 'Parenchyma' },
              { id: 'collenchyma', label: 'Collenchyma' },
              { id: 'sclerenchyma', label: 'Sclerenchyma' },
            ] as { id: FocusView; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFocusChange(tab.id)}
              className={`min-h-[34px] px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                focus === tab.id ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'parenchyma', label: 'Parenchyma' },
              { id: 'vacuole', label: 'Vacuole' },
              { id: 'air-space', label: 'Air Spaces' },
              { id: 'corner-thickening', label: 'Corner Thickenings' },
              { id: 'sclerenchyma-fibre', label: 'Fibre' },
              { id: 'sclereid', label: 'Sclereid' },
              { id: 'lignin-pits', label: 'Lignin & Pits' },
            ] as { id: SimpleCellFeature; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => handleSelect(btn.id)}
              className={`min-h-[32px] px-2 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                selected === btn.id
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                  : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const fallback2DNode = (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <svg viewBox="0 0 420 200" className="w-full max-w-md h-48">
        <g onClick={() => handleSelect('parenchyma')} className="cursor-pointer">
          <circle cx="65" cy="90" r="32" fill="#064e3b" stroke="#34d399" strokeWidth="2.5" />
          <circle cx="67" cy="90" r="19" fill="#0284c7" opacity="0.65" />
          <circle cx="48" cy="76" r="5" fill="#a855f7" />
          <text x="65" y="148" textAnchor="middle" fill="#6ee7b7" fontSize="11">
            Parenchyma
          </text>
        </g>
        <g onClick={() => handleSelect('collenchyma')} className="cursor-pointer">
          <polygon
            points="210,55 242,74 242,110 210,129 178,110 178,74"
            fill="#083344"
            stroke="#22d3ee"
            strokeWidth="6"
          />
          <circle cx="210" cy="92" r="16" fill="#0284c7" opacity="0.5" />
          <text x="210" y="148" textAnchor="middle" fill="#67e8f9" fontSize="11">
            Collenchyma
          </text>
        </g>
        <g onClick={() => handleSelect('sclereid')} className="cursor-pointer">
          <circle cx="350" cy="92" r="34" fill="#92400e" stroke="#f59e0b" strokeWidth="10" />
          <circle cx="350" cy="92" r="8" fill="#020617" />
          <text x="350" y="148" textAnchor="middle" fill="#fcd34d" fontSize="11">
            Sclerenchyma
          </text>
        </g>
      </svg>
      <p className="text-xs text-slate-400">Tap any cell type to compare walls, vacuoles & lumens</p>
    </div>
  );

  return (
    <ResponsiveLabFrame
      inspectorTitle="Simple Permanent Cell Models (Figures 1.7–1.9)"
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
          cameraPosition={focus === 'compare' ? [0, 1.35, 7.2] : [0, 0.9, 4.4]}
          fov={44}
          fallback2D={fallback2DNode}
        >
          <SimpleCellsScene
            focus={focus}
            selected={selected}
            onSelect={handleSelect}
            showLabels={showLabels}
          />
          <LabOrbitRig
            ref={orbitRef}
            defaultPosition={focus === 'compare' ? [0, 1.35, 7.2] : [0, 0.9, 4.4]}
            minDistance={2.6}
            maxDistance={10.5}
            autoRotate={autoRotate}
            autoRotateSpeed={0.65}
          />
        </LabViewport>
      }
    />
  );
};
