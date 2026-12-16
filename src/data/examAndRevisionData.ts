import {
  BadgeDefinition,
  ExamQuestion,
  FlashcardItem,
  GlossaryEntry,
} from '../types/curriculum';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  // ============================================================================
  // 1. ALL SIX ORIGINAL TEXTBOOK EXERCISE MCQS — QUESTION (1) I–vi (PAGE 18)
  // ============================================================================
  {
    id: 'ex-mcq-1',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) I · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'sclerenchyma',
    topicLabel: 'Sclerenchyma & Dead Cells',
    marks: 1,
    difficulty: 'Standard',
    prompt: '(1) I. Out of the cells and tissues given below which type is of dead cells?',
    options: [
      '1. Fibres',
      '2. Parenchyma',
      '3. Collenchyma',
      '4. Sieve tube element',
    ],
    correctIndex: 0,
    modelAnswer: '1. Fibres',
    explanation:
      'Fibres (sclerenchyma fibres) become dead at maturity due to heavy lignification of their cell walls, whereas parenchyma, collenchyma, and sieve tube elements are living cells.',
  },
  {
    id: 'ex-mcq-2',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) II · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'xylem',
    topicLabel: 'Complex Permanent Tissues',
    marks: 1,
    difficulty: 'Standard',
    prompt: '(1) II. Which of the following is a complex tissue?',
    options: [
      '1. Parenchyma',
      '2. Xylem',
      '3. Sclerenchyma',
      '4. Collenchyma',
    ],
    correctIndex: 1,
    modelAnswer: '2. Xylem',
    explanation:
      'Xylem is a complex permanent tissue composed of different types of cells (vessel elements, tracheids, xylem fibres, and xylem parenchyma) collected together. Parenchyma, collenchyma, and sclerenchyma are simple permanent tissues.',
  },
  {
    id: 'ex-mcq-3',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) III · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'parenchyma',
    topicLabel: 'Parenchyma',
    marks: 1,
    difficulty: 'Standard',
    prompt:
      '(1) III. Features mentioned below could be observed in a plant tissue under a microscope. Identify the tissue.\n• Isodiametric cells\n• Large vacuoles\n• Living cells',
    options: [
      '1. Sclerenchyma',
      '2. Collenchyma',
      '3. Xylem',
      '4. Parenchyma',
    ],
    correctIndex: 3,
    modelAnswer: '4. Parenchyma',
    explanation:
      'Parenchyma consists of living, usually spherical/isodiametric cells with thin cell walls, a large central vacuole, and intercellular spaces.',
  },
  {
    id: 'ex-mcq-tb-4',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) iv · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'skeletal-muscle',
    topicLabel: 'Skeletal Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt: '(1) iv. A characteristic of skeletal muscle fibre is,',
    options: [
      '1. Spindle shaped',
      '2. Cross striations',
      '3. Uninucleate',
      '4. Never becomes fatigue',
    ],
    correctIndex: 1,
    modelAnswer: '2. Cross striations',
    explanation:
      'Skeletal muscle fibres are long cylindrical, multinucleate cells with distinct cross striations that become fatigued easily (spindle-shaped/uninucleate is smooth muscle; never becomes fatigue is cardiac muscle).',
  },
  {
    id: 'ex-mcq-tb-5',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) v · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'epithelial-tissue',
    topicLabel: 'Epithelial Tissue',
    marks: 1,
    difficulty: 'Standard',
    prompt:
      '(1) v. When a student observes an animal tissue under the microscope, he observed the cells present on a basement membrane. The tissue is,',
    options: [
      '1. Epithelial tissue',
      '2. Posseses connective tissue',
      '3. Muscle tissue',
      '4. Nervous tissue',
    ],
    correctIndex: 0,
    modelAnswer: '1. Epithelial tissue',
    explanation:
      'Cells of epithelial tissue are arranged tightly close together and rest on a non-cellular basement membrane (option 2 wording preserved as printed in the textbook).',
  },
  {
    id: 'ex-mcq-tb-6',
    category: 'mcq',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (1) vi · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'cardiac-muscle',
    topicLabel: 'Cardiac Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt: '(1) vi. Which is correct about cardiac muscle fibres?',
    options: [
      '1. Non striated',
      '2. Posseses intercalated discs',
      '3. Multinucleate',
      '4. Long, cylindrical cells',
    ],
    correctIndex: 1,
    modelAnswer: '2. Posseses intercalated discs',
    explanation:
      'Cardiac muscle tissue has short, branched, uninucleate, striated cells with intercalated discs present among adjacent cells (option 2 spelling preserved as printed in the textbook).',
  },

  // ============================================================================
  // 2. ORIGINAL PRACTICE MCQS (Clearly Marked Not Past-Paper)
  // ============================================================================
  {
    id: 'ex-mcq-4',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 3',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'meristematic-tissues',
    topicLabel: 'Meristematic Tissues',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'Which meristematic tissue increases the diameter of dicotyledonous plant stems and roots?',
    options: [
      'Apical meristem',
      'Intercalary meristem',
      'Lateral meristem (Cambium)',
      'Root cap',
    ],
    correctIndex: 2,
    modelAnswer: 'Lateral meristem (Cambium)',
    explanation:
      'Lateral meristems (cambium tissue of dicotyledonous plant stems and roots) divide to increase the diameter of the stem and root.',
  },
  {
    id: 'ex-mcq-5',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 5',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'parenchyma',
    topicLabel: 'Parenchyma',
    marks: 1,
    difficulty: 'Foundation',
    prompt: 'Which plant tissue stores food in potato tubers, carrots, papaw fruits, and water in Aloe and Bryophyllum leaves?',
    options: [
      'Collenchyma',
      'Sclerenchyma',
      'Parenchyma',
      'Xylem',
    ],
    correctIndex: 2,
    modelAnswer: 'Parenchyma',
    explanation:
      'Parenchyma stores food in potato tuber, carrot, sweet potato, papaw, and banana, and stores water in xerophytic plants like Aloe leaves, Bryophyllum leaves, and Cactus cladode.',
  },
  {
    id: 'ex-mcq-6',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 11',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'epithelial-tissue',
    topicLabel: 'Epithelial Tissue',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'Which epithelial tissue function is carried out by the wall of blood capillaries?',
    options: [
      'Perception',
      'Filtration',
      'Secretion',
      'Contraction',
    ],
    correctIndex: 1,
    modelAnswer: 'Filtration',
    explanation:
      'Epithelial tissue in the wall of blood capillaries enables filtration of substances.',
  },
  {
    id: 'ex-mcq-7',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 14',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'cardiac-muscle',
    topicLabel: 'Cardiac Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'Which feature is unique to cardiac muscle tissue compared with smooth and skeletal muscle?',
    options: [
      'Involuntary control',
      'Presence of cross striations',
      'Presence of intercalated discs joining branched cells',
      'Single central nucleus',
    ],
    correctIndex: 2,
    modelAnswer: 'Presence of intercalated discs joining branched cells',
    explanation:
      'Only cardiac muscle cells are branched and connected by intercalated discs.',
  },
  {
    id: 'ex-mcq-8',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 16',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'neuron-types',
    topicLabel: 'Types of Neurons',
    marks: 1,
    difficulty: 'O/L Challenge',
    prompt: 'Where is the cell body of a sensory neuron located?',
    options: [
      'Inside the Central Nervous System (brain/spinal cord)',
      'Inside a ganglion outside the Central Nervous System',
      'At the neuromuscular junction inside a skeletal muscle',
      'Inside a phloem companion cell',
    ],
    correctIndex: 1,
    modelAnswer: 'Inside a ganglion outside the Central Nervous System',
    explanation:
      'Sensory neuron cell bodies are located at the middle of the nerve fibres inside a ganglion outside the CNS.',
  },
  {
    id: 'ex-mcq-9',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 3',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'meristematic-tissues',
    topicLabel: 'Meristematic Tissues',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'Which meristematic tissue is located at the nodes and increases the length of internodes?',
    options: [
      'Root apical meristem',
      'Intercalary meristem',
      'Vascular cambium',
      'Sclerenchyma fibre cap',
    ],
    correctIndex: 1,
    modelAnswer: 'Intercalary meristem',
    explanation:
      'Intercalary meristems are found at the nodes and increase the length of internodes.',
  },
  {
    id: 'ex-mcq-10',
    category: 'mcq',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 12',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'blood-tissue',
    topicLabel: 'Blood Tissue',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'Which blood component destroys foreign bodies and microbes by phagocytosis and producing antibodies?',
    options: [
      'Erythrocytes (Red blood cells)',
      'Leucocytes (White blood cells)',
      'Platelets',
      'Blood plasma',
    ],
    correctIndex: 1,
    modelAnswer: 'Leucocytes (White blood cells)',
    explanation:
      'White blood cells (leucocytes) protect the body by destroying foreign bodies/microbes via phagocytosis and producing antibodies.',
  },

  // ============================================================================
  // 3. TRUE OR FALSE
  // ============================================================================
  {
    id: 'ex-tf-1',
    category: 'true_false',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 9',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'phloem',
    topicLabel: 'Phloem Tissue',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'True or False: Mature sieve tube elements in phloem are dead cells that possess lignified walls.',
    options: ['True', 'False'],
    correctIndex: 1,
    modelAnswer: 'False',
    explanation:
      'Sieve tube elements are LIVING cells; they lack a nucleus at maturity and rely on adjacent companion cells.',
  },
  {
    id: 'ex-tf-2',
    category: 'true_false',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 6',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'collenchyma',
    topicLabel: 'Collenchyma',
    marks: 1,
    difficulty: 'Foundation',
    prompt: 'True or False: Collenchyma cells can carry out photosynthesis if chloroplasts are present.',
    options: ['True', 'False'],
    correctIndex: 0,
    modelAnswer: 'True',
    explanation:
      'According to page 6, collenchyma is found as a cylindrical tissue inner to the epidermis of herbaceous stems and in the veins of dicot leaves; in immature dicot stems it contains chloroplasts and performs photosynthesis.',
  },
  {
    id: 'ex-tf-3',
    category: 'true_false',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 14',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'skeletal-muscle',
    topicLabel: 'Skeletal Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'True or False: Skeletal muscle fibres are unbranched, multinucleated, and do not fatigue easily.',
    options: ['True', 'False'],
    correctIndex: 1,
    modelAnswer: 'False',
    explanation:
      'Skeletal muscle fibres are unbranched and multinucleate, but they become fatigued easily (unlike smooth and cardiac muscle).',
  },
  {
    id: 'ex-tf-4',
    category: 'true_false',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 15',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'nervous-tissue',
    topicLabel: 'Nervous Tissue',
    marks: 1,
    difficulty: 'Standard',
    prompt: 'True or False: Dendrites transmit nerve impulses away from the neuron cell body.',
    options: ['True', 'False'],
    correctIndex: 1,
    modelAnswer: 'False',
    explanation:
      'Dendrites transmit impulses TOWARD the cell body; the axon transmits impulses AWAY from the cell body.',
  },

  // ============================================================================
  // 4. FILL IN THE BLANKS
  // ============================================================================
  {
    id: 'ex-fb-1',
    category: 'fill_blank',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 11',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'epithelial-tissue',
    topicLabel: 'Epithelial Tissue',
    marks: 2,
    difficulty: 'Foundation',
    prompt: 'Epithelial cells always rest upon a non-cellular supporting membrane called the ________.',
    acceptedAnswers: ['basement membrane'],
    modelAnswer: 'basement membrane',
    explanation:
      'Epithelial tissue cells rest on a non-cellular basement membrane.',
  },
  {
    id: 'ex-fb-2',
    category: 'fill_blank',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 7',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'sclerenchyma',
    topicLabel: 'Sclerenchyma',
    marks: 2,
    difficulty: 'Standard',
    prompt: 'In addition to the endocarp of coconut, Kaduru, and mango fruits, sclereids are also found in the pericarp of ________ and pear fruits.',
    acceptedAnswers: ['guava', 'guava fruit'],
    modelAnswer: 'guava',
    explanation:
      'Sclereids are found in the endocarp of coconut, Kaduru, and mango fruits, pericarp of guava fruit, pear fruit, and seed coat of coffee and dates.',
  },
  {
    id: 'ex-fb-3',
    category: 'fill_blank',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 9',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'phloem',
    topicLabel: 'Phloem Tissue',
    marks: 2,
    difficulty: 'Standard',
    prompt: 'The transport of synthesized food (mainly sucrose) as a solution through phloem tissue is known as ________.',
    acceptedAnswers: ['translocation'],
    modelAnswer: 'translocation',
    explanation:
      'Translocation is the transport of synthesized food (mainly sucrose) as a solution from leaves to other parts of the plant via phloem.',
  },
  {
    id: 'ex-fb-4',
    category: 'fill_blank',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 15',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'nervous-tissue',
    topicLabel: 'Nervous Tissue',
    marks: 2,
    difficulty: 'Standard',
    prompt: 'Periodic unmyelinated gaps along the myelin sheath of an axon are called ________.',
    acceptedAnswers: ['nodes of ranvier', 'node of ranvier'],
    modelAnswer: 'Nodes of Ranvier',
    explanation:
      'Nodes of Ranvier are unmyelinated gaps along the myelin sheath of an axon.',
  },
  {
    id: 'ex-fb-5',
    category: 'fill_blank',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 7',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'sclerenchyma',
    topicLabel: 'Sclerenchyma',
    marks: 2,
    difficulty: 'Standard',
    prompt: 'The deposition of lignin inside the cell walls of sclerenchyma and xylem vessels is called ________.',
    acceptedAnswers: ['lignification', 'lignin deposition'],
    modelAnswer: 'lignification',
    explanation:
      'Lignification deposits lignin inside cell walls, causing sclerenchyma and xylem vessels/tracheids/fibres to become dead and supportive.',
  },

  // ============================================================================
  // 5. MATCH THE FOLLOWING
  // ============================================================================
  {
    id: 'ex-match-1',
    category: 'match',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 5–9',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'plant-classification',
    topicLabel: 'Plant Tissues Matching',
    marks: 5,
    difficulty: 'Standard',
    prompt: 'Match each plant tissue or structure with its distinguishing textbook feature or example:',
    matchPairs: [
      { left: 'Parenchyma', right: 'Thin-walled living cells with intercellular spaces; food & water storage' },
      { left: 'Collenchyma', right: 'Modified parenchyma thickened at corners; inner to stem epidermis & leaf veins' },
      { left: 'Sclerenchyma', right: 'Dead lignified cells; coconut/agave fibres & guava/coconut sclereids' },
      { left: 'Xylem vessel', right: 'Cylindrical dead tube with cross walls dissolved for water flow' },
      { left: 'Sieve tube element', right: 'Living enucleate tube with sieve plates for food translocation' },
    ],
    modelAnswer:
      'Parenchyma → Thin walls & storage; Collenchyma → Corner thickenings; Sclerenchyma → Lignified dead cells; Xylem vessel → Water flow; Sieve tube → Food translocation.',
    explanation:
      'Cell wall composition, living/dead status, and transport specialization cleanly distinguish all five plant tissue structures.',
  },
  {
    id: 'ex-match-2',
    category: 'match',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 11–16',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'blood-tissue',
    topicLabel: 'Animal Tissue Structures',
    marks: 5,
    difficulty: 'Standard',
    prompt: 'Match each specialized animal tissue structure with its primary textbook role:',
    matchPairs: [
      { left: 'Basement membrane', right: 'Non-cellular membrane upon which epithelial cells rest' },
      { left: 'Erythrocytes', right: 'Transport respiratory gases (O2)' },
      { left: 'Leucocytes', right: 'Destroy microbes by phagocytosis and producing antibodies' },
      { left: 'Intercalated discs', right: 'Present among cardiac muscle cells for rhythmic beating' },
      { left: 'Ganglion', right: 'Collection of neuron cell bodies outside the CNS' },
    ],
    modelAnswer:
      'Basement membrane → Supports epithelium; Erythrocytes → O2 transport; Leucocytes → Defence; Intercalated discs → Cardiac synchronization; Ganglion → Sensory cell bodies.',
    explanation:
      'Each specialized animal structure directly aligns with its histological role in Chapter 01.',
  },

  // ============================================================================
  // 6. IDENTIFY THE TISSUE
  // ============================================================================
  {
    id: 'ex-id-1',
    category: 'identify_tissue',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 6',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'collenchyma',
    topicLabel: 'Collenchyma',
    marks: 1,
    difficulty: 'Standard',
    prompt:
      'Identify this tissue: "Found as a cylindrical tissue inner to the epidermis of herbaceous stems and in the veins of dicot leaves; cells are elongated, polygonal in cross-section, and thickened at the corners."',
    options: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Xylem'],
    correctIndex: 1,
    modelAnswer: 'Collenchyma tissue',
    explanation:
      'Corner cellulose thickening in living elongated cells inner to herbaceous stem epidermis and in dicot leaf veins identifies Collenchyma.',
  },
  {
    id: 'ex-id-2',
    category: 'identify_tissue',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 14',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'cardiac-muscle',
    topicLabel: 'Cardiac Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt:
      'Identify this tissue: "Found exclusively in the vertebrate heart; cells are short and branched, uninucleate, striated, possess intercalated discs, contract rhythmically, and never become fatigued."',
    options: ['Smooth muscle', 'Skeletal muscle', 'Cardiac muscle', 'Nervous tissue'],
    correctIndex: 2,
    modelAnswer: 'Cardiac muscle tissue',
    explanation:
      'Short branched striated cells + intercalated discs + exclusively in vertebrate heart uniquely identify Cardiac muscle.',
  },
  {
    id: 'ex-id-3',
    category: 'identify_tissue',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 13',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'smooth-muscle',
    topicLabel: 'Smooth Muscle',
    marks: 1,
    difficulty: 'Standard',
    prompt:
      'Identify this tissue: "Spindle-shaped, unbranched cells lacking cross striations, each with a single central nucleus, found in the walls of the digestive tract, uterus, blood vessels, and bladder."',
    options: ['Skeletal muscle', 'Smooth muscle', 'Cardiac muscle', 'Connective tissue'],
    correctIndex: 1,
    modelAnswer: 'Smooth muscle tissue',
    explanation:
      'Spindle shape + absence of striations + single central nucleus + involuntary contraction in digestive tract/uterus/blood vessels/bladder characterize Smooth muscle.',
  },

  // ============================================================================
  // 7. DIAGRAM QUESTIONS
  // ============================================================================
  {
    id: 'ex-lbl-1',
    category: 'label_diagram',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Figure 1.12 (Page 9)',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'phloem',
    topicLabel: 'Phloem Diagram',
    marks: 1,
    difficulty: 'Standard',
    diagramId: 'fig-1-12',
    targetLabelId: 'f1-12-cc',
    prompt:
      'In Figure 1.12 (Longitudinal section of Phloem), identify the elongated nucleated living cell lying beside the sieve tube element that controls its activities.',
    options: ['Sieve plate', 'Companion cell', 'Phloem fibre', 'Xylem tracheid'],
    correctIndex: 1,
    modelAnswer: 'Companion cell',
    explanation:
      'The companion cell lies alongside each sieve tube element and its nucleus controls the activities of the sieve tube element.',
  },
  {
    id: 'ex-lbl-2',
    category: 'label_diagram',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Figure 1.21 (Page 15)',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'nervous-tissue',
    topicLabel: 'Neuron Diagram',
    marks: 1,
    difficulty: 'Standard',
    diagramId: 'fig-1-21',
    targetLabelId: 'f1-21-nod',
    prompt:
      'In Figure 1.21 (Typical Neuron), what is the name of the unmyelinated gap located between adjacent myelin sheath segments along the axon?',
    options: ['Synapsis vesicles', 'Dendrite', 'Node of Ranvier', 'Ganglion'],
    correctIndex: 2,
    modelAnswer: 'Node of Ranvier',
    explanation:
      'Nodes of Ranvier are unmyelinated gaps along the myelin sheath.',
  },
  {
    id: 'ex-lbl-3',
    category: 'label_diagram',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Figure 1.5 (Page 4)',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'meristematic-tissues',
    topicLabel: 'Dicot Stem Diagram',
    marks: 1,
    difficulty: 'Standard',
    diagramId: 'fig-1-5',
    targetLabelId: 'f1-5-cam',
    prompt:
      'In Figure 1.5 (Cross-section of a Dicot Stem), which lateral meristematic tissue lies between the outer phloem and inner xylem inside each vascular bundle?',
    options: ['Collenchyma', 'Cambium', 'Pith parenchyma', 'Epidermis'],
    correctIndex: 1,
    modelAnswer: 'Cambium (Lateral meristem)',
    explanation:
      'Cambium sits between xylem and phloem in dicot stems and divides laterally to increase stem diameter.',
  },

  // ============================================================================
  // 8. WRITTEN & DIAGRAM TEXTBOOK EXERCISES (2)–(5.) (PAGES 18–19)
  // ============================================================================
  {
    id: 'ex-tb-q2',
    category: 'compare_contrast',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (2) · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'plant-classification',
    topicLabel: 'Meristematic vs. Permanent Tissues',
    marks: 4,
    difficulty: 'Standard',
    prompt: '(2) State two differences between meristematic and permanent tissues.',
    modelAnswer:
      '1. Ability of cell division: Meristematic tissue cells possess the ability of cell division (divide actively by mitosis), whereas permanent tissue cells have lost the ability of cell division.\n2. Cell structure (vacuole / chloroplasts / intercellular spaces): Meristematic cells are small, lack a large central vacuole, lack chloroplasts, and have no prominent intercellular spaces; permanent cells are differentiated with large vacuoles (in living parenchyma), chloroplasts where specialized, and intercellular spaces in parenchyma.',
    markingScheme: [
      '2 marks: First clear paired difference (cell division ability present vs. absent)',
      '2 marks: Second clear paired difference (cell size, large central vacuole, chloroplasts, or intercellular spaces)',
    ],
    explanation:
      'Any two clear structural or functional differences contrasting meristematic tissues (pp. 2–3) and permanent tissues (pp. 4–5) earn full marks.',
  },
  {
    id: 'ex-tb-q3',
    category: 'structured_exam',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (3) · Page 18',
    sourceNote: 'Original Textbook Exercise (p. 18)',
    topicId: 'parenchyma',
    topicLabel: 'Simple Permanent Tissue Diagrams',
    marks: 3,
    difficulty: 'Standard',
    diagramId: 'ex-q3-plant-tissues',
    prompt: '(3) Name the tissue types given below: (a), (b), (c)',
    modelAnswer:
      '(a) Sclerenchyma tissue (thick uniformly lignified walls, narrow lumen)\n(b) Collenchyma tissue (polygonal cells thickened at the corners)\n(c) Parenchyma tissue (thin-walled rounded living cells with intercellular spaces)',
    markingScheme: [
      '1 mark: (a) Sclerenchyma tissue',
      '1 mark: (b) Collenchyma tissue',
      '1 mark: (c) Parenchyma tissue',
    ],
    explanation:
      'Textbook Exercise (3) p. 18 tests visual microscopic identification of all three simple permanent plant tissues.',
  },
  {
    id: 'ex-tb-q4',
    category: 'compare_contrast',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (4) · Page 19',
    sourceNote: 'Original Textbook Exercise (p. 19)',
    topicId: 'cardiac-muscle',
    topicLabel: 'Cardiac vs. Skeletal Muscle',
    marks: 4,
    difficulty: 'Standard',
    prompt: '(4) State two structural differences between a cardiac muscle fibre and a skeletal muscle fibre.',
    modelAnswer:
      '1. Branching: Cardiac muscle fibres are short and branched, whereas skeletal muscle fibres are long, cylindrical, and unbranched.\n2. Intercalated discs & Nuclei: Intercalated discs are present among cardiac muscle cells and each cell is uninucleate (single central nucleus), whereas skeletal muscle fibres lack intercalated discs and are multinucleate with peripheral nuclei.',
    markingScheme: [
      '2 marks: First valid structural difference (e.g., branched vs. unbranched, or short vs. long cylindrical)',
      '2 marks: Second valid structural difference (intercalated discs present vs. absent, or uninucleate vs. multinucleate peripheral nuclei)',
    ],
    explanation:
      'Note that the textbook asks specifically for STRUCTURAL differences (shape/branching, intercalated discs, nuclei count/position) rather than voluntary vs. involuntary control.',
  },
  {
    id: 'ex-tb-q5',
    category: 'structured_exam',
    isTextbookExercise: true,
    textbookRef: 'Textbook Exercise (5.) · Page 19',
    sourceNote: 'Original Textbook Exercise (p. 19)',
    topicId: 'animal-overview',
    topicLabel: 'Animal Tissue Diagrams',
    marks: 3,
    difficulty: 'Standard',
    diagramId: 'ex-q5-animal-tissues',
    prompt: '(5.) Name the animal tissues given below in diagrams: (a), (b), (c)',
    modelAnswer:
      '(a) Epithelial tissue (cells resting on a basement membrane)\n(b) Nervous tissue (neuron with dendrites, cell body, and axon)\n(c) Cardiac muscle tissue (short branched striated cells with intercalated discs)',
    markingScheme: [
      '1 mark: (a) Epithelial tissue',
      '1 mark: (b) Nervous tissue',
      '1 mark: (c) Cardiac muscle tissue',
    ],
    explanation:
      'Textbook Exercise (5.) p. 19 assesses identification of animal tissues from microscopic diagrams.',
  },

  // ============================================================================
  // 9. SHORT ANSWER QUESTIONS (Original Practice)
  // ============================================================================
  {
    id: 'ex-sa-1',
    category: 'short_answer',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 1–2',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'tissue-definition',
    topicLabel: 'Living Tissues',
    marks: 4,
    difficulty: 'Foundation',
    prompt:
      'Define a living tissue, state the two main categories of plant tissues, and give two examples of specimens observed in Activity 1.1.',
    modelAnswer:
      'A group of cells with a common origin that has been modified to perform particular functions in the body is known as a tissue. Plant tissues are divided into Meristematic tissues and Permanent tissues. Activity 1.1 specimens: lower epidermis of betel leaf, potato tuber section, and cross-section of a Balsam stem.',
    markingScheme: [
      '1 mark: Group of cells with a common origin',
      '1 mark: Modified to perform particular functions',
      '1 mark: Meristematic tissues and Permanent tissues',
      '1 mark: Any two Activity 1.1 specimens (betel leaf, potato tuber, Balsam stem)',
    ],
    explanation:
      'Always include both "common origin" and "modified to perform particular functions" in G.C.E. O/L definitions.',
  },
  {
    id: 'ex-sa-2',
    category: 'short_answer',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 3',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'meristematic-tissues',
    topicLabel: 'Meristematic Tissues',
    marks: 4,
    difficulty: 'Standard',
    prompt: 'State four of the six textbook characteristic features of meristematic tissues.',
    modelAnswer:
      'Any four of: 1. Small sized living cells. 2. No intercellular spaces or intercellular spaces are not prominent. 3. Distinct nucleus in each cell. 4. Absence of large central vacuole (small vacuoles may be present). 5. Absence of chloroplasts. 6. Large number of mitochondria are present.',
    markingScheme: [
      '1 mark each for any four accurate textbook features on p. 3 (up to 4 marks).',
    ],
    explanation:
      'Remember all six features on page 3, including "Absence of chloroplasts".',
  },
  {
    id: 'ex-sa-3',
    category: 'short_answer',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 8–9',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'xylem',
    topicLabel: 'Complex Tissues (Living vs Dead)',
    marks: 4,
    difficulty: 'Standard',
    prompt:
      'State whether each of the following cells in complex permanent tissues is LIVING or DEAD at maturity: (a) Xylem parenchyma, (b) Sieve tube element, (c) Xylem vessel element, (d) Phloem fibre.',
    modelAnswer:
      '(a) Xylem parenchyma — Living\n(b) Sieve tube element — Living\n(c) Xylem vessel element — Dead\n(d) Phloem fibre — Dead',
    markingScheme: [
      '1 mark for (a) Living',
      '1 mark for (b) Living',
      '1 mark for (c) Dead',
      '1 mark for (d) Dead',
    ],
    explanation:
      'In Xylem, only xylem parenchyma is living. In Phloem, only phloem fibres are dead.',
  },
  {
    id: 'ex-sa-4',
    category: 'short_answer',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Page 11',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'epithelial-tissue',
    topicLabel: 'Epithelial Tissue',
    marks: 4,
    difficulty: 'Standard',
    prompt:
      'Name four functions of epithelial tissue in the human body and give two textbook locations of epithelial tissue (page 11).',
    modelAnswer:
      'Functions: Any four of Protection, Absorption, Perception of stimuli, Secretion, Filtration. Textbook locations (p. 11): Any two of Wall of blood capillaries, Thyroid gland, Lining of nasal cavity, Wall of urinary bladder, Skin.',
    markingScheme: [
      '2 marks: Any four textbook functions of epithelial tissue (0.5 marks each)',
      '2 marks: Any two textbook locations from p. 11 (1 mark each)',
    ],
    explanation:
      'All five textbook functions of epithelial tissue are Protection, Absorption, Perception, Secretion, and Filtration.',
  },

  // ============================================================================
  // 10. COMPARE & CONTRAST (TEXTBOOK ASSIGNMENTS 1.1 & 1.2)
  // ============================================================================
  {
    id: 'ex-cc-1',
    category: 'compare_contrast',
    isTextbookExercise: true,
    textbookRef: 'Textbook Assignment 1.1 · Page 10',
    sourceNote: 'Textbook Assignment 1.1 (p. 10)',
    topicId: 'xylem-vs-phloem',
    topicLabel: 'Xylem vs. Phloem',
    marks: 6,
    difficulty: 'Standard',
    prompt: 'Compare Xylem tissue and Phloem tissue under six clear structural or functional criteria (Assignment 1.1, p. 10).',
    modelAnswer:
      '1. Cell types: Xylem has vessel elements, tracheids, xylem fibres, xylem parenchyma; Phloem has sieve tube elements, companion cells, phloem parenchyma, phloem fibres.\n2. Living/Dead: Xylem is mostly dead (only xylem parenchyma living); Phloem is mostly living (only phloem fibres dead).\n3. Wall thickening: Xylem vessels/tracheids/fibres are lignified; Phloem conducting tubes are unlignified.\n4. End walls: Xylem vessel cross walls dissolve completely; Phloem sieve tubes have incompletely dissolved cross walls forming sieve plates with sieve plate pores.\n5. Transported substances: Xylem carries water & mineral salts; Phloem translocates synthesized food (mainly sucrose) as a solution.\n6. Direction: Xylem is upward from roots to leaves; Phloem transports food from leaves to other parts of the plant.',
    markingScheme: [
      '1 mark per valid paired contrast between Xylem and Phloem (cell types, living vs dead, lignification, end walls, substances, direction — max 6 marks).',
    ],
    explanation:
      'Comparative answers in O/L marking schemes must clearly pair the contrasting property for both tissues.',
  },
  {
    id: 'ex-cc-2',
    category: 'compare_contrast',
    isTextbookExercise: true,
    textbookRef: 'Textbook Assignment 1.2 · Page 13',
    sourceNote: 'Textbook Assignment 1.2 (p. 13)',
    topicId: 'muscle-comparison',
    topicLabel: 'Muscle Comparison',
    marks: 6,
    difficulty: 'Standard',
    prompt: 'Compare Smooth, Skeletal, and Cardiac muscle tissues across six structural and physiological features (Assignment 1.2, p. 13).',
    modelAnswer:
      '1. Shape & Branching: Smooth = spindle-shaped unbranched; Skeletal = long cylindrical unbranched; Cardiac = short branched.\n2. Nuclei: Smooth = uninucleate (central); Skeletal = multinucleate (peripheral); Cardiac = uninucleate (central).\n3. Striations: Smooth = non-striated; Skeletal = striated; Cardiac = striated.\n4. Intercalated discs: Absent in Smooth & Skeletal; Present only in Cardiac.\n5. Control: Smooth & Cardiac = involuntary; Skeletal = voluntary.\n6. Fatigue & Location: Smooth resists fatigue (digestive tract, uterus, blood vessels, bladder); Skeletal fatigues easily (bicep, tricep, leg, facial muscles); Cardiac never fatigues (vertebrate heart).',
    markingScheme: [
      '1 mark per accurate comparison row across all three muscles (shape/branching, nuclei, striations, intercalated discs, control, fatigue/location — max 6 marks).',
    ],
    explanation:
      'Ensure you state the feature for all three muscle types for every criterion.',
  },

  // ============================================================================
  // 11. STRUCTURED EXAMINATION QUESTIONS (Original Practice)
  // ============================================================================
  {
    id: 'ex-str-1',
    category: 'structured_exam',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 15–16',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'neuron-types',
    topicLabel: 'Nervous Tissue & Neurons',
    marks: 8,
    difficulty: 'O/L Challenge',
    prompt:
      '(a) Name the three types of neurons and state the direction of impulse conduction for each. (3 marks)\n(b) What is a ganglion, and which neuron type has its cell body inside a ganglion? (2 marks)\n(c) Name two organelles found inside the cell body of a neuron besides the nucleus. (2 marks)\n(d) Explain how the myelin sheath affects nerve impulse transmission speed. (1 mark)',
    modelAnswer:
      '(a) 1. Sensory neuron: transmits impulses from sensory organs/receptors to the CNS. 2. Inter neuron: connects sensory neuron to motor neuron completely inside the CNS. 3. Motor neuron: transmits impulses from the CNS to effectors (muscles).\n(b) A ganglion is a collection of neuron cell bodies located outside the CNS. The sensory neuron has its cell body at the middle of nerve fibres inside a ganglion.\n(c) Any two: Mitochondria, Golgi body, Endoplasmic reticulum.\n(d) The myelin sheath increases the speed of nerve impulse transmission along the axon.',
    markingScheme: [
      '3 marks: Correct name + impulse direction for Sensory, Inter, and Motor neurons',
      '2 marks: Definition of ganglion (1) + identifying Sensory neuron (1)',
      '2 marks: Any two organelles inside cell body besides nucleus (Mitochondria, Golgi body, ER)',
      '1 mark: Myelin sheath increases speed of nerve impulse transmission',
    ],
    explanation:
      'Structured questions mirror G.C.E. O/L Paper II format, awarding marks per specific biological point.',
  },
  {
    id: 'ex-str-2',
    category: 'structured_exam',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 4–7 (Activity 1.3)',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'parenchyma',
    topicLabel: 'Plant Permanent Tissues',
    marks: 8,
    difficulty: 'O/L Challenge',
    prompt:
      'A student prepares a thin transverse section of a pumpkin stem (Activity 1.3) and observes regions A, B, and C:\n- Region A: thin-walled living cells with intercellular spaces in cortex and pith.\n- Region B: living elongated cells inner to the epidermis thickened at the corners.\n- Region C: dead evenly lignified cells with narrow lumen.\n(a) Identify tissues A, B, and C. (3 marks)\n(b) State three functions of tissue A with one textbook example for each (p. 5). (3 marks)\n(c) Name the chemical substance deposited in the walls of tissue C and give one textbook example of sclereids (p. 7). (2 marks)',
    modelAnswer:
      '(a) A: Parenchyma, B: Collenchyma, C: Sclerenchyma.\n(b) Any three with p. 5 textbook examples: Photosynthesis (leaf mesophylls / green stems), food storage (potato tuber / carrot / sweet potato / papaw / banana), water storage (Aloe leaves / Bryophyllum leaves / Cactus cladode), or mechanical support to herbaceous plants by turgidity.\n(c) Lignin. Textbook examples of sclereids: endocarp of coconut, Kaduru, or mango fruits; pericarp of guava or pear fruit; seed coat of coffee or dates.',
    markingScheme: [
      '3 marks: Correct identification of A (Parenchyma), B (Collenchyma), C (Sclerenchyma)',
      '3 marks: Three functions of Parenchyma paired with accurate textbook examples',
      '2 marks: Lignin (1) + valid p. 7 sclereid example (1)',
    ],
    explanation:
      'Activity 1.3 stem cross-section identification is a high-frequency O/L structured examination topic.',
  },
  {
    id: 'ex-str-3',
    category: 'structured_exam',
    isTextbookExercise: false,
    textbookRef: 'Chapter 01 · Pages 10 & 12',
    sourceNote: 'Original Practice Question · Not a Past-Paper Question',
    topicId: 'blood-tissue',
    topicLabel: 'Connective & Blood Tissues',
    marks: 8,
    difficulty: 'O/L Challenge',
    prompt:
      '(a) List the four main types of animal tissues in the human body. (2 marks)\n(b) Explain why blood is classified as a special connective tissue. (2 marks)\n(c) State the role of each of the following blood components: (i) Red blood cells (Erythrocytes), (ii) White blood cells (Leucocytes), (iii) Platelets. (3 marks)\n(d) State the third textbook function of blood besides transportation and protection. (1 mark)',
    modelAnswer:
      '(a) Epithelial tissue, Connective tissue, Muscle tissue, Nervous tissue.\n(b) Blood cells are in a fluid matrix (plasma) that is NOT secreted by the blood cells, and fibres appear ONLY during blood clotting.\n(c) (i) Erythrocytes transport respiratory gases (O2); (ii) Leucocytes destroy foreign bodies and microbes by phagocytosis and producing antibodies; (iii) Platelets are cellular fragments involved in blood clotting.\n(d) Maintenance of homeostasis.',
    markingScheme: [
      '2 marks: All four animal tissue types (0.5 each)',
      '2 marks: Fluid matrix not secreted by blood cells (1) + fibres appear only during clotting (1)',
      '3 marks: Accurate functions of Erythrocytes, Leucocytes, and Platelets (1 each)',
      '1 mark: Maintenance of homeostasis',
    ],
    explanation:
      'Covers the complete Animal Tissue introduction and Blood Tissue syllabus requirements.',
  },
];


