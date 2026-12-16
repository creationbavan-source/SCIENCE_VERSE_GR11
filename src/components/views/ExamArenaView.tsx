import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  CheckCircle2,
  ClipboardList,
  FileText,
  Layers,
  XCircle,
} from 'lucide-react';
import { EXAM_QUESTIONS } from '../../data/examAndRevisionData';
import { getDiagramById } from '../../data/activitiesAndDiagrams';
import { useProgress } from '../../store/useProgressStore';
import { ExamQuestion, LessonSectionId, QuestionCategory } from '../../types/curriculum';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';
import { PracticeExam100Panel } from './PracticeExam100Panel';
import { MistakeAndWeakTopicPanel } from './MistakeAndWeakTopicPanel';

type ArenaMode = 'exam-100' | 'question-bank' | 'mistakes-weak';

const CATEGORY_LABELS: { id: 'all' | QuestionCategory; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'mcq', label: 'Multiple Choice' },
  { id: 'true_false', label: 'True / False' },
  { id: 'fill_blank', label: 'Fill in Blanks' },
  { id: 'match', label: 'Match Following' },
  { id: 'identify_tissue', label: 'Identify Tissue' },
  { id: 'label_diagram', label: 'Label Diagrams' },
  { id: 'short_answer', label: 'Short Answer' },
  { id: 'compare_contrast', label: 'Compare & Contrast' },
  { id: 'structured_exam', label: 'Structured Exam' },
];

