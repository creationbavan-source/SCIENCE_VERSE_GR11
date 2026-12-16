import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PLANT_LESSONS } from '../data/plantLessons';
import { ANIMAL_LESSONS } from '../data/animalLessons';
import { BADGE_DEFINITIONS } from '../data/examAndRevisionData';
import {
  AssistantId,
  BavanLabStationId,
  ExamAttemptReport,
  LabId,
  LessonSectionId,
  MistakeRecord,
  PerformanceMode,
  SubjectId,
} from '../types/curriculum';

export const ALL_LESSONS = [...PLANT_LESSONS, ...ANIMAL_LESSONS];

interface DailyChallengeState {
  dateKey: string;
  completedIds: string[];
}

interface ProgressState {
  studentName: string;
  selectedAssistant: AssistantId | null;
  onboardingCompleted: boolean;
  selectedSubject: SubjectId | null;
  learningMode: 'sequential' | 'topic';
  lastOpenedTopic: LessonSectionId;
  completedBavanLabStations: BavanLabStationId[];
  reducedMotion: boolean;
  xp: number;
  completedLessons: LessonSectionId[];
  completedLabs: LabId[];
  completedActivities: string[];
  completedAssignments: string[];
  microscopeSolvedIds: string[];
  examAnsweredIds: string[];
  examCorrectIds: string[];
  topicStats: Record<string, { attempts: number; correct: number }>;
  mistakes: MistakeRecord[];
  examReports: ExamAttemptReport[];
  flashcardConfidence: Record<string, 'again' | 'good' | 'easy'>;
  earnedBadges: string[];
  dailyChallenge: DailyChallengeState;
  performanceMode: PerformanceMode;
}

const STORAGE_KEY = 'bioverse_3d_grade11_ch1_v1';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_STATE: ProgressState = {
  studentName: '',
  selectedAssistant: null,
  onboardingCompleted: false,
  selectedSubject: null,
  learningMode: 'sequential',
  lastOpenedTopic: 'tissue-definition',
  completedBavanLabStations: [],
  reducedMotion: false,
  xp: 0,
  completedLessons: [],
  completedLabs: [],
  completedActivities: [],
  completedAssignments: [],
  microscopeSolvedIds: [],
  examAnsweredIds: [],
  examCorrectIds: [],
  topicStats: {},
  mistakes: [],
  examReports: [],
  flashcardConfidence: {},
  earnedBadges: [],
  dailyChallenge: { dateKey: getTodayKey(), completedIds: [] },
  performanceMode: 'auto',
};

