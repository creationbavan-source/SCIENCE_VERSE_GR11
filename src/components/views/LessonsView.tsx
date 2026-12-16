import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FlaskConical,
  Lightbulb,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { PLANT_LESSONS } from '../../data/plantLessons';
import { ANIMAL_LESSONS } from '../../data/animalLessons';
import { TEXTBOOK_DIAGRAMS } from '../../data/activitiesAndDiagrams';
import { getAssistantById } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { DiagramLabel, LabId, LessonSectionId, TissueDomain } from '../../types/curriculum';
import { AssistantCompanion } from '../assistant/AssistantCompanion';
import { DiagramSVGRenderer } from '../diagrams/DiagramSVGRenderer';
import { LabPlantTissue } from '../three/LabPlantTissue';
import { LabSimpleCells } from '../three/LabSimpleCells';
import { LabMeristemGrowth } from '../three/LabMeristemGrowth';
import { LabVascularTransport } from '../three/LabVascularTransport';
import { LabHumanTissues } from '../three/LabHumanTissues';
import { LabMuscleComparison } from '../three/LabMuscleComparison';
import { LabNeuron } from '../three/LabNeuron';

interface LessonsViewProps {
  initialLessonId?: LessonSectionId;
  initialDomain?: TissueDomain;
  onOpenLab: (labId: LabId) => void;
  onOpenBavanLab?: (labId?: LabId) => void;
}

type GuideStage = 'intro' | 'concepts' | 'diagrams' | 'model3d' | 'check';

