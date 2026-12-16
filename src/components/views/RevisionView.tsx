import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, Info, Languages, RotateCw } from 'lucide-react';
import { FLASHCARDS } from '../../data/examAndRevisionData';
import { TECHNICAL_TERMS_P19, TEXTBOOK_SUMMARY_P17 } from '../../data/activitiesAndDiagrams';
import { useProgress } from '../../store/useProgressStore';
import { LessonSectionId } from '../../types/curriculum';
import { MistakeAndWeakTopicPanel } from './MistakeAndWeakTopicPanel';

type RevisionTab =
  | 'flashcards'
  | 'definitions'
  | 'tables'
  | 'summary'
  | 'terms'
  | 'weak-mistakes';

export const RevisionView: React.FC<{
  onJumpToLesson?: (lessonId: LessonSectionId) => void;
}> = ({ onJumpToLesson }) => {
  const { state, rateFlashcard } = useProgress();
  const [tab, setTab] = useState<RevisionTab>('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const currentCard = FLASHCARDS[cardIndex] ?? FLASHCARDS[0];

  const handleRate = (rating: 'again' | 'good' | 'easy') => {
    rateFlashcard(currentCard.id, rating);
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % FLASHCARDS.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Spaced Revision · {Object.keys(state.flashcardConfidence).length}/{FLASHCARDS.length} Cards Rated ·{' '}
            {state.mistakes.length} Mistakes Logged
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Smart Revision, Summary &amp; Technical Terms
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-900 rounded-lg border border-white/10 self-start">
          {(
            [
              ['flashcards', 'Flashcards'],
              ['definitions', 'Definitions & Locations'],
              ['tables', 'Difference Tables'],
              ['summary', 'Summary (p. 17)'],
              ['terms', 'Technical Terms (p. 19)'],
              ['weak-mistakes', `Mistakes & Weak Topics (${state.mistakes.length})`],
            ] as [RevisionTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap ${
                tab === id ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. FLASHCARDS WITH SPACED CONFIDENCE */}
      {tab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Card <span className="font-mono-num text-white">{cardIndex + 1}</span> of{' '}
              <span className="font-mono-num text-white">{FLASHCARDS.length}</span> ·{' '}
              {currentCard.textbookCue}
            </span>
            <span className="capitalize text-cyan-400">{currentCard.category}</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((v) => !v)}
            className="w-full min-h-[260px] p-6 sm:p-8 rounded-2xl bg-[#0a1020] border border-white/15 hover:border-emerald-400/50 transition-colors text-left flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{flipped ? 'Textbook Answer' : 'Prompt — Click to Flip'}</span>
              <RotateCw className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="my-6 text-lg sm:text-xl font-semibold text-white whitespace-pre-line leading-relaxed">
              {flipped ? currentCard.back : currentCard.front}
            </div>

            <div className="text-xs text-slate-400">
              Current rating:{' '}
              <span className="text-emerald-300 capitalize">
                {state.flashcardConfidence[currentCard.id] ?? 'Unrated'}
              </span>
            </div>
          </button>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleRate('again')}
              className="py-2.5 rounded-xl text-xs font-semibold bg-rose-500/15 border border-rose-400/40 text-rose-200 hover:bg-rose-500/25 cursor-pointer"
            >
              Review Again
            </button>
            <button
              type="button"
              onClick={() => handleRate('good')}
              className="py-2.5 rounded-xl text-xs font-semibold bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
            >
              Good (+10 XP)
            </button>
            <button
              type="button"
              onClick={() => handleRate('easy')}
              className="py-2.5 rounded-xl text-xs font-semibold bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
            >
              Easy (+10 XP)
            </button>
          </div>
        </div>
      )}

      {/* 2. KEY DEFINITIONS, FUNCTIONS & LOCATIONS */}
      {tab === 'definitions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FLASHCARDS.map((card) => (
            <div
              key={card.id}
              className="p-4 rounded-xl bg-[#0a1020] border border-white/10 space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-cyan-400">
                <span className="capitalize">{card.category}</span>
                <span className="text-slate-400">{card.textbookCue}</span>
              </div>
              <div className="text-sm font-semibold text-white">{card.front}</div>
              <div className="text-xs text-slate-300 whitespace-pre-line leading-relaxed pt-1 border-t border-white/10">
                {card.back}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. DIFFERENCE TABLES */}
      {tab === 'tables' && (
        <div className="space-y-6">
          <div className="bg-[#0a1020] border border-white/10 rounded-xl p-5 space-y-3">
            <h3 className="text-lg font-bold text-emerald-300">
              01. Meristematic vs. Permanent Tissues
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-cyan-300">
                  <tr>
                    <th className="p-3">Feature</th>
                    <th className="p-3">Meristematic Tissue</th>
                    <th className="p-3">Permanent Tissue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-3 font-medium text-white">Cell division</td>
                    <td className="p-3 text-slate-300">Actively divides by mitosis</td>
                    <td className="p-3 text-slate-300">Generally lost ability to divide</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Vacuole</td>
                    <td className="p-3 text-slate-300">No large central vacuole</td>
                    <td className="p-3 text-slate-300">Large central vacuole (in living cells)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Intercellular spaces</td>
                    <td className="p-3 text-slate-300">Absent</td>
                    <td className="p-3 text-slate-300">
                      Present in parenchyma; may be present or not present in collenchyma; absent in sclerenchyma
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#0a1020] border border-white/10 rounded-xl p-5 space-y-3">
            <h3 className="text-lg font-bold text-cyan-300">
              02. Simple Permanent Tissues Summary (Pages 5–7)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-cyan-300">
                  <tr>
                    <th className="p-3">Feature</th>
                    <th className="p-3">Parenchyma</th>
                    <th className="p-3">Collenchyma</th>
                    <th className="p-3">Sclerenchyma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-3 font-medium text-white">Nature</td>
                    <td className="p-3 text-slate-300">Living</td>
                    <td className="p-3 text-slate-300">Living (modified parenchyma cells)</td>
                    <td className="p-3 text-slate-300">Dead at maturity</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Cell wall</td>
                    <td className="p-3 text-slate-300">Thin cellulose cell wall</td>
                    <td className="p-3 text-slate-300">Thickened at the corners</td>
                    <td className="p-3 text-slate-300">Evenly thickened lignified cell wall</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Intercellular spaces</td>
                    <td className="p-3 text-slate-300">Present</td>
                    <td className="p-3 text-slate-300">May be present or may not be present</td>
                    <td className="p-3 text-slate-300">Absent</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Textbook Locations &amp; Examples</td>
                    <td className="p-3 text-slate-300">
                      Potato tuber, carrot/sweet potato roots, papaw/banana fruits, Aloe/Bryophyllum leaves, Cactus cladode, seeds (endosperm)
                    </td>
                    <td className="p-3 text-slate-300">
                      Cylindrical tissue inner to epidermis of herbaceous stems; veins of dicot leaves
                    </td>
                    <td className="p-3 text-slate-300">
                      Fibres: xylem/phloem/coconut/agave fibres, cotton wool. Sclereids: coconut/Kaduru/mango endocarp, guava/pear pericarp, coffee/dates seed coat
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. CHAPTER 01 SUMMARY (PAGE 17) */}
      {tab === 'summary' && (
        <div className="space-y-6">
          <div className="bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-lg">
                <BookOpenCheck className="w-5 h-5" />
                Textbook Chapter Summary Flowchart
              </div>
              <span className="text-xs font-mono-num text-cyan-300">
                {TEXTBOOK_SUMMARY_P17.pageRef}
              </span>
            </div>

            {/* Plant Tissue Classification Flowchart */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-900/70 border border-white/10 space-y-4">
              <div className="text-center">
                <span className="inline-block px-5 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-bold text-sm">
                  {TEXTBOOK_SUMMARY_P17.flowchart.root}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Meristematic branch */}
                <div className="p-4 rounded-xl bg-[#070b16] border border-cyan-500/30 space-y-3">
                  <div className="text-sm font-bold text-cyan-300">
                    {TEXTBOOK_SUMMARY_P17.flowchart.branches[0].name}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TEXTBOOK_SUMMARY_P17.flowchart.branches[0].items?.map((it) => (
                      <div
                        key={it}
                        className="p-2.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-200 text-center"
                      >
                        {it}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Permanent branch */}
                <div className="p-4 rounded-xl bg-[#070b16] border border-violet-500/30 space-y-3">
                  <div className="text-sm font-bold text-violet-300">
                    {TEXTBOOK_SUMMARY_P17.flowchart.branches[1].name}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TEXTBOOK_SUMMARY_P17.flowchart.branches[1].subBranches?.map((sb) => (
                      <div
                        key={sb.name}
                        className="p-3 rounded-lg bg-slate-900/90 border border-white/10 space-y-2"
                      >
                        <div className="text-xs font-semibold text-amber-300">{sb.name}</div>
                        <ul className="space-y-1 text-xs text-slate-200">
                          {sb.items.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{TEXTBOOK_SUMMARY_P17.flowchart.printNote}</span>
              </div>
            </div>

            {/* Verbatim Summary Points */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-cyan-300">
                Textbook Summary Points (Page 17)
              </h3>
              <div className="space-y-2">
                {TEXTBOOK_SUMMARY_P17.bullets.map((bullet, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/70 border border-white/10 text-xs sm:text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. TRILINGUAL TECHNICAL TERMS (PAGE 19) */}
      {tab === 'terms' && (
        <div className="bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-lg">
              <Languages className="w-5 h-5" />
              Technical Terms (English · Sinhala · Tamil)
            </div>
            <span className="text-xs font-mono-num text-emerald-400">
              Page 19 · All {TECHNICAL_TERMS_P19.length} Terms
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-cyan-300">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">English</th>
                  <th className="p-3">Sinhala (සිංහල)</th>
                  <th className="p-3">Tamil (தமிழ்)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-[#070b16]">
                {TECHNICAL_TERMS_P19.map((row, idx) => (
                  <tr key={row.english} className="hover:bg-slate-900/50">
                    <td className="p-3 font-mono-num text-slate-400">{idx + 1}</td>
                    <td className="p-3 font-semibold text-white">{row.english}</td>
                    <td className="p-3 text-emerald-200">{row.sinhala}</td>
                    <td className="p-3 text-cyan-200">
                      <div>{row.tamil}</div>
                      {row.errataNote && (
                        <div className="text-[11px] text-amber-300 mt-1">{row.errataNote}</div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. WEAK-TOPIC REVISION & MISTAKE NOTEBOOK */}
      {tab === 'weak-mistakes' && (
        <MistakeAndWeakTopicPanel onJumpToLesson={onJumpToLesson} />
      )}
    </div>
  );
};
