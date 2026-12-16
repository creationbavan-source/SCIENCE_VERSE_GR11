import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Focus, Microscope, RotateCcw, ZoomIn } from 'lucide-react';
import { useProgress } from '../../store/useProgressStore';
import { TEXTBOOK_DIAGRAMS } from '../../data/activitiesAndDiagrams';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';

interface MicroscopeSpecimen {
  id: string;
  title: string;
  source: string;
  diagramId: string;
  magnificationOptions: string[];
  clues: string[];
  quizPrompt: string;
  options: string[];
  correctIndex: number;
}

const SPECIMENS: MicroscopeSpecimen[] = [
  {
    id: 'spec-betel',
    title: 'Betel Leaf Lower Epidermis & Potato Tuber',
    source: 'Activity 1.1 · Figure 1.1',
    diagramId: 'fig-1-1',
    magnificationOptions: ['40×', '100×', '400×'],
    clues: [
      'Closely packed flattened epidermal cells with bean-shaped guard cells around stomata',
      'Large rounded thin-walled cells packed with starch grains in potato tuber',
    ],
    quizPrompt: 'Which structure regulates gas exchange in the betel leaf lower epidermis slide?',
    options: ['Sieve plate', 'Guard cells surrounding stoma', 'Intercalated disc', 'Sclereid lumen'],
    correctIndex: 1,
  },
  {
    id: 'spec-root',
    title: 'Longitudinal Section of Root Apex',
    source: 'Activity 1.2 · Figure 1.3',
    diagramId: 'fig-1-3',
    magnificationOptions: ['40×', '100×', '400×'],
    clues: [
      'Protective root cap at extreme tip',
      'Small cuboidal meristematic cells with prominent nuclei and no intercellular spaces',
    ],
    quizPrompt: 'Why do cells in the region of cell division lack large central vacuoles?',
    options: [
      'They are dead lignified cells',
      'They divide rapidly by mitosis and maintain dense cytoplasm',
      'They transport sucrose downward',
      'They store air for buoyancy',
    ],
    correctIndex: 1,
  },
  {
    id: 'spec-stem',
    title: 'Pumpkin / Balsam Stem Cross-Section',
    source: 'Activity 1.3 · Figure 1.5',
    diagramId: 'fig-1-5',
    magnificationOptions: ['40×', '100×', '400×'],
    clues: [
      'Vascular bundles arranged in a ring',
      'Outer collenchyma hypodermis, thin-walled parenchyma cortex, xylem vessels inside, phloem outside',
    ],
    quizPrompt: 'In a dicot stem cross-section, which lateral meristem separates xylem and phloem?',
    options: ['Root cap', 'Cambium', 'Basement membrane', 'Myelin sheath'],
    correctIndex: 1,
  },
  {
    id: 'spec-collenchyma',
    title: 'Collenchyma & Parenchyma Comparison Slide',
    source: 'Chapter 01 · Figures 1.7 & 1.8',
    diagramId: 'fig-1-8',
    magnificationOptions: ['40×', '100×', '400×'],
    clues: [
      'Living cells without intercellular spaces',
      'Uneven cellulose wall thickening concentrated specifically at cell corners',
    ],
    quizPrompt: 'Identify the plant tissue characterized by uneven cellulose thickening at the cell corners:',
    options: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Xylem vessel'],
    correctIndex: 1,
  },
  {
    id: 'spec-blood',
    title: 'Human Blood Smear',
    source: 'Chapter 01 · Figure 1.17',
    diagramId: 'fig-1-17',
    magnificationOptions: ['100×', '400×', '1000× (Oil)'],
    clues: [
      'Numerous biconcave red blood cells lacking nuclei',
      'Larger nucleated white blood cells (leucocytes) and tiny platelet fragments in fluid plasma',
    ],
    quizPrompt: 'Which blood cell type contains a distinct lobed or round nucleus for immune defence?',
    options: ['Erythrocyte', 'Platelet', 'Leucocyte (White blood cell)', 'Plasma protein'],
    correctIndex: 2,
  },
  {
    id: 'spec-cardiac',
    title: 'Cardiac Muscle Tissue Section',
    source: 'Chapter 01 · Figure 1.20',
    diagramId: 'fig-1-20',
    magnificationOptions: ['100×', '400×', '1000×'],
    clues: [
      'Short branched cylindrical fibres with faint cross striations',
      'Single central nucleus and dark transverse intercalated discs',
    ],
    quizPrompt: 'What diagnostic structure joins adjacent cells in this cardiac muscle slide?',
    options: ['Intercalated discs', 'Basement membrane', 'Nodes of Ranvier', 'Sieve plates'],
    correctIndex: 0,
  },
];

