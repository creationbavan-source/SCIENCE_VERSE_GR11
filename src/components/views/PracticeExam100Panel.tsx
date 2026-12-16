import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Pause,
  Play,
  RotateCcw,
  Send,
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
import { PRACTICE_EXAM_100, PRACTICE_EXAM_TOTAL_MARKS } from '../../data/practiceExam100';
import { getDiagramById } from '../../data/activitiesAndDiagrams';
import { useProgress } from '../../store/useProgressStore';
import {
  ExamAttemptItemResult,
  ExamAttemptReport,
  LessonSectionId,
  PracticeExamSection,
} from '../../types/curriculum';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';

interface PracticeExam100PanelProps {
  onJumpToLesson?: (lessonId: LessonSectionId) => void;
  onOpenMistakeNotebook?: () => void;
}

const SECTION_TABS: { id: PracticeExamSection; short: string }[] = [
  { id: 'part_1_mcq', short: 'A: Objective (20m)' },
  { id: 'part_1_fill', short: 'B: Blanks (10m)' },
  { id: 'part_1_match', short: 'C: Match (10m)' },
  { id: 'part_2_short', short: 'D: Short Ans (12m)' },
  { id: 'part_2_compare', short: 'E: Compare (12m)' },
  { id: 'part_2_diagram', short: 'F: Diagrams (12m)' },
  { id: 'part_2_structured', short: 'G: Structured (24m)' },
];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getGradeBadgeColor(grade: ExamAttemptReport['grade']): string {
  switch (grade) {
    case 'A':
      return 'text-emerald-300 border-emerald-400/50 bg-emerald-500/15';
    case 'B':
      return 'text-cyan-300 border-cyan-400/50 bg-cyan-500/15';
    case 'C':
      return 'text-sky-300 border-sky-400/50 bg-sky-500/15';
    case 'S':
      return 'text-amber-300 border-amber-400/50 bg-amber-500/15';
    case 'W':
      return 'text-rose-300 border-rose-400/50 bg-rose-500/15';
  }
}

