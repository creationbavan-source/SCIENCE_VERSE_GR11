import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { TEXTBOOK_DIAGRAMS } from '../../data/activitiesAndDiagrams';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';

export const DiagramsView: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'plant' | 'animal'>('all');
  const [selectedId, setSelectedId] = useState<string>(TEXTBOOK_DIAGRAMS[0].id);
  const [showLabels, setShowLabels] = useState(true);
  const [revealExamAnswer, setRevealExamAnswer] = useState(false);

  const filtered = TEXTBOOK_DIAGRAMS.filter((d) =>
    filter === 'all' ? true : d.domain === filter
  );

  const activeDiagram =
    TEXTBOOK_DIAGRAMS.find((d) => d.id === selectedId) ?? TEXTBOOK_DIAGRAMS[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setRevealExamAnswer(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Textbook Visual Reference · Figures 1.1 – 1.22
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Textbook Diagram Library
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-white/10 self-start">
          {(['all', 'plant', 'animal'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab === 'all' ? 'All 22 Figures' : tab === 'plant' ? 'Plant (1.1–1.13)' : 'Animal (1.14–1.22)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Figure Index Selector */}
        <div className="lg:col-span-4 space-y-2 max-h-[560px] overflow-y-auto pr-1">
          {filtered.map((d) => {
            const isSelected = d.id === activeDiagram.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelect(d.id)}
                className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-400/60 text-white'
                    : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono-num text-emerald-400">{d.figureNumber}</span>
                  <span>{d.pageRef}</span>
                </div>
                <div className="text-sm font-medium mt-0.5 line-clamp-1">{d.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Diagram Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#0a1020] border border-white/10 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs text-slate-400">
                  {activeDiagram.figureNumber} · {activeDiagram.pageRef} ·{' '}
                  {activeDiagram.domain === 'plant' ? 'Plant Tissues' : 'Animal Tissues'}
                </div>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {activeDiagram.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showLabels ? 'Hide Labels' : 'Show Labels'}
              </button>
            </div>

            <DiagramSVGRenderer diagram={activeDiagram} showLabels={showLabels} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-cyan-300">Textbook Explanation</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeDiagram.explanation}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-emerald-300">
                  Key Identification Points
                </h4>
                <ul className="space-y-1">
                  {activeDiagram.identificationPoints.map((pt, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Diagram Exam Question */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Exam Practice ({activeDiagram.examQuestion.marks}{' '}
                  {activeDiagram.examQuestion.marks === 1 ? 'mark' : 'marks'})
                </span>
                <button
                  type="button"
                  onClick={() => setRevealExamAnswer((v) => !v)}
                  className="text-xs font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  {revealExamAnswer ? 'Hide Marking Answer' : 'Show Marking Answer'}
                </button>
              </div>
              <p className="text-sm text-slate-100">{activeDiagram.examQuestion.prompt}</p>
              {revealExamAnswer && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-100">
                  {activeDiagram.examQuestion.answer}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