export const LessonsView: React.FC<LessonsViewProps> = ({
  initialLessonId,
  initialDomain,
  onOpenLab,
  onOpenBavanLab,
}) => {
  const allLessons = useMemo(() => [...PLANT_LESSONS, ...ANIMAL_LESSONS], []);
  const { state, completeLesson, completeLabTask, setLastOpenedTopic } = useProgress();
  const { playSfx, speak } = useAudioSystem();

  const [domainFilter, setDomainFilter] = useState<'all' | TissueDomain>(
    initialDomain ?? 'all'
  );
  const [activeId, setActiveId] = useState<LessonSectionId>(
    initialLessonId ?? allLessons[0].id
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const [guideStage, setGuideStage] = useState<GuideStage>('intro');
  const [highlightedSubIdx, setHighlightedSubIdx] = useState<number | null>(null);
  const [activeDiagramIdx, setActiveDiagramIdx] = useState(0);
  const [activeLabelId, setActiveLabelId] = useState<string | null>(null);
  const [showInline3D, setShowInline3D] = useState(false);
  const [mobileLessonListOpen, setMobileLessonListOpen] = useState(false);

  const conceptsRef = useRef<HTMLDivElement | null>(null);
  const diagramsRef = useRef<HTMLDivElement | null>(null);
  const model3dRef = useRef<HTMLDivElement | null>(null);
  const checkpointRef = useRef<HTMLDivElement | null>(null);

  const assistant = getAssistantById(state.selectedAssistant);

  const visibleLessons = allLessons.filter((l) =>
    domainFilter === 'all' ? true : l.domain === domainFilter
  );

  const activeLesson =
    allLessons.find((l) => l.id === activeId) ?? allLessons[0];
  const activeIdx = allLessons.findIndex((l) => l.id === activeLesson.id);
  const isCompleted = state.completedLessons.includes(activeLesson.id);

  // Remember where the student stopped
  useEffect(() => {
    setLastOpenedTopic(activeLesson.id);
  }, [activeLesson.id, setLastOpenedTopic]);

  const relatedDiagramObjs = useMemo(
    () =>
      TEXTBOOK_DIAGRAMS.filter((d) =>
        activeLesson.relatedFigures.includes(d.id)
      ),
    [activeLesson.relatedFigures]
  );

  const activeDiagram =
    relatedDiagramObjs[activeDiagramIdx] ?? relatedDiagramObjs[0] ?? null;

  const handleSelectLesson = (id: LessonSectionId) => {
    playSfx('select');
    setActiveId(id);
    setAnswers({});
    setSubmitted(false);
    setGuideStage('intro');
    setHighlightedSubIdx(null);
    setActiveDiagramIdx(0);
    setActiveLabelId(null);
    setShowInline3D(false);
    setMobileLessonListOpen(false);

    const chosen = allLessons.find((l) => l.id === id);
    if (chosen) {
      speak(
        `${assistant.lines.topicSelect(chosen.title)} ${chosen.summary}`,
        assistant.id
      );
    }
  };

  const handleNarrateLessonOverview = () => {
    playSfx('click');
    const studentLabel = state.studentName ? `, ${state.studentName}` : '';
    const firstSub = activeLesson.subsections[0];
    const introScript = `Lesson ${activeLesson.number}: ${activeLesson.title}${studentLabel}. ${activeLesson.summary} ${
      firstSub
        ? `Key concept from ${firstSub.heading}: ${firstSub.textbookFacts.slice(0, 2).join(' ')}`
        : ''
    }`;
    setGuideStage('concepts');
    setHighlightedSubIdx(0);
    speak(introScript, assistant.id);
  };

  const handleNarrateSubsection = (idx: number) => {
    playSfx('click');
    const sub = activeLesson.subsections[idx];
    if (!sub) return;
    setGuideStage('concepts');
    setHighlightedSubIdx(idx);
    const script = `${sub.heading}. ${sub.textbookFacts.join(' ')} ${
      sub.simpleClarification ? `In simpler words: ${sub.simpleClarification}` : ''
    }`;
    speak(script, assistant.id);
  };

  const handleWalkthroughDiagramLabel = (lbl: DiagramLabel) => {
    playSfx('click');
    setGuideStage('diagrams');
    setActiveLabelId(lbl.id);
    speak(`${lbl.label}. ${lbl.description}`, assistant.id);
  };

  const handleStepNextDiagramLabel = () => {
    if (!activeDiagram || activeDiagram.labels.length === 0) return;
    setGuideStage('diagrams');
    const currIdx = activeDiagram.labels.findIndex((l) => l.id === activeLabelId);
    const nextIdx = (currIdx + 1) % activeDiagram.labels.length;
    const nextLbl = activeDiagram.labels[nextIdx];
    handleWalkthroughDiagramLabel(nextLbl);
  };

  const handleJumpStage = (stage: GuideStage) => {
    playSfx('click');
    setGuideStage(stage);
    if (stage === 'intro') {
      handleNarrateLessonOverview();
    } else if (stage === 'concepts') {
      setHighlightedSubIdx(0);
      conceptsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (stage === 'diagrams') {
      diagramsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (activeDiagram?.labels[0]) {
        handleWalkthroughDiagramLabel(activeDiagram.labels[0]);
      }
    } else if (stage === 'model3d') {
      setShowInline3D(true);
      setTimeout(() => {
        model3dRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      speak(
        `Let us inspect the interactive 3D specimen for ${activeLesson.title}. Drag to rotate and tap labels to explore.`,
        assistant.id
      );
    } else if (stage === 'check') {
      checkpointRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      speak(
        `Time for your mastery checkpoint on ${activeLesson.title}. Answer carefully to earn 40 XP!`,
        assistant.id
      );
    }
  };

  const handleSubmitCheckpoint = () => {
    setSubmitted(true);
    const allCorrect = activeLesson.checkpoint.every(
      (q) => answers[q.id] === q.correctIndex
    );
    if (allCorrect) {
      playSfx('achievement');
      completeLesson(activeLesson.id);
      speak(assistant.lines.correctAnswer, assistant.id);
    } else {
      playSfx('wrong');
      speak(assistant.lines.wrongAnswer, assistant.id);
    }
  };

  const renderInline3DModel = (labId: LabId) => {
    switch (labId) {
      case 'plant-cell-lab':
        return (
          <LabPlantTissue
            onTaskComplete={() => completeLabTask('plant-cell-lab')}
            onOpenSimpleCells={() => onOpenLab('simple-cells-lab')}
          />
        );
      case 'simple-cells-lab':
        return (
          <LabSimpleCells
            initialFocus={
              activeLesson.id === 'parenchyma'
                ? 'parenchyma'
                : activeLesson.id === 'collenchyma'
                ? 'collenchyma'
                : activeLesson.id === 'sclerenchyma'
                ? 'sclerenchyma'
                : 'compare'
            }
            onTaskComplete={() => completeLabTask('simple-cells-lab')}
          />
        );
      case 'meristem-growth-lab':
        return (
          <LabMeristemGrowth
            onTaskComplete={() => completeLabTask('meristem-growth-lab')}
          />
        );
      case 'vascular-transport-lab':
        return (
          <LabVascularTransport
            onTaskComplete={() => completeLabTask('vascular-transport-lab')}
          />
        );
      case 'human-tissue-lab':
        return (
          <LabHumanTissues
            onTaskComplete={() => completeLabTask('human-tissue-lab')}
          />
        );
      case 'muscle-lab':
        return (
          <LabMuscleComparison
            onTaskComplete={() => completeLabTask('muscle-lab')}
          />
        );
      case 'neuron-lab':
        return (
          <LabNeuron onTaskComplete={() => completeLabTask('neuron-lab')} />
        );
    }
  };

  const assistantGuidanceMessage = useMemo(() => {
    const namePart = state.studentName ? `, ${state.studentName}` : '';
    switch (guideStage) {
      case 'concepts':
        return highlightedSubIdx !== null && activeLesson.subsections[highlightedSubIdx]
          ? `Focusing on "${activeLesson.subsections[highlightedSubIdx].heading}"${namePart}. Tap "Listen" beside any subsection to hear its textbook facts and simpler explanation.`
          : `Here are the complete textbook facts for ${activeLesson.title}${namePart}.`;
      case 'diagrams':
        return activeDiagram
          ? `Inspecting ${activeDiagram.figureNumber}: ${activeDiagram.title}. Click any label pin or tap "Next Label Walkthrough" to hear each part explained.`
          : `Review the textbook structure notes below${namePart}.`;
      case 'model3d':
        return `Rotate, zoom, and tap structures on the live 3D model for ${activeLesson.title}${namePart}!`;
      case 'check':
        return `Verify your mastery of ${activeLesson.title}${namePart}. Answer every question accurately to unlock +40 XP.`;
      case 'intro':
      default:
        return `Ready to master Lesson ${activeLesson.number}: ${activeLesson.title}${namePart}? ${activeLesson.summary}`;
    }
  }, [activeDiagram, activeLesson, guideStage, highlightedSubIdx, state.studentName]);

  return (
    <div className="space-y-6">
      {/* Header & Domain Filter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-slate-400">
            Chapter 01: Living Tissues · Completed {state.completedLessons.length}/21 Lessons
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            AI-Guided Textbook Curriculum
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-white/10 self-start overflow-x-auto max-w-full">
          {(['all', 'plant', 'animal'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                playSfx('click');
                setDomainFilter(tab);
              }}
              className={`min-h-[40px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                domainFilter === tab
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab === 'all'
                ? 'All 21 Lessons'
                : tab === 'plant'
                ? 'Plant (1–10)'
                : 'Animal (11–21)'}
            </button>
          ))}
        </div>
      </div>

      {/* Shared AI Assistant Companion Bar */}
      <AssistantCompanion
        message={assistantGuidanceMessage}
        speechLabel="Narrate Lesson"
        onSpeakClick={handleNarrateLessonOverview}
      />

      {/* Guided Teaching Stage Navigation Strip */}
      <div className="flex items-center gap-2 p-2 rounded-xl bg-[#0a1020] border border-white/10 overflow-x-auto">
        {(
          [
            { id: 'intro', label: '1. Topic Intro' },
            { id: 'concepts', label: '2. Textbook Facts & Voice' },
            ...(relatedDiagramObjs.length > 0
              ? [{ id: 'diagrams' as GuideStage, label: '3. Diagram Walkthrough' }]
              : []),
            ...(activeLesson.relatedLab
              ? [{ id: 'model3d' as GuideStage, label: '4. Live 3D Specimen' }]
              : []),
            { id: 'check', label: '5. Mastery Check (+40 XP)' },
          ] as { id: GuideStage; label: string }[]
        ).map((stage) => (
          <button
            key={stage.id}
            type="button"
            onClick={() => handleJumpStage(stage.id)}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              guideStage === stage.id
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:text-white border border-white/10'
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Mobile Collapsible Curriculum Switcher */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setMobileLessonListOpen((v) => !v);
            }}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#0a1020] border border-cyan-400/40 flex items-center justify-between gap-3 text-left cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-mono-num text-cyan-400">
                Lesson {String(activeLesson.number).padStart(2, '0')} of 21 · Tap to switch
              </div>
              <div className="text-sm font-bold text-white truncate">{activeLesson.title}</div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-slate-300 shrink-0 transition-transform ${
                mobileLessonListOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Curriculum Sidebar */}
        <aside
          className={`${
            mobileLessonListOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-4 space-y-2 max-h-[420px] lg:max-h-[720px] overflow-y-auto pr-1`}
        >
          {visibleLessons.map((lesson) => {
            const done = state.completedLessons.includes(lesson.id);
            const active = lesson.id === activeLesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectLesson(lesson.id)}
                className={`w-full min-h-[48px] text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 border-emerald-400/60 text-white'
                    : 'bg-[#0a1020] border-white/10 text-slate-300 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-num text-cyan-400">
                    {String(lesson.number).padStart(2, '0')} ·{' '}
                    {lesson.domain === 'plant' ? 'Plant' : 'Animal'}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    {lesson.textbookPages}
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </span>
                </div>
                <div className="text-sm font-medium mt-0.5">{lesson.title}</div>
              </button>
            );
          })}
        </aside>

        {/* Lesson Content Stage */}
        <div className="lg:col-span-8 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLesson.id}
              initial={state.reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={state.reducedMotion ? {} : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0a1020] border border-white/10 rounded-xl p-5 sm:p-6 space-y-6"
            >
              {/* Lesson Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs text-slate-400">
                    Lesson {activeLesson.number} of 21 ·{' '}
                    {activeLesson.domain === 'plant' ? 'Plant Tissues' : 'Animal Tissues'} ·{' '}
                    {activeLesson.textbookPages}
                  </div>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {activeLesson.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {activeLesson.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeLesson.relatedLab && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('select');
                        setShowInline3D((v) => !v);
                        setGuideStage('model3d');
                      }}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Box className="w-4 h-4" />
                      {showInline3D ? 'Hide Embedded 3D' : 'Inspect 3D Model Here'}
                    </button>
                  )}

                  {onOpenBavanLab && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('door');
                        onOpenBavanLab(activeLesson.relatedLab);
                      }}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-violet-500/15 border border-violet-400/40 text-violet-200 hover:bg-violet-500/25 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FlaskConical className="w-4 h-4" />
                      Open BAVAN LAB
                    </button>
                  )}
                </div>
              </div>

              {/* Embedded Interactive 3D Stage (Inside Lesson) */}
              {showInline3D && activeLesson.relatedLab && (
                <div
                  ref={model3dRef}
                  className="rounded-xl border border-cyan-400/35 bg-[#050811] p-3.5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                      <Sparkles className="w-4 h-4" />
                      Interactive 3D Model Stage · {activeLesson.title}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click');
                        onOpenLab(activeLesson.relatedLab!);
                      }}
                      className="text-xs text-emerald-300 hover:underline cursor-pointer"
                    >
                      Open in Full 3D Labs Hub
                    </button>
                  </div>
                  {renderInline3DModel(activeLesson.relatedLab)}
                </div>
              )}

              {/* Subsections — 100% of Textbook Facts Preserved */}
              <div ref={conceptsRef} className="space-y-6">
                {activeLesson.subsections.map((sub, idx) => {
                  const isHighlighted = highlightedSubIdx === idx;
                  return (
                    <section
                      key={idx}
                      className={`space-y-3 rounded-xl transition-colors ${
                        isHighlighted
                          ? 'p-3 -m-3 bg-cyan-500/5 border border-cyan-400/30'
                          : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base sm:text-lg font-semibold text-emerald-300">
                          {sub.heading}
                        </h4>
                        <button
                          type="button"
                          onClick={() => handleNarrateSubsection(idx)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 border border-white/15 text-cyan-300 hover:border-cyan-400/50 cursor-pointer whitespace-nowrap"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Narrate Section
                        </button>
                      </div>

                      {/* Authoritative Textbook Facts */}
                      <div className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                          <BookOpen className="w-3.5 h-3.5" />
                          Textbook Facts (Authoritative Syllabus)
                        </div>
                        <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
                          {sub.textbookFacts.map((fact, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <span className="text-emerald-400 mt-1">•</span>
                              <span>{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Separate Plain-Language Clarification */}
                      {sub.simpleClarification && (
                        <div className="p-4 rounded-xl bg-violet-950/25 border border-violet-500/25 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                            <Lightbulb className="w-3.5 h-3.5" />
                            Simpler Explanation (Study Aid)
                          </div>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {sub.simpleClarification}
                          </p>
                        </div>
                      )}

                      {/* Examples */}
                      {sub.examples && sub.examples.length > 0 && (
                        <div className="p-3.5 rounded-xl bg-slate-900/50 border border-white/10">
                          <div className="text-xs font-semibold text-amber-300 mb-1.5">
                            Textbook Examples
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300">
                            {sub.examples.map((ex, eIdx) => (
                              <li key={eIdx}>• {ex}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Key Terms */}
                      {sub.keyTerms && sub.keyTerms.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {sub.keyTerms.map((kt, kIdx) => (
                            <div
                              key={kIdx}
                              className="p-3 rounded-lg bg-slate-900/60 border border-white/10"
                            >
                              <div className="text-xs font-semibold text-emerald-300">
                                {kt.term}
                              </div>
                              <div className="text-xs text-slate-300 mt-1">{kt.meaning}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Comparison Table */}
                      {sub.comparisonTable && (
                        <div className="overflow-x-auto rounded-xl border border-white/10">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-slate-900 text-cyan-300">
                              <tr>
                                {sub.comparisonTable.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="p-3 font-semibold border-b border-white/10"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10 bg-[#070b16]">
                              {sub.comparisonTable.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-900/50">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`p-3 align-top ${
                                        cIdx === 0 ? 'font-medium text-white' : 'text-slate-300'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Related Textbook Diagrams with Interactive Label Walkthrough */}
              {activeDiagram && (
                <div ref={diagramsRef} className="pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                      <Compass className="w-4 h-4" />
                      {activeDiagram.figureNumber} — {activeDiagram.title}
                    </h4>

                    <div className="flex flex-wrap items-center gap-2">
                      {relatedDiagramObjs.length > 1 && (
                        <div className="flex items-center gap-1">
                          {relatedDiagramObjs.map((d, dIdx) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                playSfx('click');
                                setActiveDiagramIdx(dIdx);
                                setActiveLabelId(d.labels[0]?.id ?? null);
                              }}
                              className={`px-2 py-1 rounded text-[11px] font-medium cursor-pointer ${
                                activeDiagram.id === d.id
                                  ? 'bg-cyan-500 text-slate-950'
                                  : 'bg-slate-900 text-slate-300 border border-white/10'
                              }`}
                            >
                              {d.figureNumber}
                            </button>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={handleStepNextDiagramLabel}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25 cursor-pointer whitespace-nowrap"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Walk Through Labels
                      </button>
                    </div>
                  </div>

                  <DiagramSVGRenderer
                    diagram={activeDiagram}
                    showLabels
                    compact
                    highlightedLabelId={activeLabelId}
                    onSelectLabel={handleWalkthroughDiagramLabel}
                  />
                </div>
              )}

              {/* End-of-Lesson Verified Mastery Checkpoint */}
              <div ref={checkpointRef} className="pt-5 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      Mastery Checkpoint (+40 XP)
                    </h4>
                    <p className="text-xs text-slate-400">
                      Answer all checkpoint questions accurately to mark this lesson complete.
                    </p>
                  </div>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      Mastered
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {activeLesson.checkpoint.map((q, qIdx) => {
                    const chosen = answers[q.id];
                    const isRight = chosen === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-slate-900/70 border border-white/10 space-y-2.5"
                      >
                        <div className="text-sm font-medium text-white">
                          {qIdx + 1}. {q.question}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = chosen === oIdx;
                            let style =
                              'bg-slate-950/70 border-white/10 text-slate-300 hover:bg-slate-800';
                            if (submitted) {
                              if (oIdx === q.correctIndex) {
                                style = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                              } else if (selected) {
                                style = 'bg-rose-500/20 border-rose-400 text-rose-200';
                              }
                            } else if (selected) {
                              style = 'bg-cyan-500/20 border-cyan-400 text-white';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => {
                                  playSfx('click');
                                  setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                                  setSubmitted(false);
                                }}
                                className={`text-left p-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {submitted && (
                          <div
                            className={`text-xs pt-1 ${
                              isRight ? 'text-emerald-300' : 'text-amber-300'
                            }`}
                          >
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleSubmitCheckpoint}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
                  >
                    Verify Answers &amp; Complete Lesson
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeIdx <= 0}
                      onClick={() =>
                        activeIdx > 0 && handleSelectLesson(allLessons[activeIdx - 1].id)
                      }
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-300 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={activeIdx >= allLessons.length - 1}
                      onClick={() =>
                        activeIdx < allLessons.length - 1 &&
                        handleSelectLesson(allLessons[activeIdx + 1].id)
                      }
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-300 disabled:opacity-40 cursor-pointer"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
