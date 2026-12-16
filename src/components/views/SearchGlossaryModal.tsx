import React, { useMemo, useState } from 'react';
import { BookOpen, Languages, Search, X } from 'lucide-react';
import { ALL_LESSONS } from '../../store/useProgressStore';
import { GLOSSARY_ENTRIES } from '../../data/examAndRevisionData';
import { TECHNICAL_TERMS_P19, TEXTBOOK_DIAGRAMS } from '../../data/activitiesAndDiagrams';
import { LessonSectionId } from '../../types/curriculum';

interface SearchGlossaryModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToLesson: (id: LessonSectionId) => void;
  onJumpToDiagrams: () => void;
}

export const SearchGlossaryModal: React.FC<SearchGlossaryModalProps> = ({
  open,
  onClose,
  onJumpToLesson,
  onJumpToDiagrams,
}) => {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'search' | 'glossary' | 'terms'>('search');

  const q = query.trim().toLowerCase();

  const matchedLessons = useMemo(() => {
    if (!q) return ALL_LESSONS.slice(0, 6);
    return ALL_LESSONS.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.subsections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.textbookFacts.some((f) => f.toLowerCase().includes(q))
        )
    );
  }, [q]);

  const matchedDiagrams = useMemo(() => {
    if (!q) return [];
    return TEXTBOOK_DIAGRAMS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.figureNumber.toLowerCase().includes(q) ||
        d.explanation.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedGlossary = useMemo(() => {
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.textbookContext.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedTerms = useMemo(() => {
    if (!q) return TECHNICAL_TERMS_P19;
    return TECHNICAL_TERMS_P19.filter(
      (t) =>
        t.english.toLowerCase().includes(q) ||
        t.sinhala.toLowerCase().includes(q) ||
        t.tamil.toLowerCase().includes(q)
    );
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-start justify-center p-4 sm:p-8 overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#070b16] border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
        {/* Top bar */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 21 lessons, diagrams, glossary, or English/Sinhala/Tamil terms..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-3 flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
          <button
            type="button"
            onClick={() => setTab('search')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              tab === 'search' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            Chapter Search
          </button>
          <button
            type="button"
            onClick={() => setTab('glossary')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              tab === 'glossary' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            Scientific Glossary ({GLOSSARY_ENTRIES.length} Terms)
          </button>
          <button
            type="button"
            onClick={() => setTab('terms')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              tab === 'terms' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-300'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            Technical Terms p. 19 ({TECHNICAL_TERMS_P19.length})
          </button>
        </div>

        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-5">
          {tab === 'search' ? (
            <>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-cyan-300">
                  Lessons ({matchedLessons.length})
                </div>
                {matchedLessons.length === 0 ? (
                  <p className="text-xs text-slate-400">No matching lessons found.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedLessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          onJumpToLesson(lesson.id);
                          onClose();
                        }}
                        className="text-left p-3 rounded-xl bg-slate-900/70 border border-white/10 hover:border-emerald-400/50 cursor-pointer"
                      >
                        <div className="text-[11px] text-emerald-400 font-mono-num">
                          Lesson {lesson.number} · {lesson.textbookPages}
                        </div>
                        <div className="text-sm font-medium text-white mt-0.5">{lesson.title}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {matchedDiagrams.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-amber-300">
                    Textbook Figures ({matchedDiagrams.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedDiagrams.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          onJumpToDiagrams();
                          onClose();
                        }}
                        className="text-left p-3 rounded-xl bg-slate-900/70 border border-white/10 hover:border-cyan-400/50 cursor-pointer"
                      >
                        <div className="text-[11px] text-amber-300">{d.figureNumber}</div>
                        <div className="text-sm font-medium text-white">{d.title}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : tab === 'glossary' ? (
            <div className="space-y-2.5">
              {matchedGlossary.map((g) => (
                <div
                  key={g.term}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-white/10 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
                      <BookOpen className="w-3.5 h-3.5" />
                      {g.term}
                    </span>
                    <span className="text-[11px] text-slate-400">{g.category}</span>
                  </div>
                  <p className="text-xs text-slate-200">{g.definition}</p>
                  <p className="text-[11px] text-cyan-400">{g.textbookContext}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {matchedTerms.map((t) => (
                <div
                  key={t.english}
                  className="p-3 rounded-xl bg-slate-900/70 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"
                >
                  <div className="font-semibold text-white">{t.english}</div>
                  <div className="text-emerald-200">{t.sinhala}</div>
                  <div className="text-cyan-200">
                    {t.tamil}
                    {t.errataNote && (
                      <div className="text-[10px] text-amber-300 mt-0.5">{t.errataNote}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
