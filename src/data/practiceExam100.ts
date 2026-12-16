import { ExamQuestion, PracticeExamItem } from '../types/curriculum';
import { EXAM_QUESTIONS } from './examAndRevisionData';

const qById = (id: string): ExamQuestion => {
  const found = EXAM_QUESTIONS.find((q) => q.id === id);
  if (!found) {
    throw new Error(`Missing question ${id} in EXAM_QUESTIONS`);
  }
  return found;
};

// Complete 100-Mark Chapter 01 Practice Examination
// Part I (Objective, Auto-Graded): 20 × 1 + 5 × 2 + 2 × 5 = 40 Marks
// Part II (Written / Diagram / Structured, Model Answers & Marking Schemes):
//   3 × 4 (Short) + 2 × 6 (Compare) + 2 × 6 (Diagram) + 3 × 8 (Structured) = 60 Marks
// Total = 100 Marks
export const PRACTICE_EXAM_100: PracticeExamItem[] = [
  // --- PART I, SECTION A: 20 OBJECTIVE MCQS / T-F / IDENTIFY / DIAGRAM (20 × 1 = 20 Marks) ---
  { paperOrder: 1, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-1') },
  { paperOrder: 2, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-2') },
  { paperOrder: 3, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-3') },
  { paperOrder: 4, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-tb-4') },
  { paperOrder: 5, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-tb-5') },
  { paperOrder: 6, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-tb-6') },
  { paperOrder: 7, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-4') },
  { paperOrder: 8, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-5') },
  { paperOrder: 9, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-6') },
  { paperOrder: 10, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-7') },
  { paperOrder: 11, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-8') },
  { paperOrder: 12, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-9') },
  { paperOrder: 13, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-mcq-10') },
  { paperOrder: 14, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-tf-1') },
  { paperOrder: 15, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-tf-3') },
  { paperOrder: 16, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-tf-4') },
  { paperOrder: 17, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-id-1') },
  { paperOrder: 18, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-id-3') },
  { paperOrder: 19, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-lbl-1') },
  { paperOrder: 20, section: 'part_1_mcq', sectionTitle: 'Part I · Section A: Multiple Choice & Identification', marks: 1, question: qById('ex-lbl-3') },

  // --- PART I, SECTION B: 5 FILL-IN-THE-BLANKS (5 × 2 = 10 Marks) ---
  { paperOrder: 21, section: 'part_1_fill', sectionTitle: 'Part I · Section B: Fill in the Blanks', marks: 2, question: qById('ex-fb-1') },
  { paperOrder: 22, section: 'part_1_fill', sectionTitle: 'Part I · Section B: Fill in the Blanks', marks: 2, question: qById('ex-fb-2') },
  { paperOrder: 23, section: 'part_1_fill', sectionTitle: 'Part I · Section B: Fill in the Blanks', marks: 2, question: qById('ex-fb-3') },
  { paperOrder: 24, section: 'part_1_fill', sectionTitle: 'Part I · Section B: Fill in the Blanks', marks: 2, question: qById('ex-fb-4') },
  { paperOrder: 25, section: 'part_1_fill', sectionTitle: 'Part I · Section B: Fill in the Blanks', marks: 2, question: qById('ex-fb-5') },

  // --- PART I, SECTION C: 2 MATCH-THE-FOLLOWING SETS (2 × 5 = 10 Marks) ---
  { paperOrder: 26, section: 'part_1_match', sectionTitle: 'Part I · Section C: Match the Following', marks: 5, question: qById('ex-match-1') },
  { paperOrder: 27, section: 'part_1_match', sectionTitle: 'Part I · Section C: Match the Following', marks: 5, question: qById('ex-match-2') },

  // --- PART II, SECTION D: 3 SHORT ANSWER QUESTIONS (3 × 4 = 12 Marks) ---
  {
    paperOrder: 28,
    section: 'part_2_short',
    sectionTitle: 'Part II · Section D: Short Answer Questions',
    marks: 4,
    question: qById('ex-sa-1'),
    criteria: [
      { id: 'sa1-c1', label: 'States "group of cells with a common origin"', marks: 1 },
      { id: 'sa1-c2', label: 'States "modified to perform particular functions"', marks: 1 },
      { id: 'sa1-c3', label: 'Names Meristematic tissues and Permanent tissues', marks: 1 },
      { id: 'sa1-c4', label: 'Gives 2 valid Activity 1.1 specimens (betel leaf, potato tuber, Balsam stem)', marks: 1 },
    ],
  },
  {
    paperOrder: 29,
    section: 'part_2_short',
    sectionTitle: 'Part II · Section D: Short Answer Questions',
    marks: 4,
    question: qById('ex-sa-2'),
    criteria: [
      { id: 'sa2-c1', label: 'Feature 1: Small sized living cells / no intercellular spaces', marks: 1 },
      { id: 'sa2-c2', label: 'Feature 2: Distinct nucleus in each cell', marks: 1 },
      { id: 'sa2-c3', label: 'Feature 3: Absence of large central vacuole / absence of chloroplasts', marks: 1 },
      { id: 'sa2-c4', label: 'Feature 4: Large number of mitochondria are present', marks: 1 },
    ],
  },
  {
    paperOrder: 30,
    section: 'part_2_short',
    sectionTitle: 'Part II · Section D: Short Answer Questions',
    marks: 4,
    question: qById('ex-sa-3'),
    criteria: [
      { id: 'sa3-c1', label: '(a) Xylem parenchyma = Living', marks: 1 },
      { id: 'sa3-c2', label: '(b) Sieve tube element = Living', marks: 1 },
      { id: 'sa3-c3', label: '(c) Xylem vessel element = Dead', marks: 1 },
      { id: 'sa3-c4', label: '(d) Phloem fibre = Dead', marks: 1 },
    ],
  },

  // --- PART II, SECTION E: 2 COMPARISON QUESTIONS (2 × 6 = 12 Marks) ---
  {
    paperOrder: 31,
    section: 'part_2_compare',
    sectionTitle: 'Part II · Section E: Comparison & Contrast Questions',
    marks: 6,
    question: qById('ex-cc-1'),
    criteria: [
      { id: 'cc1-c1', label: 'Cell types listed accurately for Xylem & Phloem', marks: 1 },
      { id: 'cc1-c2', label: 'Living vs. dead contrast (Xylem mostly dead vs Phloem mostly living)', marks: 1 },
      { id: 'cc1-c3', label: 'Wall thickening (lignified Xylem vs unlignified Phloem conducting tubes)', marks: 1 },
      { id: 'cc1-c4', label: 'End walls (dissolved in Xylem vessels vs sieve plates with pores in Phloem)', marks: 1 },
      { id: 'cc1-c5', label: 'Substances transported (water & minerals vs food/sucrose solution)', marks: 1 },
      { id: 'cc1-c6', label: 'Direction (Xylem upward roots→leaves vs Phloem leaves→plant parts)', marks: 1 },
    ],
  },
  {
    paperOrder: 32,
    section: 'part_2_compare',
    sectionTitle: 'Part II · Section E: Comparison & Contrast Questions',
    marks: 6,
    question: qById('ex-cc-2'),
    criteria: [
      { id: 'cc2-c1', label: 'Shape & branching contrasted for all 3 muscles', marks: 1 },
      { id: 'cc2-c2', label: 'Nucleus count & position (uninucleate central vs multinucleate peripheral)', marks: 1 },
      { id: 'cc2-c3', label: 'Cross striations (absent in smooth vs present in skeletal & cardiac)', marks: 1 },
      { id: 'cc2-c4', label: 'Intercalated discs present only in Cardiac muscle', marks: 1 },
      { id: 'cc2-c5', label: 'Voluntary vs. involuntary control accurately stated', marks: 1 },
      { id: 'cc2-c6', label: 'Fatigue resistance & body locations stated accurately', marks: 1 },
    ],
  },

  // --- PART II, SECTION F: 2 DIAGRAM ANALYSIS QUESTIONS (2 × 6 = 12 Marks) ---
  {
    paperOrder: 33,
    section: 'part_2_diagram',
    sectionTitle: 'Part II · Section F: Diagram Identification & Analysis',
    marks: 6,
    question: {
      id: 'exam-diag-1',
      category: 'structured_exam',
      isTextbookExercise: false,
      textbookRef: 'Figure 1.5 (Page 4) & Activity 1.3',
      sourceNote: 'Original Practice Question · Not a Past-Paper Question',
      topicId: 'plant-classification',
      topicLabel: 'Dicot Stem Diagram',
      marks: 6,
      difficulty: 'O/L Challenge',
      diagramId: 'fig-1-5',
      prompt:
        'Study Figure 1.5 (Cross-section of a Dicot Stem) above and answer the following:\n(a) Name the outermost single-cell protective layer and the support layer immediately inner to it. (2 marks)\n(b) State the arrangement of vascular bundles in a dicot stem and name the three regions inside each bundle from outside to inside. (2 marks)\n(c) What is the function of cambium, and which tissue fills the central pith? (2 marks)',
      modelAnswer:
        '(a) Epidermis (outermost) and Collenchyma (inner to epidermis).\n(b) Vascular bundles are arranged in a ring. From outside to inside: Phloem → Cambium → Xylem.\n(c) Cambium divides laterally to increase the diameter of the dicot stem; Parenchyma fills the central pith.',
      markingScheme: [
        '2 marks: Epidermis (1) + Collenchyma (1)',
        '2 marks: Arranged in a ring (1) + Phloem, Cambium, Xylem order (1)',
        '2 marks: Cambium increases stem diameter (1) + Pith made of Parenchyma (1)',
      ],
      explanation:
        'Figure 1.5 illustrates the concentric tissue layout of a dicot stem seen under the microscope in Activity 1.3.',
    },
    criteria: [
      { id: 'dg1-c1', label: 'Identifies Epidermis (1) and Collenchyma (1)', marks: 2 },
      { id: 'dg1-c2', label: 'States bundles arranged in a ring + Phloem, Cambium, Xylem order', marks: 2 },
      { id: 'dg1-c3', label: 'Cambium increases diameter (1) + Central pith is Parenchyma (1)', marks: 2 },
    ],
  },
  {
    paperOrder: 34,
    section: 'part_2_diagram',
    sectionTitle: 'Part II · Section F: Diagram Identification & Analysis',
    marks: 6,
    question: {
      id: 'exam-diag-2',
      category: 'structured_exam',
      isTextbookExercise: false,
      textbookRef: 'Figure 1.21 (Page 15)',
      sourceNote: 'Original Practice Question · Not a Past-Paper Question',
      topicId: 'nervous-tissue',
      topicLabel: 'Neuron Structure Diagram',
      marks: 6,
      difficulty: 'O/L Challenge',
      diagramId: 'fig-1-21',
      prompt:
        'Observe Figure 1.21 (Structure of a Typical Neuron) above and answer:\n(a) Distinguish between the function of Dendrites and the Axon regarding impulse direction. (2 marks)\n(b) Name the insulating layer wrapping the axon and the gaps found along it. (2 marks)\n(c) Name two organelles found in the cell body besides the nucleus. (2 marks)',
      modelAnswer:
        '(a) Dendrites receive stimuli and transmit impulses TOWARD the cell body; the Axon transmits impulses AWAY from the cell body.\n(b) Insulating layer: Myelin sheath; Gaps along it: Nodes of Ranvier.\n(c) Any two of: Mitochondria, Golgi body, Endoplasmic reticulum.',
      markingScheme: [
        '2 marks: Dendrites toward cell body (1) vs Axon away from cell body (1)',
        '2 marks: Myelin sheath (1) and Nodes of Ranvier (1)',
        '2 marks: Any two of Mitochondria / Golgi body / Endoplasmic reticulum (1 each)',
      ],
      explanation:
        'Figure 1.21 highlights both the conduction pathway (dendrites → cell body → axon) and cell body organelles.',
    },
    criteria: [
      { id: 'dg2-c1', label: 'Dendrites toward cell body (1) + Axon away from cell body (1)', marks: 2 },
      { id: 'dg2-c2', label: 'Names Myelin sheath (1) and Nodes of Ranvier (1)', marks: 2 },
      { id: 'dg2-c3', label: 'Any two cell body organelles: Mitochondria / Golgi body / ER (2)', marks: 2 },
    ],
  },

  // --- PART II, SECTION G: 3 STRUCTURED ESSAY QUESTIONS (3 × 8 = 24 Marks) ---
  {
    paperOrder: 35,
    section: 'part_2_structured',
    sectionTitle: 'Part II · Section G: Structured Examination Questions',
    marks: 8,
    question: qById('ex-str-1'),
    criteria: [
      { id: 'st1-c1', label: 'Sensory neuron: Receptor → CNS (1)', marks: 1 },
      { id: 'st1-c2', label: 'Interneuron: Sensory → Motor inside CNS (1)', marks: 1 },
      { id: 'st1-c3', label: 'Motor neuron: CNS → Effector (1)', marks: 1 },
      { id: 'st1-c4', label: 'Ganglion defined as cluster of cell bodies outside CNS (1)', marks: 1 },
      { id: 'st1-c5', label: 'Identifies Sensory neuron cell body inside ganglion (1)', marks: 1 },
      { id: 'st1-c6', label: 'Any two soma organelles besides nucleus: Mitochondria / Golgi / ER (2)', marks: 2 },
      { id: 'st1-c7', label: 'Myelin sheath increases impulse conduction speed (1)', marks: 1 },
    ],
  },
  {
    paperOrder: 36,
    section: 'part_2_structured',
    sectionTitle: 'Part II · Section G: Structured Examination Questions',
    marks: 8,
    question: qById('ex-str-2'),
    criteria: [
      { id: 'st2-c1', label: 'Identifies A as Parenchyma (1)', marks: 1 },
      { id: 'st2-c2', label: 'Identifies B as Collenchyma (1)', marks: 1 },
      { id: 'st2-c3', label: 'Identifies C as Sclerenchyma (1)', marks: 1 },
      { id: 'st2-c4', label: '3 functions of Parenchyma paired with valid examples (3)', marks: 3 },
      { id: 'st2-c5', label: 'Names Lignin as the chemical wall substance (1)', marks: 1 },
      { id: 'st2-c6', label: 'Gives fruit/nut example: coconut shell/husk or guava grit (1)', marks: 1 },
    ],
  },
  {
    paperOrder: 37,
    section: 'part_2_structured',
    sectionTitle: 'Part II · Section G: Structured Examination Questions',
    marks: 8,
    question: qById('ex-str-3'),
    criteria: [
      { id: 'st3-c1', label: 'Lists all 4 animal tissue types: Epithelial, Connective, Muscle, Nervous (2)', marks: 2 },
      { id: 'st3-c2', label: 'Fluid plasma matrix not secreted by blood cells (1)', marks: 1 },
      { id: 'st3-c3', label: 'Protein fibres appear only during blood clotting (1)', marks: 1 },
      { id: 'st3-c4', label: 'Role of Erythrocytes (O2 transport) & Leucocytes (defence/phagocytosis/antibodies) (2)', marks: 2 },
      { id: 'st3-c5', label: 'Role of Platelets (clotting) & Homeostasis (heat/pH/water balance) (2)', marks: 2 },
    ],
  },
];

export const PRACTICE_EXAM_TOTAL_MARKS = PRACTICE_EXAM_100.reduce((sum, item) => sum + item.marks, 0);