export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    category: 'definition',
    topicId: 'tissue-definition',
    front: 'Define a living tissue.',
    back: 'A group of cells with a common origin that has been modified to perform particular functions in the body.',
    textbookCue: 'Page 1 · Core Definition',
  },
  {
    id: 'fc-2',
    category: 'definition',
    topicId: 'meristematic-tissues',
    front: 'List all 6 textbook features of meristematic tissues.',
    back: '1. Small sized living cells\n2. No intercellular spaces or intercellular spaces are not prominent\n3. Distinct nucleus in each cell\n4. Absence of large central vacuole (small vacuoles may be present)\n5. Absence of chloroplasts\n6. Large number of mitochondria are present',
    textbookCue: 'Page 3 · Meristematic Features',
  },
  {
    id: 'fc-3',
    category: 'location',
    topicId: 'meristematic-tissues',
    front: 'Where are Apical, Intercalary, and Lateral meristems located?',
    back: '• Apical: Shoot apex, root apex, and axillary buds (increases height/length)\n• Intercalary: At nodes (increases length of internodes)\n• Lateral (Cambium): Lateral regions of dicot stems & roots (increases diameter)',
    textbookCue: 'Page 3 · Figure 1.4',
  },
  {
    id: 'fc-4',
    category: 'function',
    topicId: 'parenchyma',
    front: 'State 4 functions of Parenchyma with textbook examples.',
    back: '1. Photosynthesis (leaves / mesophylls, green stems)\n2. Food storage (potato tuber, carrot, sweet potato, papaw, banana)\n3. Water storage in xerophytes (Aloe leaves, Bryophyllum leaves, Cactus cladode)\n4. Mechanical support to herbaceous plant body (turgidity)',
    textbookCue: 'Page 5 · Parenchyma',
  },
  {
    id: 'fc-5',
    category: 'location',
    topicId: 'collenchyma',
    front: 'What are the structural features and locations of Collenchyma?',
    back: 'Modified parenchyma cells (living, elongated, polygonal in CS), walls thickened at corners with cellulose; intercellular spaces may or may not be present. Located as a cylindrical tissue inner to the epidermis of herbaceous stems and in veins of dicot leaves.',
    textbookCue: 'Page 6 · Figure 1.8',
  },
  {
    id: 'fc-6',
    category: 'definition',
    topicId: 'sclerenchyma',
    front: 'Give textbook examples for Sclerenchyma fibres and Sclereids.',
    back: '• Fibres: Xylem fibres, phloem fibres, coconut fibres, agave fibres, cotton wool.\n• Sclereids: Endocarp of coconut, Kaduru, and mango fruits; pericarp of guava fruit; pear fruit; seed coat of coffee and dates.',
    textbookCue: 'Page 7 · Figure 1.9',
  },
  {
    id: 'fc-7',
    category: 'difference',
    topicId: 'xylem',
    front: 'Which cell types make up Xylem, and which one is living?',
    back: '1. Vessel elements (dead)\n2. Tracheids (dead)\n3. Xylem fibres (narrower & shorter than tracheids; dead)\n4. Xylem parenchyma (ONLY LIVING cell in xylem)',
    textbookCue: 'Pages 8–9 · Figure 1.11',
  },
  {
    id: 'fc-8',
    category: 'difference',
    topicId: 'phloem',
    front: 'Which cell types make up Phloem, and which one is dead?',
    back: '1. Sieve tube elements (living, no nucleus)\n2. Companion cells (living, nucleated — controls sieve tube)\n3. Phloem parenchyma (living)\n4. Phloem fibres (dead cells scattered in phloem tissue)',
    textbookCue: 'Page 9 · Figures 1.12 & 1.13',
  },
  {
    id: 'fc-9',
    category: 'function',
    topicId: 'epithelial-tissue',
    front: 'Name the 5 textbook functions & 5 locations of Epithelial Tissue.',
    back: 'Functions: Protection, Absorption, Perception of stimuli, Secretion (mucous), Filtration.\nLocations: Wall of blood capillaries, Thyroid gland, Lining of nasal cavity, Wall of urinary bladder, Skin.',
    textbookCue: 'Page 11 · Epithelial Tissue',
  },
  {
    id: 'fc-10',
    category: 'definition',
    topicId: 'blood-tissue',
    front: 'Why is Blood considered a special connective tissue?',
    back: 'Its cells are in a fluid matrix (plasma) NOT secreted by the blood cells, and fibres appear ONLY during blood clotting.',
    textbookCue: 'Page 12 · Figure 1.17',
  },
  {
    id: 'fc-11',
    category: 'difference',
    topicId: 'muscle-comparison',
    front: 'Compare Smooth, Skeletal, and Cardiac muscle.',
    back: '• Smooth: Spindle, unbranched, uninucleate, non-striated, involuntary\n• Skeletal: Long cylindrical, unbranched, multinucleate peripheral nuclei, striated, voluntary\n• Cardiac: Short branched, uninucleate, striated, intercalated discs, involuntary, never fatigues',
    textbookCue: 'Pages 13–14 · Assignment 1.2',
  },
  {
    id: 'fc-12',
    category: 'location',
    topicId: 'neuron-types',
    front: 'Where are the cell bodies of Sensory, Inter, and Motor neurons located?',
    back: '• Sensory neuron: At middle of nerve fibres inside a ganglion (outside CNS); dendrites at sensory organs, axon in CNS\n• Inter neuron: Completely within CNS (short axons, many dendrites)\n• Motor neuron: Inside CNS; long axon (sometimes > 1 m)',
    textbookCue: 'Pages 15–16 · Figure 1.22',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Tissue',
    category: 'General',
    definition: 'A group of cells with a common origin that has been modified to perform particular functions in the body.',
    textbookContext: 'Page 1 — Foundation concept of Chapter 01.',
  },
  {
    term: 'Meristematic Tissue',
    category: 'Plant Tissues',
    definition: 'Plant tissue whose cells divide actively by mitosis to produce new cells for growth.',
    textbookContext: 'Pages 2–3 — Divided into Apical, Intercalary, and Lateral meristems.',
  },
  {
    term: 'Cambium',
    category: 'Plant Tissues',
    definition: 'A lateral meristem in dicotyledonous plant stems and roots that increases the diameter of stem and root.',
    textbookContext: 'Page 3 — Responsible for increasing diameter in dicots.',
  },
  {
    term: 'Parenchyma',
    category: 'Plant Tissues',
    definition: 'Simple permanent living tissue with thin cell walls, large central vacuole, and prominent intercellular spaces.',
    textbookContext: 'Page 5 — Photosynthesis, food/water storage, mechanical support.',
  },
  {
    term: 'Collenchyma',
    category: 'Plant Tissues',
    definition: 'Modified parenchyma (living elongated cells, polygonal in cross-section) thickened at corners with cellulose.',
    textbookContext: 'Page 6 — Support inner to herbaceous stem epidermis and in dicot leaf veins.',
  },
  {
    term: 'Lignification',
    category: 'Plant Tissues',
    definition: 'Deposition of lignin in cell walls, causing sclerenchyma, xylem vessels, tracheids, and fibres to become dead.',
    textbookContext: 'Pages 7–8 — Provides mechanical support.',
  },
  {
    term: 'Sclereids',
    category: 'Plant Tissues',
    definition: 'Thick-walled lignified dead sclerenchyma cells with pits and a narrow lumen.',
    textbookContext: 'Page 7 — Coconut/Kaduru/mango endocarp, guava/pear pericarp, coffee/date seed coat.',
  },
  {
    term: 'Translocation',
    category: 'Plant Tissues',
    definition: 'Transport of synthesized food (mainly sucrose) as a solution from leaves to other parts of the plant through phloem.',
    textbookContext: 'Page 9 — Primary function of Phloem tissue.',
  },
  {
    term: 'Sieve Plate',
    category: 'Plant Tissues',
    definition: 'Incompletely dissolved cross wall between adjacent phloem sieve tube elements containing sieve plate pores.',
    textbookContext: 'Page 9 — Figure 1.12.',
  },
  {
    term: 'Companion Cell',
    category: 'Plant Tissues',
    definition: 'Elongated nucleated living cell beside a sieve tube element whose nucleus controls the activities of the sieve tube element.',
    textbookContext: 'Page 9 — Figure 1.12.',
  },
  {
    term: 'Basement Membrane',
    category: 'Animal Tissues',
    definition: 'Non-cellular membrane upon which epithelial tissue cells rest.',
    textbookContext: 'Page 11 — Figure 1.15.',
  },
  {
    term: 'Matrix',
    category: 'Animal Tissues',
    definition: 'Non-living extracellular ground substance containing fibres in which connective tissue cells are embedded (fluid plasma in blood).',
    textbookContext: 'Page 12 — Connective tissue and Blood tissue.',
  },
  {
    term: 'Phagocytosis',
    category: 'Animal Tissues',
    definition: 'Process by which white blood cells (leucocytes) engulf and destroy foreign bodies and microbes.',
    textbookContext: 'Page 12 — Protective function of Blood tissue.',
  },
  {
    term: 'Intercalated Disc',
    category: 'Animal Tissues',
    definition: 'Specialized junction present among adjacent cardiac muscle cells.',
    textbookContext: 'Page 14 — Unique feature of Cardiac muscle (Figure 1.20).',
  },
  {
    term: 'Neuron (Neurone)',
    category: 'Animal Tissues',
    definition: 'The structural and functional unit of nervous tissue that receives and transmits nerve impulses.',
    textbookContext: 'Page 15 — Composed of cell body, dendrites, and axon (Figure 1.21).',
  },
  {
    term: 'Myelin Sheath',
    category: 'Animal Tissues',
    definition: 'Insulating layer around axons that increases the speed of nerve impulse transmission.',
    textbookContext: 'Page 15 — Interrupted periodically by Nodes of Ranvier.',
  },
  {
    term: 'Nodes of Ranvier',
    category: 'Animal Tissues',
    definition: 'Unmyelinated gaps along the myelin sheath of an axon.',
    textbookContext: 'Page 15 — Figure 1.21.',
  },
  {
    term: 'Ganglion',
    category: 'Animal Tissues',
    definition: 'A collection of neuron cell bodies outside the Central Nervous System.',
    textbookContext: 'Pages 15–16 — Houses cell bodies of sensory neurons.',
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'badge-first-checkpoint',
    title: 'Cellular Initiate',
    description: 'Complete your first textbook lesson mastery checkpoint.',
    xpBonus: 50,
    iconName: 'Sparkles',
  },
  {
    id: 'badge-botanist',
    title: 'Plant Histology Scholar',
    description: 'Complete all 10 Plant Tissue lessons with verified checkpoints.',
    xpBonus: 150,
    iconName: 'Sprout',
  },
  {
    id: 'badge-zoologist',
    title: 'Animal Tissue Specialist',
    description: 'Complete all 11 Animal Tissue lessons with verified checkpoints.',
    xpBonus: 150,
    iconName: 'HeartPulse',
  },
  {
    id: 'badge-microscopist',
    title: 'Optical Microscopist',
    description: 'Correctly identify 4 specimens in the Virtual Microscope.',
    xpBonus: 100,
    iconName: 'Microscope',
  },
  {
    id: 'badge-3d-explorer',
    title: 'Spatial Lab Researcher',
    description: 'Complete interactive tasks in at least 3 different 3D Laboratories.',
    xpBonus: 120,
    iconName: 'Box',
  },
  {
    id: 'badge-practical',
    title: 'Practical Scientist',
    description: 'Complete all 3 textbook activities (1.1–1.3) and both assignments (1.1–1.2).',
    xpBonus: 120,
    iconName: 'FlaskConical',
  },
  {
    id: 'badge-exam-ace',
    title: 'O/L Exam Ready',
    description: 'Score 80% or higher on a multi-question Exam Arena session.',
    xpBonus: 150,
    iconName: 'Award',
  },
];
