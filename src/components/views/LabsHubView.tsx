import React, { useState } from 'react';
import { CheckCircle2, Cpu, Smartphone } from 'lucide-react';
import { useProgress } from '../../store/useProgressStore';
import { LabId } from '../../types/curriculum';
import { LabPlantTissue } from '../three/LabPlantTissue';
import { LabSimpleCells } from '../three/LabSimpleCells';
import { LabMeristemGrowth } from '../three/LabMeristemGrowth';
import { LabVascularTransport } from '../three/LabVascularTransport';
import { LabHumanTissues } from '../three/LabHumanTissues';
import { LabMuscleComparison } from '../three/LabMuscleComparison';
import { LabNeuron } from '../three/LabNeuron';

interface LabMetadata {
  id: LabId;
  code: string;
  title: string;
  subtitle: string;
  domain: 'Plant' | 'Animal';
}

const LABS: LabMetadata[] = [
  {
    id: 'plant-cell-lab',
    code: 'Lab 01',
    title: 'Plant Stem Cross-Section',
    subtitle: 'Clickable Epidermis, Collenchyma, Cortex/Pith, Sclerenchyma, Phloem, Cambium & Xylem',
    domain: 'Plant',
  },
  {
    id: 'simple-cells-lab',
    code: 'Lab 02',
    title: 'Parenchyma, Collenchyma & Sclerenchyma',
    subtitle: '3D cutaway cell structures, vacuoles, corner thickenings, fibres & sclereids',
    domain: 'Plant',
  },
  {
    id: 'vascular-transport-lab',
    code: 'Lab 03',
    title: 'Xylem & Phloem Transport',
    subtitle: 'Animated upward water flow & bidirectional translocation through sieve pores',
    domain: 'Plant',
  },
  {
    id: 'muscle-lab',
    code: 'Lab 04',
    title: 'Muscle Tissue Comparison',
    subtitle: 'Smooth, Skeletal & Cardiac contraction, striations, nuclei & intercalated discs',
    domain: 'Animal',
  },
  {
    id: 'neuron-lab',
    code: 'Lab 05',
    title: 'Neuron & Nerve Impulse',
    subtitle: 'Detailed 3D neuron anatomy, soma organelles, myelin & animated impulse conduction',
    domain: 'Animal',
  },
  {
    id: 'meristem-growth-lab',
    code: 'Lab 06',
    title: 'Meristematic Growth Lab',
    subtitle: 'Interactive Apical, Intercalary & Lateral (Cambium) growth simulation',
    domain: 'Plant',
  },
  {
    id: 'human-tissue-lab',
    code: 'Lab 07',
    title: 'Human Body Tissues',
    subtitle: 'Epithelial, Connective, Muscle & Nervous body regions explorer',
    domain: 'Animal',
  },
];

export const LabsHubView: React.FC<{ initialLabId?: LabId }> = ({ initialLabId }) => {
  const { state, completeLabTask, setPerformanceMode } = useProgress();
  const [activeLab, setActiveLab] = useState<LabId>(initialLabId ?? 'plant-cell-lab');

  const completedCount = state.completedLabs.length;

  const renderLabStage = () => {
    switch (activeLab) {
      case 'plant-cell-lab':
        return (
          <LabPlantTissue
            onTaskComplete={() => completeLabTask('plant-cell-lab')}
            onOpenSimpleCells={() => setActiveLab('simple-cells-lab')}
          />
        );
      case 'simple-cells-lab':
        return <LabSimpleCells onTaskComplete={() => completeLabTask('simple-cells-lab')} />;
      case 'meristem-growth-lab':
        return <LabMeristemGrowth onTaskComplete={() => completeLabTask('meristem-growth-lab')} />;
      case 'vascular-transport-lab':
        return (
          <LabVascularTransport onTaskComplete={() => completeLabTask('vascular-transport-lab')} />
        );
      case 'human-tissue-lab':
        return <LabHumanTissues onTaskComplete={() => completeLabTask('human-tissue-lab')} />;
      case 'muscle-lab':
        return <LabMuscleComparison onTaskComplete={() => completeLabTask('muscle-lab')} />;
      case 'neuron-lab':
        return <LabNeuron onTaskComplete={() => completeLabTask('neuron-lab')} />;
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Interactive 3D Laboratories · Completed {completedCount}/7 Labs (+60 XP each)
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            3D Interactive Biology Laboratories
          </h2>
        </div>

        {/* Performance Mode Switch for Android / Low-Power Devices */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-white/10 self-start">
          <button
            type="button"
            onClick={() => setPerformanceMode('auto')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer whitespace-nowrap ${
              state.performanceMode !== '2d'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            3D Interactive
          </button>
          <button
            type="button"
            onClick={() => setPerformanceMode('2d')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium cursor-pointer whitespace-nowrap ${
              state.performanceMode === '2d'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            2D Lite Fallback
          </button>
        </div>
      </div>

      {/* 7 Lab Selector Cards (Responsive horizontal scroll on small mobile or clean grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {LABS.map((lab) => {
          const isDone = state.completedLabs.includes(lab.id);
          const isActive = activeLab === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-emerald-500/15 border-emerald-400/60 text-white'
                  : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-cyan-400 font-medium">
                  {lab.code} · {lab.domain}
                </span>
                {isDone ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                ) : (
                  <span className="text-slate-400">Open</span>
                )}
              </div>
              <div className="text-sm font-semibold text-white mt-1 leading-snug">{lab.title}</div>
              <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{lab.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Active 3D Lab Stage */}
      {renderLabStage()}
    </div>
  );
};
