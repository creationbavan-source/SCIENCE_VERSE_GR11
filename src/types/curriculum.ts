export type TissueDomain = 'plant' | 'animal';

export type LessonSectionId =
  | 'tissue-definition'
  | 'plant-classification'
  | 'meristematic-tissues'
  | 'permanent-tissues'
  | 'parenchyma'
  | 'collenchyma'
  | 'sclerenchyma'
  | 'xylem'
  | 'phloem'
  | 'xylem-vs-phloem'
  | 'animal-overview'
  | 'epithelial-tissue'
  | 'connective-tissue'
  | 'blood-tissue'
  | 'muscle-overview'
  | 'smooth-muscle'
  | 'skeletal-muscle'
  | 'cardiac-muscle'
  | 'muscle-comparison'
  | 'nervous-tissue'
  | 'neuron-types';

export interface LessonSubsection {
  heading: string;
  textbookFacts: string[];
  simpleClarification?: string;
  examples?: string[];
  keyTerms?: { term: string; meaning: string }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LessonCheckpointQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: LessonSectionId;
  number: number;
  domain: TissueDomain;
  title: string;
  textbookPages: string;
  summary: string;
  relatedFigures: string[];
  relatedLab?: LabId;
  subsections: LessonSubsection[];
  checkpoint: LessonCheckpointQuestion[];
}

export type LabId =
  | 'plant-cell-lab'
  | 'simple-cells-lab'
  | 'meristem-growth-lab'
  | 'vascular-transport-lab'
  | 'human-tissue-lab'
  | 'muscle-lab'
  | 'neuron-lab';

export interface DiagramLabel {
  id: string;
  label: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  description: string;
}

export interface TextbookDiagram {
  id: string; // e.g., "fig-1-1"
  figureNumber: string; // e.g., "Figure 1.1"
  title: string;
  domain: TissueDomain | 'general';
  pageRef: string;
  explanation: string;
  identificationPoints: string[];
  labels: DiagramLabel[];
  examQuestion: {
    prompt: string;
    answer: string;
    marks: number;
  };
}

export interface ActivityItem {
  id: string;
  code: string; // e.g., "Activity 1.1"
  title: string;
  objective: string;
  materials: string[];
  method: string[];
  expectedObservations: string[];
  conclusion: string;
  relatedFigure: string;
  interactiveCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface AssignmentItem {
  id: string;
  code: string;
  title: string;
  prompt: string;
  headers: string[];
  rowFeatures: string[];
  modelRows: { feature: string; values: string[] }[];
  markingPoints: string[];
}

export type QuestionCategory =
  | 'mcq'
  | 'true_false'
  | 'fill_blank'
  | 'match'
  | 'identify_tissue'
  | 'label_diagram'
  | 'short_answer'
  | 'compare_contrast'
  | 'structured_exam';

export type QuestionDifficulty = 'Foundation' | 'Standard' | 'O/L Challenge';

export interface ExamQuestion {
  id: string;
  category: QuestionCategory;
  isTextbookExercise: boolean;
  textbookRef: string;
  sourceNote?: string;
  topicId: LessonSectionId;
  topicLabel: string;
  marks: number;
  difficulty: QuestionDifficulty;
  prompt: string;
  // For MCQ / Identify / True-False
  options?: string[];
  correctIndex?: number;
  // For Fill in the blank
  acceptedAnswers?: string[];
  // For Match the following
  matchPairs?: { left: string; right: string }[];
  // For Label diagram
  diagramId?: string;
  targetLabelId?: string;
  // For written / structured
  modelAnswer: string;
  markingScheme?: string[];
  explanation: string;
}

export interface MarkingCriterion {
  id: string;
  label: string;
  marks: number;
}

export type PracticeExamSection =
  | 'part_1_mcq'
  | 'part_1_fill'
  | 'part_1_match'
  | 'part_2_short'
  | 'part_2_compare'
  | 'part_2_diagram'
  | 'part_2_structured';

export interface PracticeExamItem {
  paperOrder: number;
  section: PracticeExamSection;
  sectionTitle: string;
  marks: number;
  criteria?: MarkingCriterion[];
  question: ExamQuestion;
}

export interface ExamAttemptItemResult {
  questionId: string;
  paperOrder: number;
  sectionTitle: string;
  topicId: LessonSectionId;
  topicLabel: string;
  isObjective: boolean;
  isTextbookExercise: boolean;
  sourceLabel: string;
  maxMarks: number;
  earnedMarks: number;
  writtenAssessed: boolean;
  userAnswer: string;
  checkedCriteriaIds?: string[];
}

export interface ExamAttemptReport {
  id: string;
  completedAt: number;
  durationSeconds: number;
  timeLimitSeconds: number;
  autoObjectiveScore: number;
  autoObjectiveMax: number;
  writtenAssessedScore: number;
  writtenMax: number;
  totalScore: number;
  maxScore: number;
  grade: 'A' | 'B' | 'C' | 'S' | 'W';
  itemResults: ExamAttemptItemResult[];
}

export interface FlashcardItem {
  id: string;
  category: 'definition' | 'function' | 'location' | 'difference';
  topicId: LessonSectionId;
  front: string;
  back: string;
  textbookCue: string;
}

export interface GlossaryEntry {
  term: string;
  category: 'General' | 'Plant Tissues' | 'Animal Tissues';
  definition: string;
  textbookContext: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  iconName: string;
}

export type PerformanceMode = 'auto' | '3d' | '2d';

export interface MistakeRecord {
  questionId: string;
  topicId?: LessonSectionId;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  topicLabel: string;
  explanation?: string;
  textbookRef?: string;
  sourceLabel?: string;
  timestamp: number;
}

export type AssistantId = 'gojo' | 'naruto' | 'obito' | 'luffy' | 'doraemon';

export type SubjectId = 'science';

export type JourneyStage =
  | 'identity'
  | 'assistant'
  | 'welcome'
  | 'subjects'
  | 'chapters'
  | 'topics'
  | 'learning'
  | 'bavan-lab'
  | 'overview'
  | 'microscope'
  | 'diagrams'
  | 'activities'
  | 'revision'
  | 'exam';

export type BavanLabStationId =
  | 'microscope-lab'
  | 'plant-cell-lab'
  | 'meristem-lab'
  | 'parenchyma-lab'
  | 'collenchyma-lab'
  | 'sclerenchyma-lab'
  | 'xylem-phloem-lab'
  | 'blood-lab'
  | 'muscle-lab'
  | 'neuron-lab';