export const PracticeExam100Panel: React.FC<PracticeExam100PanelProps> = ({
  onJumpToLesson,
  onOpenMistakeNotebook,
}) => {
  const { state, recordExamAttempt, saveExamReport, updateReportWrittenMarks } = useProgress();

  const [mode, setMode] = useState<'briefing' | 'active' | 'report'>('briefing');
  const [selectedMinutes, setSelectedMinutes] = useState<60 | 75>(60);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [timerPaused, setTimerPaused] = useState(false);
  const [activeSection, setActiveSection] = useState<PracticeExamSection>('part_1_mcq');

  // Exam response maps
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [blankAnswers, setBlankAnswers] = useState<Record<string, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<number, string>>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});

  const [activeReportId, setActiveReportId] = useState<string | null>(
    state.examReports?.[0]?.id ?? null
  );

  const activeReport: ExamAttemptReport | undefined = useMemo(
    () => (state.examReports ?? []).find((r) => r.id === activeReportId) ?? state.examReports?.[0],
    [state.examReports, activeReportId]
  );

  const startNewExam = () => {
    setMcqAnswers({});
    setBlankAnswers({});
    setMatchAnswers({});
    setWrittenAnswers({});
    setSecondsLeft(selectedMinutes * 60);
    setTimerPaused(false);
    setActiveSection('part_1_mcq');
    setMode('active');
  };

  const gradeAndSubmitPaper = () => {
    const timeLimitSeconds = selectedMinutes * 60;
    const durationSeconds = Math.max(1, timeLimitSeconds - secondsLeft);
    let autoObjectiveScore = 0;

    const itemResults: ExamAttemptItemResult[] = PRACTICE_EXAM_100.map((item) => {
      const q = item.question;
      const sourceLabel = q.isTextbookExercise
        ? 'Original Textbook Exercise (pp. 18–19)'
        : 'Original Practice Question (Not Past-Paper)';

      if (item.section === 'part_1_mcq') {
        const picked = mcqAnswers[q.id];
        const isCorrect = picked !== undefined && picked === q.correctIndex;
        const earned = isCorrect ? item.marks : 0;
        autoObjectiveScore += earned;
        const userAnsText =
          picked !== undefined && q.options ? q.options[picked] : '(Unanswered)';

        recordExamAttempt({
          questionId: q.id,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          prompt: q.prompt,
          isCorrect,
          userAnswer: userAnsText,
          correctAnswer: q.modelAnswer,
          marks: item.marks,
          explanation: q.explanation,
          textbookRef: q.textbookRef,
          sourceLabel,
        });

        return {
          questionId: q.id,
          paperOrder: item.paperOrder,
          sectionTitle: item.sectionTitle,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          isObjective: true,
          isTextbookExercise: q.isTextbookExercise,
          sourceLabel,
          maxMarks: item.marks,
          earnedMarks: earned,
          writtenAssessed: true,
          userAnswer: userAnsText,
        };
      }

      if (item.section === 'part_1_fill') {
        const raw = (blankAnswers[q.id] ?? '').trim();
        const normalized = raw.toLowerCase();
        const isCorrect =
          normalized.length > 0 &&
          (q.acceptedAnswers ?? []).some((a) => a.toLowerCase() === normalized);
        const earned = isCorrect ? item.marks : 0;
        autoObjectiveScore += earned;

        recordExamAttempt({
          questionId: q.id,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          prompt: q.prompt,
          isCorrect,
          userAnswer: raw || '(Blank)',
          correctAnswer: q.modelAnswer,
          marks: item.marks,
          explanation: q.explanation,
          textbookRef: q.textbookRef,
          sourceLabel,
        });

        return {
          questionId: q.id,
          paperOrder: item.paperOrder,
          sectionTitle: item.sectionTitle,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          isObjective: true,
          isTextbookExercise: q.isTextbookExercise,
          sourceLabel,
          maxMarks: item.marks,
          earnedMarks: earned,
          writtenAssessed: true,
          userAnswer: raw || '(Blank)',
        };
      }

      if (item.section === 'part_1_match' && q.matchPairs) {
        const map = matchAnswers[q.id] ?? {};
        let correctPairs = 0;
        const summaryParts = q.matchPairs.map((pair, idx) => {
          const pickedRight = map[idx] ?? '';
          if (pickedRight === pair.right) correctPairs += 1;
          return `${pair.left} → ${pickedRight || 'Unmatched'}`;
        });
        const earned = correctPairs;
        const isCorrect = earned === item.marks;
        autoObjectiveScore += earned;

        recordExamAttempt({
          questionId: q.id,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          prompt: q.prompt,
          isCorrect,
          userAnswer: summaryParts.join('; '),
          correctAnswer: q.modelAnswer,
          marks: item.marks,
          explanation: q.explanation,
          textbookRef: q.textbookRef,
          sourceLabel,
        });

        return {
          questionId: q.id,
          paperOrder: item.paperOrder,
          sectionTitle: item.sectionTitle,
          topicId: q.topicId,
          topicLabel: q.topicLabel,
          isObjective: true,
          isTextbookExercise: q.isTextbookExercise,
          sourceLabel,
          maxMarks: item.marks,
          earnedMarks: earned,
          writtenAssessed: true,
          userAnswer: summaryParts.join('; '),
        };
      }

      // Part II Written / Diagram / Structured (initially 0 until self-marked against scheme)
      const draft = (writtenAnswers[q.id] ?? '').trim();
      return {
        questionId: q.id,
        paperOrder: item.paperOrder,
        sectionTitle: item.sectionTitle,
        topicId: q.topicId,
        topicLabel: q.topicLabel,
        isObjective: false,
        isTextbookExercise: q.isTextbookExercise,
        sourceLabel,
        maxMarks: item.marks,
        earnedMarks: 0,
        writtenAssessed: false,
        userAnswer: draft || '(No written draft entered — review model answer & marking scheme)',
        checkedCriteriaIds: [],
      };
    });

    const pct = Math.round((autoObjectiveScore / PRACTICE_EXAM_TOTAL_MARKS) * 100);
    const grade: ExamAttemptReport['grade'] =
      pct >= 75 ? 'A' : pct >= 65 ? 'B' : pct >= 55 ? 'C' : pct >= 35 ? 'S' : 'W';

    const reportId = `exam100-${Date.now()}`;
    const report: ExamAttemptReport = {
      id: reportId,
      completedAt: Date.now(),
      durationSeconds,
      timeLimitSeconds,
      autoObjectiveScore,
      autoObjectiveMax: 40,
      writtenAssessedScore: 0,
      writtenMax: 60,
      totalScore: autoObjectiveScore,
      maxScore: PRACTICE_EXAM_TOTAL_MARKS,
      grade,
      itemResults,
    };

    saveExamReport(report, 100);
    setActiveReportId(reportId);
    setMode('report');
  };

  // Countdown timer effect during active exam
  useEffect(() => {
    if (mode !== 'active' || timerPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, timerPaused]);

  // Auto-submit cleanly when timer hits 0
  useEffect(() => {
    if (mode === 'active' && secondsLeft === 0) {
      gradeAndSubmitPaper();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode]);

  const answeredCount = useMemo(() => {
    let count = 0;
    for (const item of PRACTICE_EXAM_100) {
      const q = item.question;
      if (item.section === 'part_1_mcq' && mcqAnswers[q.id] !== undefined) count += 1;
      else if (item.section === 'part_1_fill' && (blankAnswers[q.id] ?? '').trim().length > 0)
        count += 1;
      else if (
        item.section === 'part_1_match' &&
        Object.keys(matchAnswers[q.id] ?? {}).length === (q.matchPairs?.length ?? 0)
      )
        count += 1;
      else if (item.section.startsWith('part_2') && (writtenAnswers[q.id] ?? '').trim().length > 0)
        count += 1;
    }
    return count;
  }, [mcqAnswers, blankAnswers, matchAnswers, writtenAnswers]);

  const sectionItems = useMemo(
    () => PRACTICE_EXAM_100.filter((it) => it.section === activeSection),
    [activeSection]
  );

  // ============================================================================
  // BRIEFING VIEW
  // ============================================================================
  if (mode === 'briefing') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-emerald-400">
                Grade 11 Science · Chapter 01: Living Tissues (Pages 1–19)
              </div>
              <h3 className="text-2xl font-bold text-white">
                100-Mark Chapter 01 Practice Examination
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Full examination paper combining the original Chapter 01 textbook exercises (including
                all 6 textbook MCQs on pp. 18–19) with original syllabus-aligned practice questions.
                Every additional question is explicitly labeled as an{' '}
                <span className="text-cyan-300 font-medium">
                  Original Practice Question (not an actual past-paper question)
                </span>
                .
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <div className="text-xs text-slate-400">Exam Timer Duration</div>
              <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedMinutes(60)}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                    selectedMinutes === 60
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  60 Mins (Standard)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMinutes(75)}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                    selectedMinutes === 75
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  75 Mins (Extended)
                </button>
              </div>
            </div>
          </div>

          {/* Paper Blueprint Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-xs text-slate-400">Part I · Auto-Graded</div>
              <div className="text-xl font-bold font-mono-num text-emerald-400 mt-1">40 Marks</div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                20 Objective MCQs/IDs · 5 Blanks · 2 Match Sets
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-xs text-slate-400">Part II · Written &amp; Structured</div>
              <div className="text-xl font-bold font-mono-num text-cyan-400 mt-1">60 Marks</div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                3 Short · 2 Compare · 2 Diagram · 3 Structured
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-xs text-slate-400">Grading &amp; Rubrics</div>
              <div className="text-xl font-bold font-mono-num text-amber-300 mt-1">100 Marks</div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Instant Part I marking + Part II rubric checklist
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-xs text-slate-400">Mistake &amp; Topic Sync</div>
              <div className="text-xl font-bold font-mono-num text-violet-300 mt-1">Auto-Sync</div>
              <div className="text-[11px] text-slate-300 mt-0.5">
                Logs mistakes &amp; updates weak-topic analytics
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Start 100-Mark Examination ({selectedMinutes} Mins)
            </button>

            {activeReport && (
              <button
                type="button"
                onClick={() => setMode('report')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-slate-900 border border-cyan-400/40 text-cyan-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" />
                View Latest Performance Report ({activeReport.totalScore}/100)
              </button>
            )}
          </div>
        </div>

        {/* Previous Saved Exam Reports */}
        {(state.examReports?.length ?? 0) > 0 && (
          <div className="rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3">
            <h4 className="text-sm font-semibold text-white">Recent 100-Mark Attempt History</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(state.examReports ?? []).slice(0, 3).map((rep) => (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => {
                    setActiveReportId(rep.id);
                    setMode('report');
                  }}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-white/10 hover:border-cyan-400/50 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      {new Date(rep.completedAt).toLocaleDateString()}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${getGradeBadgeColor(
                        rep.grade
                      )}`}
                    >
                      Grade {rep.grade}
                    </span>
                  </div>
                  <div className="text-lg font-bold font-mono-num text-white mt-1">
                    {rep.totalScore} / 100 Marks
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Part I: {rep.autoObjectiveScore}/40 · Part II: {rep.writtenAssessedScore}/60
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // ACTIVE TIMED EXAM VIEW
  // ============================================================================
  if (mode === 'active') {
    const timerColor =
      secondsLeft <= 180
        ? 'text-rose-300 border-rose-500/40 bg-rose-500/15'
        : secondsLeft <= 600
        ? 'text-amber-300 border-amber-500/40 bg-amber-500/15'
        : 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15';

    return (
      <div className="space-y-5">
        {/* Sticky Exam Timer & Submit Bar */}
        <div className="sticky top-16 z-30 rounded-xl bg-[#070b16]/95 border border-white/15 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono-num text-sm font-bold ${timerColor}`}
            >
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setTimerPaused((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              {timerPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {timerPaused ? 'Resume Timer' : 'Pause'}
            </button>
            <span className="text-xs text-slate-300">
              Attempted{' '}
              <span className="font-mono-num text-cyan-300 font-semibold">
                {answeredCount}/{PRACTICE_EXAM_100.length}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('briefing')}
              className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              Exit Paper
            </button>
            <button
              type="button"
              onClick={gradeAndSubmitPaper}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Submit &amp; Mark 100-Mark Paper
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {SECTION_TABS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                activeSection === sec.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
              }`}
            >
              {sec.short}
            </button>
          ))}
        </div>

        {/* Questions in Active Section */}
        <div className="space-y-4">
          {sectionItems.map((item) => {
            const q = item.question;
            const diagramObj = q.diagramId
              ? getDiagramById(q.diagramId)
              : undefined;

            return (
              <div
                key={q.id}
                className="rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num font-bold text-cyan-300">
                      Q{item.paperOrder}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded border text-[11px] font-medium ${
                        q.isTextbookExercise
                          ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                          : 'bg-slate-800 border-white/15 text-slate-300'
                      }`}
                    >
                      {q.isTextbookExercise
                        ? 'Textbook Exercise (pp. 18–19)'
                        : 'Original Practice Question · Not Past-Paper'}
                    </span>
                    <span className="text-slate-400">{q.topicLabel}</span>
                  </div>
                  <span className="font-mono-num text-emerald-400 font-semibold">
                    {item.marks} {item.marks === 1 ? 'Mark' : 'Marks'}
                  </span>
                </div>

                {diagramObj && (
                  <DiagramSVGRenderer diagram={diagramObj} showLabels={false} compact />
                )}

                <div className="text-sm sm:text-base font-medium text-white whitespace-pre-line leading-relaxed">
                  {q.prompt}
                </div>

                {/* Part I A: Objective options */}
                {item.section === 'part_1_mcq' && q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))
                        }
                        className={`p-3 rounded-lg text-left text-xs sm:text-sm border transition-colors cursor-pointer ${
                          mcqAnswers[q.id] === idx
                            ? 'bg-cyan-500/20 border-cyan-400 text-white'
                            : 'bg-slate-900/75 border-white/10 text-slate-200 hover:bg-slate-800'
                        }`}
                      >
                        <span className="font-mono-num text-slate-400 mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                {/* Part I B: Fill in the blank */}
                {item.section === 'part_1_fill' && (
                  <input
                    type="text"
                    value={blankAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      setBlankAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Type exact textbook biological term..."
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                )}

                {/* Part I C: Match the following */}
                {item.section === 'part_1_match' && q.matchPairs && (
                  <div className="space-y-2.5">
                    {q.matchPairs.map((pair, pIdx) => (
                      <div
                        key={pIdx}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center p-2.5 rounded-lg bg-slate-900/75 border border-white/10"
                      >
                        <div className="text-xs sm:text-sm font-medium text-cyan-300">
                          {pair.left}
                        </div>
                        <select
                          value={matchAnswers[q.id]?.[pIdx] ?? ''}
                          onChange={(e) =>
                            setMatchAnswers((prev) => ({
                              ...prev,
                              [q.id]: {
                                ...(prev[q.id] ?? {}),
                                [pIdx]: e.target.value,
                              },
                            }))
                          }
                          className="px-3 py-2 rounded-lg bg-slate-950 border border-white/15 text-xs text-slate-100 focus:outline-none focus:border-emerald-400"
                        >
                          <option value="">Select matching textbook feature...</option>
                          {q.matchPairs!.map((optPair, oIdx) => (
                            <option key={oIdx} value={optPair.right}>
                              {optPair.right}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}

                {/* Part II Written / Diagram / Structured */}
                {item.section.startsWith('part_2') && (
                  <textarea
                    rows={4}
                    value={writtenAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      setWrittenAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Write your full structured answer here. After submission, grade it step-by-step against the official Marking Scheme..."
                    className="w-full p-3.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Section Next / Submit Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex gap-2">
            {SECTION_TABS.map((sec, idx) => {
              if (sec.id !== activeSection) return null;
              const prevSec = SECTION_TABS[idx - 1];
              const nextSec = SECTION_TABS[idx + 1];
              return (
                <React.Fragment key={sec.id}>
                  {prevSec && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSection(prevSec.id);
                        window.scrollTo({ top: 120, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-200 hover:bg-slate-800 cursor-pointer"
                    >
                      ← Previous Section
                    </button>
                  )}
                  {nextSec && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSection(nextSec.id);
                        window.scrollTo({ top: 120, behavior: 'smooth' });
                      }}
                      className="px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                    >
                      Next Section ({nextSec.short}) →
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={gradeAndSubmitPaper}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" />
            Finish &amp; Generate Performance Report
          </button>
        </div>
      </div>
    );
  }

  // ============================================================================
  // DETAILED PERFORMANCE REPORT + MARKING SCHEME GRADING
  // ============================================================================
  if (!activeReport) {
    return (
      <div className="p-8 rounded-xl bg-[#0a1020] border border-white/10 text-center space-y-3">
        <p className="text-sm text-slate-300">No 100-Mark Examination report available yet.</p>
        <button
          type="button"
          onClick={() => setMode('briefing')}
          className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
        >
          Go to Exam Briefing
        </button>
      </div>
    );
  }

  // Topic breakdown data for Recharts & Weak Topic detection
  const topicMap = new Map<
    LessonSectionId,
    { topicId: LessonSectionId; topicLabel: string; earned: number; max: number }
  >();
  for (const item of activeReport.itemResults) {
    const existing = topicMap.get(item.topicId) ?? {
      topicId: item.topicId,
      topicLabel: item.topicLabel,
      earned: 0,
      max: 0,
    };
    existing.earned += item.earnedMarks;
    existing.max += item.maxMarks;
    topicMap.set(item.topicId, existing);
  }
  const topicBreakdown = Array.from(topicMap.values()).map((t) => ({
    ...t,
    pct: Math.round((t.earned / Math.max(1, t.max)) * 100),
    shortLabel: t.topicLabel.slice(0, 15),
  }));
  const weakTopics = topicBreakdown.filter((t) => t.pct < 65);
  const unassessedWrittenCount = activeReport.itemResults.filter(
    (it) => !it.isObjective && !it.writtenAssessed
  ).length;

  return (
    <div className="space-y-6">
      {/* Top Report Banner */}
      <div className="rounded-2xl bg-[#0a1020] border border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs text-emerald-400 font-medium">
              100-Mark Examination Performance Report
            </div>
            <h3 className="text-2xl font-bold text-white mt-0.5">
              Chapter 01: Living Tissues Result
            </h3>
            <div className="text-xs text-slate-400 mt-0.5">
              Completed in {formatTimer(activeReport.durationSeconds)} ·{' '}
              {new Date(activeReport.completedAt).toLocaleString()}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('briefing')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New 100-Mark Attempt
            </button>
            {onOpenMistakeNotebook && (
              <button
                type="button"
                onClick={onOpenMistakeNotebook}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-amber-500/20 border border-amber-400/50 text-amber-200 hover:bg-amber-500/30 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open Mistake Notebook ({state.mistakes.length})
              </button>
            )}
          </div>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10">
            <div className="text-xs text-slate-400">Total Score</div>
            <div className="text-3xl font-bold font-mono-num text-white mt-1">
              {activeReport.totalScore}
              <span className="text-base text-slate-400"> / 100</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10">
            <div className="text-xs text-slate-400">O/L Grade Band</div>
            <div className="mt-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-lg font-bold ${getGradeBadgeColor(
                  activeReport.grade
                )}`}
              >
                <Award className="w-4 h-4" />
                Grade {activeReport.grade}
              </span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10">
            <div className="text-xs text-slate-400">Part I (Auto-Marked)</div>
            <div className="text-2xl font-bold font-mono-num text-emerald-400 mt-1">
              {activeReport.autoObjectiveScore} / {activeReport.autoObjectiveMax}
            </div>
            <div className="text-[11px] text-slate-400">MCQs, Blanks &amp; Matching</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10">
            <div className="text-xs text-slate-400">Part II (Marking Scheme)</div>
            <div className="text-2xl font-bold font-mono-num text-cyan-400 mt-1">
              {activeReport.writtenAssessedScore} / {activeReport.writtenMax}
            </div>
            <div className="text-[11px] text-slate-400">
              {unassessedWrittenCount > 0
                ? `${unassessedWrittenCount} written Qs awaiting rubric check below`
                : 'All Part II rubrics checked'}
            </div>
          </div>
        </div>

        {unassessedWrittenCount > 0 && (
          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/35 flex items-start gap-2.5 text-xs text-cyan-100">
            <AlertCircle className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
            <span>
              Part I (40 marks) has been automatically graded. Scroll down to Part II (60 marks) to
              tick off the official Marking Scheme criteria against your written answers — your{' '}
              <strong>/ 100</strong> score and Grade Band update automatically!
            </span>
          </div>
        )}
      </div>

      {/* Topic Breakdown Chart + Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3">
          <h4 className="text-sm font-semibold text-white">Topic Performance Breakdown (%)</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicBreakdown} margin={{ top: 10, right: 16, left: -12, bottom: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="shortLabel"
                  stroke="#94a3b8"
                  fontSize={10}
                  angle={-20}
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
                <Bar dataKey="pct" name="Score %" fill="#22d3ee" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3">
          <h4 className="text-sm font-semibold text-amber-300">
            Recommended Weak-Topic Revision ({weakTopics.length})
          </h4>
          {weakTopics.length === 0 ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs text-emerald-200">
              Excellent balance across all Chapter 01 topics! Make sure all Part II rubrics below
              are checked.
            </div>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {weakTopics.map((wt) => (
                <div
                  key={wt.topicId}
                  className="p-3 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{wt.topicLabel}</div>
                    <div className="text-[11px] text-rose-300 font-mono-num">
                      {wt.earned}/{wt.max} marks ({wt.pct}%)
                    </div>
                  </div>
                  {onJumpToLesson && (
                    <button
                      type="button"
                      onClick={() => onJumpToLesson(wt.topicId)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer whitespace-nowrap"
                    >
                      Revise Lesson →
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Question-by-Question Review & Interactive Part II Marking Scheme */}
      <div className="space-y-4">
        <h4 className="text-lg font-bold text-white">
          Full Script Review, Model Answers &amp; Marking Schemes
        </h4>

        {activeReport.itemResults.map((res) => {
          const examItem = PRACTICE_EXAM_100.find((p) => p.question.id === res.questionId);
          if (!examItem) return null;
          const q = examItem.question;
          const checkedSet = new Set(res.checkedCriteriaIds ?? []);

          const handleToggleCriterion = (critId: string) => {
            if (!examItem.criteria) return;
            const nextSet = new Set(checkedSet);
            if (nextSet.has(critId)) nextSet.delete(critId);
            else nextSet.add(critId);
            const nextIds = Array.from(nextSet);
            const sumMarks = examItem.criteria
              .filter((c) => nextSet.has(c.id))
              .reduce((acc, c) => acc + c.marks, 0);
            updateReportWrittenMarks(activeReport.id, res.questionId, sumMarks, nextIds);
          };

          const isFull = res.earnedMarks === res.maxMarks;

          return (
            <div
              key={res.questionId}
              className="rounded-xl bg-[#0a1020] border border-white/10 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num font-bold text-cyan-300">Q{res.paperOrder}</span>
                  <span className="text-slate-400">{res.sectionTitle}</span>
                  <span
                    className={`px-2 py-0.5 rounded border text-[10px] ${
                      res.isTextbookExercise
                        ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                        : 'bg-slate-800 border-white/15 text-slate-300'
                    }`}
                  >
                    {res.sourceLabel}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 font-mono-num font-semibold ${
                    isFull
                      ? 'text-emerald-400'
                      : res.earnedMarks > 0
                      ? 'text-amber-300'
                      : 'text-rose-300'
                  }`}
                >
                  {res.isObjective &&
                    (isFull ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    ))}
                  {res.earnedMarks} / {res.maxMarks} Marks
                </span>
              </div>

              <div className="text-sm font-medium text-white whitespace-pre-line">{q.prompt}</div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-900/80 border border-white/10">
                  <div className="text-slate-400 font-semibold mb-1">Your Answer</div>
                  <div className="text-slate-200 whitespace-pre-line">{res.userAnswer}</div>
                </div>
                <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/25">
                  <div className="text-emerald-300 font-semibold mb-1">Model Textbook Answer</div>
                  <div className="text-slate-200 whitespace-pre-line">{q.modelAnswer}</div>
                </div>
              </div>

              {!res.isObjective && examItem.criteria && (
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/25 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-amber-300">
                      Interactive Marking Scheme (Tick points present in your answer)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateReportWrittenMarks(
                          activeReport.id,
                          res.questionId,
                          res.maxMarks,
                          examItem.criteria!.map((c) => c.id)
                        )
                      }
                      className="text-[11px] text-emerald-300 hover:underline cursor-pointer"
                    >
                      Award Full {res.maxMarks} Marks
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {examItem.criteria.map((crit) => {
                      const checked = checkedSet.has(crit.id);
                      return (
                        <label
                          key={crit.id}
                          className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
                              : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-slate-900'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleCriterion(crit.id)}
                            className="mt-0.5 accent-emerald-400 cursor-pointer"
                          />
                          <span className="flex-1">{crit.label}</span>
                          <span className="font-mono-num text-amber-300 shrink-0">
                            +{crit.marks}m
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="text-[11px] text-slate-400">
                <span className="text-slate-200 font-semibold">Explanation: </span>
                {q.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