export const ExamArenaView: React.FC<{
  onJumpToLesson?: (lessonId: LessonSectionId) => void;
}> = ({ onJumpToLesson }) => {
  const { state, recordExamAttempt } = useProgress();
  const [arenaMode, setArenaMode] = useState<ArenaMode>('question-bank');
  const [category, setCategory] = useState<'all' | QuestionCategory>('all');
  const [textbookOnly, setTextbookOnly] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Per-question user input states
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [blankText, setBlankText] = useState('');
  const [matchSelections, setMatchSelections] = useState<Record<number, string>>({});
  const [writtenText, setWrittenText] = useState('');
  const [resultState, setResultState] = useState<{
    checked: boolean;
    isCorrect: boolean;
    feedback: string;
  } | null>(null);

  const filteredQuestions = useMemo(() => {
    return EXAM_QUESTIONS.filter((q) => {
      if (textbookOnly && !q.isTextbookExercise) return false;
      if (category !== 'all' && q.category !== category) return false;
      return true;
    });
  }, [category, textbookOnly]);

  const currentQuestion: ExamQuestion | undefined =
    filteredQuestions[activeIndex] ?? filteredQuestions[0];

  const resetInputsForQuestion = (idx: number) => {
    setActiveIndex(idx);
    setSelectedOpt(null);
    setBlankText('');
    setMatchSelections({});
    setWrittenText('');
    setResultState(null);
  };

  const handleFilterChange = (newCat: 'all' | QuestionCategory) => {
    setCategory(newCat);
    resetInputsForQuestion(0);
  };

  const getSourceLabel = (q: ExamQuestion) =>
    q.sourceNote ??
    (q.isTextbookExercise
      ? 'Original Textbook Exercise (pp. 18–19)'
      : 'Original Practice Question · Not a Past-Paper Question');

  const handleCheckObjective = (q: ExamQuestion) => {
    let isCorrect = false;
    let userAnswerText = '';

    if (
      q.category === 'mcq' ||
      q.category === 'true_false' ||
      q.category === 'identify_tissue' ||
      q.category === 'label_diagram'
    ) {
      if (selectedOpt === null || !q.options) return;
      isCorrect = selectedOpt === q.correctIndex;
      userAnswerText = q.options[selectedOpt];
    } else if (q.category === 'fill_blank') {
      const normalized = blankText.trim().toLowerCase();
      if (!normalized) return;
      isCorrect = (q.acceptedAnswers ?? []).some((a) => a.toLowerCase() === normalized);
      userAnswerText = blankText.trim();
    } else if (q.category === 'match' && q.matchPairs) {
      const allMatched = q.matchPairs.every((p, idx) => matchSelections[idx] === p.right);
      isCorrect = allMatched;
      userAnswerText = q.matchPairs
        .map((p, idx) => `${p.left} → ${matchSelections[idx] ?? 'Unmatched'}`)
        .join('; ');
    }

    setResultState({
      checked: true,
      isCorrect,
      feedback: isCorrect ? 'Correct! Marks awarded.' : 'Incorrect — logged to Mistake Notebook.',
    });

    recordExamAttempt({
      questionId: q.id,
      topicId: q.topicId,
      topicLabel: q.topicLabel,
      prompt: q.prompt,
      isCorrect,
      userAnswer: userAnswerText,
      correctAnswer: q.modelAnswer,
      marks: q.marks,
      explanation: q.explanation,
      textbookRef: q.textbookRef,
      sourceLabel: getSourceLabel(q),
    });
  };

  const handleSelfAssessWritten = (q: ExamQuestion, earnedFull: boolean) => {
    setResultState({
      checked: true,
      isCorrect: earnedFull,
      feedback: earnedFull
        ? 'Marked as mastered against the O/L marking scheme.'
        : 'Logged to Mistake Notebook for targeted revision.',
    });
    recordExamAttempt({
      questionId: q.id,
      topicId: q.topicId,
      topicLabel: q.topicLabel,
      prompt: q.prompt,
      isCorrect: earnedFull,
      userAnswer: writtenText.trim() || '(Self-reviewed)',
      correctAnswer: q.modelAnswer,
      marks: q.marks,
      explanation: q.explanation,
      textbookRef: q.textbookRef,
      sourceLabel: getSourceLabel(q),
    });
  };

  const diagramObj = currentQuestion?.diagramId
    ? getDiagramById(currentQuestion.diagramId)
    : undefined;

  const isWrittenType =
    currentQuestion?.category === 'short_answer' ||
    currentQuestion?.category === 'compare_contrast' ||
    currentQuestion?.category === 'structured_exam';

  const accuracyPct =
    state.examAnsweredIds.length > 0
      ? Math.round((state.examCorrectIds.length / state.examAnsweredIds.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header & Top Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Chapter 01 Assessment System · Solved {state.examCorrectIds.length}/{EXAM_QUESTIONS.length} · Accuracy{' '}
            <span className="font-mono-num text-emerald-400">{accuracyPct}%</span> ·{' '}
            <span className="text-amber-300">{state.mistakes.length} Mistakes Logged</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Chapter 01 Examination System
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 rounded-xl border border-white/10 self-start">
          <button
            type="button"
            onClick={() => setArenaMode('question-bank')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              arenaMode === 'question-bank'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Question Bank &amp; Textbook Exercises
          </button>
          <button
            type="button"
            onClick={() => setArenaMode('exam-100')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              arenaMode === 'exam-100'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            100-Mark Practice Exam
          </button>
          <button
            type="button"
            onClick={() => setArenaMode('mistakes-weak')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              arenaMode === 'mistakes-weak'
                ? 'bg-amber-400 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Mistakes &amp; Weak Topics ({state.mistakes.length})
          </button>
        </div>
      </div>

      {/* Mode 1: 100-Mark Timed Examination */}
      {arenaMode === 'exam-100' && (
        <PracticeExam100Panel
          onJumpToLesson={onJumpToLesson}
          onOpenMistakeNotebook={() => setArenaMode('mistakes-weak')}
        />
      )}

      {/* Mode 3: Mistake Notebook & Weak-Topic Revision */}
      {arenaMode === 'mistakes-weak' && (
        <MistakeAndWeakTopicPanel onJumpToLesson={onJumpToLesson} />
      )}

      {/* Mode 2: Question Bank Explorer */}
      {arenaMode === 'question-bank' && (
        <div className="space-y-5">
          {/* Source Attribution Notice & Textbook Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0a1020] border border-white/10">
            <p className="text-xs text-slate-300">
              Includes all original Chapter 01 textbook exercises (Exercises (1)–(5.), pp. 18–19), Assignments 1.1–1.2, and{' '}
              <span className="text-cyan-300 font-medium">
                original practice questions (clearly marked as original questions, not actual past-paper questions)
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setTextbookOnly((v) => !v);
                resetInputsForQuestion(0);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                textbookOnly
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              {textbookOnly
                ? 'Showing: Textbook Exercises Only (pp. 18–19)'
                : 'Filter: Original Textbook Exercises'}
            </button>
          </div>

          {/* Category Filter Strip */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_LABELS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleFilterChange(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat.id
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {!currentQuestion ? (
            <div className="p-8 rounded-xl bg-[#0a1020] border border-white/10 text-center text-sm text-slate-400">
              No questions match that exact filter combination. Switch to &ldquo;All Categories&rdquo; to view all questions.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Question Navigator */}
              <div className="lg:col-span-4 space-y-2 max-h-[560px] overflow-y-auto pr-1">
                {filteredQuestions.map((q, idx) => {
                  const isDone = state.examCorrectIds.includes(q.id);
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => resetInputsForQuestion(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cyan-500/15 border-cyan-400/60 text-white'
                          : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-cyan-400 font-medium">
                          Q{idx + 1} · {q.marks} {q.marks === 1 ? 'mark' : 'marks'}
                        </span>
                        <span className="text-[11px] flex items-center gap-1">
                          <span
                            className={
                              q.isTextbookExercise ? 'text-amber-300' : 'text-slate-400'
                            }
                          >
                            {q.isTextbookExercise ? 'Textbook' : 'Original'}
                          </span>
                          {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </span>
                      </div>
                      <div className="text-xs font-medium mt-1 line-clamp-2 text-slate-200">
                        {q.prompt}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Question Stage */}
              <div className="lg:col-span-8 bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded border text-[11px] font-medium ${
                        currentQuestion.isTextbookExercise
                          ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                          : 'bg-slate-800 border-white/15 text-slate-300'
                      }`}
                    >
                      {getSourceLabel(currentQuestion)}
                    </span>
                    <span className="text-slate-400">
                      {currentQuestion.textbookRef} · {currentQuestion.topicLabel}
                    </span>
                  </div>
                  <span className="font-mono-num text-amber-300">
                    {currentQuestion.marks} {currentQuestion.marks === 1 ? 'Mark' : 'Marks'} ·{' '}
                    {currentQuestion.difficulty}
                  </span>
                </div>

                <div className="text-base font-medium text-white whitespace-pre-line leading-relaxed">
                  {currentQuestion.prompt}
                </div>

                {/* Diagram for label_diagram questions */}
                {diagramObj && (
                  <DiagramSVGRenderer diagram={diagramObj} showLabels={!!resultState?.checked} compact />
                )}

                {/* Objective Choice Inputs */}
                {currentQuestion.options && (
                  <div className="space-y-2">
                    {currentQuestion.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedOpt(idx);
                          setResultState(null);
                        }}
                        className={`w-full text-left p-3 rounded-xl text-sm border transition-colors cursor-pointer ${
                          resultState?.checked
                            ? idx === currentQuestion.correctIndex
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : selectedOpt === idx
                              ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                              : 'bg-slate-900/60 border-white/10 text-slate-400'
                            : selectedOpt === idx
                            ? 'bg-cyan-500/20 border-cyan-400 text-white'
                            : 'bg-slate-900/70 border-white/10 text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {/* Fill in the Blank Input */}
                {currentQuestion.category === 'fill_blank' && (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={blankText}
                      onChange={(e) => {
                        setBlankText(e.target.value);
                        setResultState(null);
                      }}
                      placeholder="Type exact biological term..."
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                )}

                {/* Match the Following Input */}
                {currentQuestion.category === 'match' && currentQuestion.matchPairs && (
                  <div className="space-y-3">
                    {currentQuestion.matchPairs.map((pair, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center p-3 rounded-lg bg-slate-900/70 border border-white/10"
                      >
                        <div className="text-sm font-semibold text-cyan-300">{pair.left}</div>
                        <select
                          value={matchSelections[idx] ?? ''}
                          onChange={(e) => {
                            setMatchSelections((prev) => ({ ...prev, [idx]: e.target.value }));
                            setResultState(null);
                          }}
                          className="px-3 py-2 rounded-lg bg-slate-950 border border-white/15 text-xs text-slate-100 focus:outline-none focus:border-emerald-400"
                        >
                          <option value="">Select matching feature...</option>
                          {currentQuestion.matchPairs!.map((optPair, oIdx) => (
                            <option key={oIdx} value={optPair.right}>
                              {optPair.right}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}

                {/* Written / Structured Answer Box */}
                {isWrittenType && (
                  <div className="space-y-3">
                    <textarea
                      rows={4}
                      value={writtenText}
                      onChange={(e) => setWrittenText(e.target.value)}
                      placeholder="Draft your structured exam answer here, then compare against the O/L Marking Scheme..."
                      className="w-full p-3.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setResultState({
                            checked: true,
                            isCorrect: true,
                            feedback: 'Compare your points against the official Marking Scheme below.',
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                      >
                        <ClipboardList className="w-4 h-4" />
                        Reveal Model Answer &amp; Marking Scheme
                      </button>
                    </div>
                  </div>
                )}

                {/* Check Objective Button */}
                {!isWrittenType && (
                  <button
                    type="button"
                    onClick={() => handleCheckObjective(currentQuestion)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    Submit &amp; Grade Answer
                  </button>
                )}

                {/* Feedback & Marking Scheme */}
                {resultState?.checked && (
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-white/15 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {resultState.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-300">{resultState.feedback}</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-400" />
                          <span className="text-rose-300">{resultState.feedback}</span>
                        </>
                      )}
                    </div>

                    <div className="text-xs text-slate-200 whitespace-pre-line">
                      <span className="font-semibold text-cyan-300">Model Answer: </span>
                      {currentQuestion.modelAnswer}
                    </div>

                    {currentQuestion.markingScheme && (
                      <div className="space-y-1 pt-1">
                        <div className="text-xs font-semibold text-amber-300">Marking Scheme</div>
                        {currentQuestion.markingScheme.map((ms, i) => (
                          <div key={i} className="text-xs text-slate-300">
                            • {ms}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="text-xs text-slate-400 pt-1 border-t border-white/10">
                      <span className="font-semibold text-slate-200">Explanation: </span>
                      {currentQuestion.explanation}
                    </div>

                    {isWrittenType && (
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <span className="text-xs text-slate-400">Self-grade your response:</span>
                        <button
                          type="button"
                          onClick={() => handleSelfAssessWritten(currentQuestion, true)}
                          className="px-3 py-1.5 rounded text-xs font-semibold bg-emerald-500/20 border border-emerald-400 text-emerald-200 cursor-pointer"
                        >
                          Matched Marking Points (+{currentQuestion.marks * 20} XP)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelfAssessWritten(currentQuestion, false)}
                          className="px-3 py-1.5 rounded text-xs font-semibold bg-rose-500/20 border border-rose-400 text-rose-200 cursor-pointer"
                        >
                          Need More Practice (Add to Mistake Notebook)
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