export const MicroscopeView: React.FC = () => {
  const { state, solveMicroscopeSpecimen } = useProgress();
  const [selectedId, setSelectedId] = useState(SPECIMENS[0].id);
  const [zoom, setZoom] = useState(1.2);
  const [focusBlur, setFocusBlur] = useState(0);
  const [brightness, setBrightness] = useState(105);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const specimen = SPECIMENS.find((s) => s.id === selectedId) ?? SPECIMENS[0];
  const diagram = TEXTBOOK_DIAGRAMS.find((d) => d.id === specimen.diagramId) ?? TEXTBOOK_DIAGRAMS[0];
  const isSolved = state.microscopeSolvedIds.includes(specimen.id);

  const handleSelectSpecimen = (id: string) => {
    setSelectedId(id);
    setSelectedAnswer(null);
    setQuizFeedback('idle');
    setZoom(1.15);
    setFocusBlur(0);
  };

  const handleCheckIdentification = () => {
    if (selectedAnswer === null) return;
    if (selectedAnswer === specimen.correctIndex) {
      setQuizFeedback('correct');
      solveMicroscopeSpecimen(specimen.id);
    } else {
      setQuizFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Optical Histology Bench · Solved {state.microscopeSolvedIds.length}/{SPECIMENS.length}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Virtual Optical Microscope
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <img
            src="/src/assets/images/microscope_optical_lens_1797398619110.jpg"
            alt="Optical microscope unit"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-lg object-cover border border-white/15"
          />
          <div>
            <div className="font-medium text-white">Compound Light Optics</div>
            <div className="text-slate-400">Adjust zoom, focus & specimen labels</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Specimen Slide Tray */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Prepared Slide Tray
          </div>
          {SPECIMENS.map((spec) => {
            const solved = state.microscopeSolvedIds.includes(spec.id);
            const active = spec.id === specimen.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => handleSelectSpecimen(spec.id)}
                className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-400/60 text-white'
                    : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyan-400">{spec.source}</span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Identified
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium mt-0.5">{spec.title}</div>
              </button>
            );
          })}
        </div>

        {/* Microscope Optical Viewport + Identification Quiz */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#0a1020] border border-white/10 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Microscope className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{specimen.title}</h3>
                  <p className="text-xs text-slate-400">{specimen.source}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 cursor-pointer"
                >
                  {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showLabels ? 'Hide Labels' : 'Toggle Labels'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1.15);
                    setFocusBlur(0);
                    setBrightness(105);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-slate-900 border border-white/15 text-slate-300 cursor-pointer"
                  aria-label="Reset optics"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            {/* Circular Optical Field of View */}
            <div className="relative rounded-xl bg-[#03050c] border border-white/10 p-3 overflow-hidden">
              <div
                className="transition-transform duration-150 ease-out origin-center"
                style={{
                  transform: `scale(${zoom})`,
                  filter: `blur(${focusBlur}px) brightness(${brightness}%)`,
                }}
              >
                <DiagramSVGRenderer diagram={diagram} showLabels={showLabels} />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between text-xs text-slate-400">
                <span className="font-mono-num">
                  Magnification: {Math.round(zoom * 100)}× · Focus Blur: {focusBlur.toFixed(1)}px
                </span>
                <span>Specimen illuminated via condenser</span>
              </div>
            </div>

            {/* Optical Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3 rounded-lg bg-slate-900/70 border border-white/10">
              <label className="text-xs text-slate-300 flex flex-col gap-1.5">
                <span className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5 text-cyan-400" /> Optical Zoom
                  </span>
                  <span className="font-mono-num text-cyan-300">{Math.round(zoom * 100)}×</span>
                </span>
                <input
                  type="range"
                  min={0.9}
                  max={1.8}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="accent-cyan-400 cursor-pointer"
                />
              </label>

              <label className="text-xs text-slate-300 flex flex-col gap-1.5">
                <span className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1">
                    <Focus className="w-3.5 h-3.5 text-emerald-400" /> Fine Focus
                  </span>
                  <span className="font-mono-num text-emerald-300">
                    {focusBlur === 0 ? 'Sharp' : `${focusBlur.toFixed(1)}px`}
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={0.5}
                  value={focusBlur}
                  onChange={(e) => setFocusBlur(Number(e.target.value))}
                  className="accent-emerald-400 cursor-pointer"
                />
              </label>

              <label className="text-xs text-slate-300 flex flex-col gap-1.5">
                <span className="flex items-center justify-between">
                  <span>Lamp Illumination</span>
                  <span className="font-mono-num text-amber-300">{brightness}%</span>
                </span>
                <input
                  type="range"
                  min={60}
                  max={140}
                  step={5}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="accent-amber-400 cursor-pointer"
                />
              </label>
            </div>

            {/* Observations & Identification Challenge */}
            <div className="pt-2 space-y-3">
              <div className="text-xs text-slate-300">
                <span className="font-semibold text-emerald-300">Microscopic Features: </span>
                {specimen.clues.join(' · ')}
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-cyan-300">
                    Specimen Identification Check (+35 XP)
                  </span>
                  {isSolved && (
                    <span className="text-xs text-emerald-400 font-medium">Completed</span>
                  )}
                </div>
                <p className="text-sm text-white font-medium">{specimen.quizPrompt}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {specimen.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedAnswer(idx);
                        setQuizFeedback('idle');
                      }}
                      className={`text-left p-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                        selectedAnswer === idx
                          ? 'bg-cyan-500/20 border-cyan-400 text-white'
                          : 'bg-slate-950/70 border-white/10 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCheckIdentification}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
                  >
                    Verify Identification
                  </button>
                  {quizFeedback === 'correct' && (
                    <span className="text-xs text-emerald-400 font-medium">
                      Correct! Specimen logged in your lab record.
                    </span>
                  )}
                  {quizFeedback === 'wrong' && (
                    <span className="text-xs text-rose-400 font-medium">
                      Incorrect — toggle labels and re-inspect the microscopic features.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
