import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Play,
  RotateCcw,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EXAM_QUESTIONS } from '../../data/examAndRevisionData';
import { ALL_LESSONS, useProgress } from '../../store/useProgressStore';
import { ExamQuestion, LessonSectionId } from '../../types/curriculum';

interface MistakeAndWeakTopicPanelProps {
  onJumpToLesson?: (lessonId: LessonSectionId) => void;
}

export const MistakeAndWeakTopicPanel: React.FC<MistakeAndWeakTopicPanelProps> = ({
  onJumpToLesson,
}) => {
  const { state, recordExamAttempt, clearMistake } = useProgress();

  // Quick interactive re-test state for logged mistakes or weak-topic drills
  const [activeRetryQ, setActiveRetryQ] = useState<ExamQuestion | null>(null);
  const [retryModeLabel, setRetryModeLabel] = useState<string>('');
  const [retryOption, setRetryOption] = useState<number | null>(null);
  const [retryBlank, setRetryBlank] = useState('');
  const [retryResult, setRetryResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const topicMetrics = useMemo(() => {
    return ALL_LESSONS.filter((l) => state.topicStats[l.id]).map((l) => {
      const stat = state.topicStats[l.id];
      const accuracy = Math.round((stat.correct / Math.max(1, stat.attempts)) * 100);
      return {
        lesson: l,
        topicId: l.id,
        topic: l.title.slice(0, 16),
        fullTitle: l.title,
        accuracy,
        attempts: stat.attempts,
        correct: stat.correct,
      };
    });
  }, [state.topicStats]);

  const weakTopics = useMemo(
    () =>
      topicMetrics
        .filter((m) => m.accuracy < 70)
        .sort((a, b) => a.accuracy - b.accuracy),
    [topicMetrics]
  );

  const startRetryQuestion = (q: ExamQuestion, label: string) => {
    setActiveRetryQ(q);
    setRetryModeLabel(label);
    setRetryOption(null);
    setRetryBlank('');
    setRetryResult('idle');
  };

  const launchWeakTopicDrill = (topicId: LessonSectionId, topicTitle: string) => {
    const candidates = EXAM_QUESTIONS.filter(
      (q) =>
        q.topicId === topicId &&
        (q.category === 'mcq' ||
          q.category === 'true_false' ||
          q.category === 'identify_tissue' ||
          q.category === 'label_diagram' ||
          q.category === 'fill_blank')
    );
    const chosen =
      candidates[0] ??
      EXAM_QUESTIONS.find((q) => q.topicId === topicId) ??
      EXAM_QUESTIONS[0];
    startRetryQuestion(chosen, `Weak-Topic Drill: ${topicTitle}`);
  };

  const submitRetry = () => {
    if (!activeRetryQ) return;
    let isCorrect = false;
    let userAns = '';

    if (activeRetryQ.options) {
      if (retryOption === null) return;
      isCorrect = retryOption === activeRetryQ.correctIndex;
      userAns = activeRetryQ.options[retryOption];
    } else if (activeRetryQ.category === 'fill_blank') {
      const norm = retryBlank.trim().toLowerCase();
      if (!norm) return;
      isCorrect = (activeRetryQ.acceptedAnswers ?? []).some((a) => a.toLowerCase() === norm);
      userAns = retryBlank.trim();
    } else {
      isCorrect = true;
      userAns = '(Reviewed against model answer)';
    }

    setRetryResult(isCorrect ? 'correct' : 'wrong');

    recordExamAttempt({
      questionId: activeRetryQ.id,
      topicId: activeRetryQ.topicId,
      topicLabel: activeRetryQ.topicLabel,
      prompt: activeRetryQ.prompt,
      isCorrect,
      userAnswer: userAns,
      correctAnswer: activeRetryQ.modelAnswer,
      marks: activeRetryQ.marks,
      explanation: activeRetryQ.explanation,
      textbookRef: activeRetryQ.textbookRef,
      sourceLabel: activeRetryQ.isTextbookExercise
        ? 'Original Textbook Exercise (pp. 18–19)'
        : 'Original Practice Question (Not Past-Paper)',
    });
  };

  return (
    <div className="space-y-6">
      {/* Interactive Quick Retry / Weak-Topic Drill Box */}
      {activeRetryQ && (
        <div className="rounded-xl bg-[#0a1020] border border-cyan-400/50 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs">
            <span className="font-semibold text-cyan-300">{retryModeLabel}</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">{activeRetryQ.textbookRef}</span>
              <button
                type="button"
                onClick={() => setActiveRetryQ(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="text-sm sm:text-base font-medium text-white whitespace-pre-line">
            {activeRetryQ.prompt}
          </div>

          {activeRetryQ.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeRetryQ.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setRetryOption(idx);
                    setRetryResult('idle');
                  }}
                  className={`p-3 rounded-lg text-left text-xs sm:text-sm border cursor-pointer ${
                    retryResult !== 'idle'
                      ? idx === activeRetryQ.correctIndex
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : retryOption === idx
                        ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                        : 'bg-slate-900 border-white/10 text-slate-400'
                      : retryOption === idx
                      ? 'bg-cyan-500/20 border-cyan-400 text-white'
                      : 'bg-slate-900 border-white/10 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {activeRetryQ.category === 'fill_blank' && (
            <input
              type="text"
              value={retryBlank}
              onChange={(e) => {
                setRetryBlank(e.target.value);
                setRetryResult('idle');
              }}
              placeholder="Type exact textbook term..."
              className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-sm text-white"
            />
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={submitRetry}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              Check Retry Answer
            </button>
            {retryResult === 'correct' && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                Mastered! Cleared from Mistake Notebook.
              </span>
            )}
            {retryResult === 'wrong' && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                <XCircle className="w-4 h-4" />
                Still incorrect — review textbook answer below.
              </span>
            )}
          </div>

          {retryResult !== 'idle' && (
            <div className="p-3.5 rounded-lg bg-slate-900 border border-white/10 text-xs space-y-1">
              <div className="text-emerald-300 font-semibold">
                Textbook Answer: {activeRetryQ.modelAnswer}
              </div>
              <div className="text-slate-300">{activeRetryQ.explanation}</div>
            </div>
          )}
        </div>
      )}

      {/* Weak-Topic Revision System */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-300" />
                Weak-Topic Revision Queue
              </h3>
              <p className="text-xs text-slate-400">
                Topics scoring under 70% across Question Bank &amp; 100-Mark Exams.
              </p>
            </div>
          </div>

          {weakTopics.length === 0 ? (
            <div className="p-6 rounded-xl bg-slate-900/60 border border-dashed border-white/10 text-center space-y-2">
              <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
              <div className="text-sm font-medium text-white">No Weak Topics Detected Yet</div>
              <p className="text-xs text-slate-400">
                Complete questions in the Exam Arena or 100-Mark Exam to identify any topics below 70%.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {weakTopics.map((wt) => (
                <div
                  key={wt.topicId}
                  className="p-3.5 rounded-xl bg-slate-900/80 border border-amber-500/25 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{wt.fullTitle}</span>
                    <span className="font-mono-num text-xs font-bold text-rose-300">
                      {wt.accuracy}% ({wt.correct}/{wt.attempts})
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2">{wt.lesson.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => launchWeakTopicDrill(wt.topicId, wt.fullTitle)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30 cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      Quick Practice Drill
                    </button>
                    {onJumpToLesson && (
                      <button
                        type="button"
                        onClick={() => onJumpToLesson(wt.topicId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        Open Lesson ({wt.lesson.textbookPages})
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Topic Accuracy Chart */}
        <div className="lg:col-span-6 rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3">
          <div>
            <h3 className="text-base font-bold text-white">Topic Accuracy Radar</h3>
            <p className="text-xs text-slate-400">
              Live accuracy across all Chapter 01 topics attempted so far.
            </p>
          </div>
          {topicMetrics.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-xl p-6">
              Submit answers in the Question Bank or 100-Mark Examination to populate topic accuracy.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicMetrics} margin={{ top: 10, right: 16, left: -10, bottom: 24 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="topic"
                    stroke="#94a3b8"
                    fontSize={10}
                    angle={-18}
                    textAnchor="end"
                    interval={0}
                  />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070b16',
                      borderColor: '#334155',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="accuracy" name="Accuracy %" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Mistake Notebook */}
      <div className="rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              Mistake Notebook ({state.mistakes.length})
            </h3>
            <p className="text-xs text-slate-400">
              Every missed question is logged automatically with your answer, the textbook correction, and a retry option.
            </p>
          </div>
        </div>

        {state.mistakes.length === 0 ? (
          <div className="p-8 rounded-xl bg-slate-900/50 border border-white/10 text-center space-y-2">
            <BookOpen className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="text-sm font-medium text-white">Mistake Notebook is Empty</div>
            <p className="text-xs text-slate-400">
              Any incorrect answers from the Question Bank or 100-Mark Exam will appear here for targeted practice.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {state.mistakes.map((m) => {
              const linkedQ = EXAM_QUESTIONS.find((q) => q.id === m.questionId);
              const canInteractiveRetry =
                linkedQ &&
                (linkedQ.category === 'mcq' ||
                  linkedQ.category === 'true_false' ||
                  linkedQ.category === 'identify_tissue' ||
                  linkedQ.category === 'label_diagram' ||
                  linkedQ.category === 'fill_blank');

              return (
                <div
                  key={m.questionId}
                  className="p-4 rounded-xl bg-slate-900/75 border border-white/10 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-amber-300">{m.topicLabel}</span>
                      {m.sourceLabel && (
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-white/10 text-[11px] text-slate-300">
                          {m.sourceLabel}
                        </span>
                      )}
                      {m.textbookRef && <span className="text-slate-400">{m.textbookRef}</span>}
                    </div>

                    <div className="flex items-center gap-2">
                      {canInteractiveRetry && linkedQ && (
                        <button
                          type="button"
                          onClick={() =>
                            startRetryQuestion(linkedQ, `Mistake Retry: ${m.topicLabel}`)
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Retry Question
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => clearMistake(m.questionId)}
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Mark Reviewed
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-medium text-white whitespace-pre-line">
                    {m.prompt}
                  </div>
                  <div className="text-xs text-rose-300">Your answer: {m.userAnswer}</div>
                  <div className="text-xs text-emerald-300 whitespace-pre-line">
                    Correct textbook answer: {m.correctAnswer}
                  </div>
                  {m.explanation && (
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-white/10">
                      {m.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