interface ProgressContextValue {
  state: ProgressState;
  level: number;
  levelTitle: string;
  nextLevelXp: number;
  chapterMasteryPercent: number;
  examReadinessScore: number;
  unlockedLabs: LabId[];
  isLabUnlocked: (labId: LabId) => boolean;
  setStudentName: (name: string) => void;
  setSelectedAssistant: (assistantId: AssistantId) => void;
  completeOnboarding: () => void;
  setSelectedSubject: (subject: SubjectId) => void;
  setLearningMode: (mode: 'sequential' | 'topic') => void;
  setLastOpenedTopic: (topicId: LessonSectionId) => void;
  completeBavanLabStation: (stationId: BavanLabStationId) => void;
  setReducedMotion: (reduced: boolean) => void;
  completeLesson: (lessonId: LessonSectionId) => void;
  completeLabTask: (labId: LabId) => void;
  completeActivity: (activityId: string) => void;
  completeAssignment: (assignmentId: string) => void;
  solveMicroscopeSpecimen: (specimenId: string) => void;
  recordExamAttempt: (params: {
    questionId: string;
    topicId: LessonSectionId;
    topicLabel: string;
    prompt: string;
    isCorrect: boolean;
    userAnswer: string;
    correctAnswer: string;
    marks: number;
    explanation?: string;
    textbookRef?: string;
    sourceLabel?: string;
  }) => void;
  saveExamReport: (report: ExamAttemptReport, bonusXp?: number) => void;
  updateReportWrittenMarks: (
    reportId: string,
    questionId: string,
    earnedMarks: number,
    checkedCriteriaIds: string[]
  ) => void;
  rateFlashcard: (cardId: string, rating: 'again' | 'good' | 'easy') => void;
  completeDailyChallengeItem: (challengeId: string, xpReward: number) => void;
  clearMistake: (questionId: string) => void;
  setPerformanceMode: (mode: PerformanceMode) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const LEVEL_TITLES = [
  'Lab Apprentice',
  'Microscopy Cadet',
  'Histology Analyst',
  'Botanical Researcher',
  'Cellular Specialist',
  'Senior Bio-Scientist',
  'Master of Living Tissues',
];

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      const today = getTodayKey();
      return {
        ...DEFAULT_STATE,
        ...parsed,
        dailyChallenge:
          parsed.dailyChallenge?.dateKey === today
            ? parsed.dailyChallenge
            : { dateKey: today, completedIds: [] },
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  // Evaluate automatic badge unlocks whenever state updates
  const evaluateBadges = (draft: ProgressState): ProgressState => {
    const newBadges = new Set(draft.earnedBadges);
    let bonusXp = 0;

    const grant = (id: string) => {
      if (!newBadges.has(id)) {
        newBadges.add(id);
        const def = BADGE_DEFINITIONS.find((b) => b.id === id);
        if (def) bonusXp += def.xpBonus;
      }
    };

    if (draft.completedLessons.length >= 1) grant('badge-first-checkpoint');
    if (PLANT_LESSONS.every((l) => draft.completedLessons.includes(l.id))) {
      grant('badge-botanist');
    }
    if (ANIMAL_LESSONS.every((l) => draft.completedLessons.includes(l.id))) {
      grant('badge-zoologist');
    }
    if (draft.microscopeSolvedIds.length >= 4) grant('badge-microscopist');
    if (draft.completedLabs.length >= 3) grant('badge-3d-explorer');
    if (draft.completedActivities.length >= 3 && draft.completedAssignments.length >= 2) {
      grant('badge-practical');
    }
    if (
      draft.examAnsweredIds.length >= 5 &&
      draft.examCorrectIds.length / Math.max(1, draft.examAnsweredIds.length) >= 0.8
    ) {
      grant('badge-exam-ace');
    }

    if (bonusXp === 0 && newBadges.size === draft.earnedBadges.length) {
      return draft;
    }

    return {
      ...draft,
      xp: draft.xp + bonusXp,
      earnedBadges: Array.from(newBadges),
    };
  };

  const completeLesson = (lessonId: LessonSectionId) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 40,
        completedLessons: [...prev.completedLessons, lessonId],
      });
    });
  };

  const completeLabTask = (labId: LabId) => {
    setState((prev) => {
      if (prev.completedLabs.includes(labId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 60,
        completedLabs: [...prev.completedLabs, labId],
      });
    });
  };

  const completeActivity = (activityId: string) => {
    setState((prev) => {
      if (prev.completedActivities.includes(activityId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 45,
        completedActivities: [...prev.completedActivities, activityId],
      });
    });
  };

  const completeAssignment = (assignmentId: string) => {
    setState((prev) => {
      if (prev.completedAssignments.includes(assignmentId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 55,
        completedAssignments: [...prev.completedAssignments, assignmentId],
      });
    });
  };

  const solveMicroscopeSpecimen = (specimenId: string) => {
    setState((prev) => {
      if (prev.microscopeSolvedIds.includes(specimenId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 35,
        microscopeSolvedIds: [...prev.microscopeSolvedIds, specimenId],
      });
    });
  };

  const recordExamAttempt: ProgressContextValue['recordExamAttempt'] = ({
    questionId,
    topicId,
    topicLabel,
    prompt,
    isCorrect,
    userAnswer,
    correctAnswer,
    marks,
    explanation,
    textbookRef,
    sourceLabel,
  }) => {
    setState((prev) => {
      const firstTimeCorrect = isCorrect && !prev.examCorrectIds.includes(questionId);
      const answered = prev.examAnsweredIds.includes(questionId)
        ? prev.examAnsweredIds
        : [...prev.examAnsweredIds, questionId];
      const correct = firstTimeCorrect
        ? [...prev.examCorrectIds, questionId]
        : prev.examCorrectIds;

      const prevTopic = prev.topicStats[topicId] ?? { attempts: 0, correct: 0 };
      const updatedTopicStats = {
        ...prev.topicStats,
        [topicId]: {
          attempts: prevTopic.attempts + 1,
          correct: prevTopic.correct + (isCorrect ? 1 : 0),
        },
      };

      const filteredMistakes = prev.mistakes.filter((m) => m.questionId !== questionId);
      const updatedMistakes = isCorrect
        ? filteredMistakes
        : [
            {
              questionId,
              topicId,
              prompt,
              userAnswer,
              correctAnswer,
              topicLabel,
              explanation,
              textbookRef,
              sourceLabel,
              timestamp: Date.now(),
            },
            ...filteredMistakes,
          ].slice(0, 40);

      return evaluateBadges({
        ...prev,
        xp: prev.xp + (firstTimeCorrect ? marks * 20 : isCorrect ? 5 : 2),
        examAnsweredIds: answered,
        examCorrectIds: correct,
        topicStats: updatedTopicStats,
        mistakes: updatedMistakes,
      });
    });
  };

  const computeGrade = (pct: number): ExamAttemptReport['grade'] => {
    if (pct >= 75) return 'A';
    if (pct >= 65) return 'B';
    if (pct >= 55) return 'C';
    if (pct >= 35) return 'S';
    return 'W';
  };

  const saveExamReport = (report: ExamAttemptReport, bonusXp = 80) => {
    setState((prev) => {
      const updatedTopicStats = { ...prev.topicStats };
      for (const item of report.itemResults) {
        if (!item.isObjective) continue;
        const cur = updatedTopicStats[item.topicId] ?? { attempts: 0, correct: 0 };
        updatedTopicStats[item.topicId] = {
          attempts: cur.attempts + 1,
          correct: cur.correct + (item.earnedMarks === item.maxMarks ? 1 : 0),
        };
      }
      return evaluateBadges({
        ...prev,
        xp: prev.xp + bonusXp,
        topicStats: updatedTopicStats,
        examReports: [report, ...(prev.examReports ?? [])].slice(0, 10),
      });
    });
  };

  const updateReportWrittenMarks = (
    reportId: string,
    questionId: string,
    earnedMarks: number,
    checkedCriteriaIds: string[]
  ) => {
    setState((prev) => {
      const reports = prev.examReports ?? [];
      const updatedReports = reports.map((rep) => {
        if (rep.id !== reportId) return rep;
        const nextItems = rep.itemResults.map((it) =>
          it.questionId === questionId
            ? {
                ...it,
                earnedMarks: Math.min(it.maxMarks, Math.max(0, earnedMarks)),
                writtenAssessed: true,
                checkedCriteriaIds,
              }
            : it
        );
        const writtenScore = nextItems
          .filter((it) => !it.isObjective)
          .reduce((sum, it) => sum + it.earnedMarks, 0);
        const totalScore = rep.autoObjectiveScore + writtenScore;
        const pct = Math.round((totalScore / Math.max(1, rep.maxScore)) * 100);
        return {
          ...rep,
          writtenAssessedScore: writtenScore,
          totalScore,
          grade: computeGrade(pct),
          itemResults: nextItems,
        };
      });
      return {
        ...prev,
        examReports: updatedReports,
      };
    });
  };

  const rateFlashcard = (cardId: string, rating: 'again' | 'good' | 'easy') => {
    setState((prev) => ({
      ...prev,
      xp: prev.xp + (prev.flashcardConfidence[cardId] ? 2 : 10),
      flashcardConfidence: {
        ...prev.flashcardConfidence,
        [cardId]: rating,
      },
    }));
  };

  const completeDailyChallengeItem = (challengeId: string, xpReward: number) => {
    setState((prev) => {
      const today = getTodayKey();
      const baseIds =
        prev.dailyChallenge.dateKey === today ? prev.dailyChallenge.completedIds : [];
      if (baseIds.includes(challengeId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + xpReward,
        dailyChallenge: {
          dateKey: today,
          completedIds: [...baseIds, challengeId],
        },
      });
    });
  };

  const clearMistake = (questionId: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.questionId !== questionId),
    }));
  };

  const setStudentName = (name: string) => {
    setState((prev) => ({ ...prev, studentName: name.trim() }));
  };

  const setSelectedAssistant = (assistantId: AssistantId) => {
    setState((prev) => ({ ...prev, selectedAssistant: assistantId }));
  };

  const completeOnboarding = () => {
    setState((prev) => ({ ...prev, onboardingCompleted: true }));
  };

  const setSelectedSubject = (subject: SubjectId) => {
    setState((prev) => ({ ...prev, selectedSubject: subject }));
  };

  const setLearningMode = (mode: 'sequential' | 'topic') => {
    setState((prev) => ({ ...prev, learningMode: mode }));
  };

  const setLastOpenedTopic = (topicId: LessonSectionId) => {
    setState((prev) =>
      prev.lastOpenedTopic === topicId ? prev : { ...prev, lastOpenedTopic: topicId }
    );
  };

  const completeBavanLabStation = (stationId: BavanLabStationId) => {
    setState((prev) => {
      if ((prev.completedBavanLabStations ?? []).includes(stationId)) return prev;
      return evaluateBadges({
        ...prev,
        xp: prev.xp + 50,
        completedBavanLabStations: [...(prev.completedBavanLabStations ?? []), stationId],
      });
    });
  };

  const setReducedMotion = (reduced: boolean) => {
    setState((prev) => ({ ...prev, reducedMotion: reduced }));
  };

  const setPerformanceMode = (mode: PerformanceMode) => {
    setState((prev) => ({ ...prev, performanceMode: mode }));
  };

  const resetProgress = () => {
    setState({ ...DEFAULT_STATE, dailyChallenge: { dateKey: getTodayKey(), completedIds: [] } });
  };

  const level = Math.floor(state.xp / 200) + 1;
  const levelTitle = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
  const nextLevelXp = level * 200;

  // Weighted mastery: 50% lessons (21), 20% 3D labs (7), 15% activities/assignments (5), 15% microscope (6)
  const chapterMasteryPercent = useMemo(() => {
    const lessonPart = (state.completedLessons.length / 21) * 50;
    const labPart = (Math.min(state.completedLabs.length, 7) / 7) * 20;
    const pracPart =
      ((state.completedActivities.length + state.completedAssignments.length) / 5) * 15;
    const scopePart = (Math.min(state.microscopeSolvedIds.length, 6) / 6) * 15;
    return Math.min(100, Math.round(lessonPart + labPart + pracPart + scopePart));
  }, [state]);

  const examReadinessScore = useMemo(() => {
    const masteryWeight = chapterMasteryPercent * 0.45;
    const accuracy =
      state.examAnsweredIds.length > 0
        ? state.examCorrectIds.length / state.examAnsweredIds.length
        : 0;
    const coverage = Math.min(1, state.examCorrectIds.length / 15);
    return Math.min(100, Math.round(masteryWeight + accuracy * 30 + coverage * 25));
  }, [chapterMasteryPercent, state.examAnsweredIds.length, state.examCorrectIds.length]);

  const unlockedLabs: LabId[] = useMemo(
    () => [
      'plant-cell-lab',
      'simple-cells-lab',
      'meristem-growth-lab',
      'vascular-transport-lab',
      'human-tissue-lab',
      'muscle-lab',
      'neuron-lab',
    ],
    []
  );

  const isLabUnlocked = (labId: LabId) => unlockedLabs.includes(labId);

  return (
    <ProgressContext.Provider
      value={{
        state,
        level,
        levelTitle,
        nextLevelXp,
        chapterMasteryPercent,
        examReadinessScore,
        unlockedLabs,
        isLabUnlocked,
        setStudentName,
        setSelectedAssistant,
        completeOnboarding,
        setSelectedSubject,
        setLearningMode,
        setLastOpenedTopic,
        completeBavanLabStation,
        setReducedMotion,
        completeLesson,
        completeLabTask,
        completeActivity,
        completeAssignment,
        solveMicroscopeSpecimen,
        recordExamAttempt,
        saveExamReport,
        updateReportWrittenMarks,
        rateFlashcard,
        completeDailyChallengeItem,
        clearMistake,
        setPerformanceMode,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
