import { Lesson } from '../types/curriculum';

export const ANIMAL_LESSONS: Lesson[] = [
  {
    id: 'animal-overview',
    number: 11,
    domain: 'animal',
    title: 'Four Main Animal Tissue Types',
    textbookPages: 'Page 10',
    summary:
      'Introduction to animal tissues in multicellular animals and the human body (Figure 1.14): Epithelial, Connective, Muscle, and Nervous tissues.',
    relatedFigures: ['fig-1-14'],
    relatedLab: 'human-tissue-lab',
    subsections: [
      {
        heading: 'Classification of Animal Tissues',
        textbookFacts: [
          'Groups of cells with a common origin modified to perform a particular function in the multicellular animal body are known as animal tissues.',
          'Example: The human body is made up of about 210 different types of cells.',
          'According to structure and function, animal tissues are divided into four main types:',
          '1. Epithelial tissue',
          '2. Connective tissue',
          '3. Muscle tissue',
          '4. Nervous tissue',
        ],
        simpleClarification:
          'Every organ in the human body—for example, your stomach, heart, or arm—is built from combinations of these 4 master tissue families working together.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-11-1',
        question: 'Which list correctly names the four main types of animal tissues in the Grade 11 syllabus?',
        options: [
          'Meristematic, Parenchyma, Xylem, Phloem',
          'Epithelial, Connective, Muscle, Nervous',
          'Epidermal, Blood, Bone, Cardiac',
          'Squamous, Cuboidal, Columnar, Sensory',
        ],
        correctIndex: 1,
        explanation:
          'Animal tissues are grouped into four main types: Epithelial, Connective, Muscle, and Nervous tissues.',
      },
    ],
  },
  {
    id: 'epithelial-tissue',
    number: 12,
    domain: 'animal',
    title: 'Epithelial Tissue',
    textbookPages: 'Page 11',
    summary:
      'Structure of epithelial tissue, basement membrane, key features, classification by cell shape and number of layers, all 5 textbook locations, and all 5 functions (Fig. 1.15).',
    relatedFigures: ['fig-1-15'],
    relatedLab: 'human-tissue-lab',
    subsections: [
      {
        heading: 'Structure, Basement Membrane & Features',
        textbookFacts: [
          'Epithelial tissue covers the internal and external surfaces of the animal body.',
          'Cells are arranged tightly close together without intercellular spaces.',
          'Cells rest on a non-cellular basement membrane.',
          'Epithelial tissue does not possess a blood supply, though it receives a nerve supply.',
          'Cells have a high ability of cell division to replace worn-out cells.',
        ],
        keyTerms: [
          {
            term: 'Basement Membrane',
            meaning:
              'A non-cellular membrane upon which epithelial tissue cells rest.',
          },
        ],
      },
      {
        heading: 'Classification & Locations (All 5 Textbook Locations on Page 11)',
        textbookFacts: [
          'Epithelial tissues are classified according to the shape of the cell and the number of cell layers (Figure 1.15).',
          'Textbook Locations of Epithelial Tissue:',
          '1. Wall of blood capillaries',
          '2. Thyroid gland',
          '3. Lining of nasal cavity',
          '4. Wall of urinary bladder',
          '5. Skin (Epidermis)',
        ],
        simpleClarification:
          'By number of layers, epithelia may be single-layered (simple) or multi-layered (stratified). By cell shape, common forms include flat squamous (e.g., capillaries), cube-shaped cuboidal (e.g., thyroid gland), and tall columnar (e.g., digestive/respiratory linings).',
      },
      {
        heading: 'Five Textbook Functions of Epithelial Tissue',
        textbookFacts: [
          '1. Protection: Protects internal organs from pressure, friction, and microbes (e.g., skin epidermis).',
          '2. Absorption: Absorbs digested end products in the digestive tract.',
          '3. Perception of stimuli: Specialized epithelia on the tongue and nose detect taste and smell senses.',
          '4. Secretion: Secretion of mucous by the lining epithelium of the respiratory tract.',
          '5. Filtration: Allows filtration of substances (e.g., wall of blood capillaries).',
        ],
        simpleClarification:
          'Remember the 5 functions of Epithelial Tissue using the memory cue P-A-P-S-F: Protection, Absorption, Perception of stimuli, Secretion, Filtration.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-12-1',
        question: 'Upon which structure do epithelial cells always rest?',
        options: [
          'Intercalated disc',
          'Myelin sheath',
          'Basement membrane',
          'Lignified wall',
        ],
        correctIndex: 2,
        explanation:
          'Epithelial tissue consists of tightly packed cells resting on a non-cellular basement membrane.',
      },
      {
        id: 'cp-12-2',
        question: 'Which textbook list names only locations where epithelial tissue is found (page 11)?',
        options: [
          'Bicep muscle, Tricep muscle, Facial muscles, Heart',
          'Wall of blood capillaries, Thyroid gland, Lining of nasal cavity, Wall of urinary bladder, Skin',
          'Xylem vessels, Phloem sieve tubes, Cambium, Root cap',
          'Connective tissue under skin, Cartilage, Compact bone, Tendon',
        ],
        correctIndex: 1,
        explanation:
          'Page 11 of the textbook lists: Wall of blood capillaries, Thyroid gland, Lining of nasal cavity, Wall of urinary bladder, and Skin.',
      },
    ],
  },
  {
    id: 'connective-tissue',
    number: 13,
    domain: 'animal',
    title: 'Connective Tissue',
    textbookPages: 'Page 12',
    summary:
      'Structure of connective tissues (cells, fibres, and matrix), nerve and blood supply, textbook examples (Blood tissue, Bone tissue), and structures shown in a human arm (Figure 1.16).',
    relatedFigures: ['fig-1-16'],
    relatedLab: 'human-tissue-lab',
    subsections: [
      {
        heading: 'Three Components of Connective Tissue',
        textbookFacts: [
          'Connective tissue is composed of cells, fibres, and an extracellular matrix.',
          '1. Cells: Different specialized cells suspended within the matrix.',
          '2. Fibres: Protein fibres present in the matrix.',
          '3. Matrix: Non-living ground substance secreted by connective tissue cells (except in blood).',
        ],
      },
      {
        heading: 'Supply, Locations & Functions (Figure 1.16)',
        textbookFacts: [
          'Most connective tissues possess both a nerve supply and a blood supply.',
          'Main functions: Connects tissues and organs together, and provides support to the body.',
          'Textbook Examples: Blood tissue, Bone tissue (plus Cartilage and Connective tissue under skin shown in Figure 1.16).',
        ],
        simpleClarification:
          'Unlike epithelial cells that are packed shoulder-to-shoulder, connective tissue cells are spaced apart in a matrix filled with fibres—for instance, hard calcified matrix in bone, rubbery matrix in cartilage, loose connective tissue under skin, and fluid plasma in blood.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-13-1',
        question: 'Which three structural components generally make up connective tissue?',
        options: [
          'Axons, dendrites, and myelin sheath',
          'Cells, fibres, and matrix',
          'Sieve tubes, companion cells, and pores',
          'Basement membrane, cilia, and microvilli',
        ],
        correctIndex: 1,
        explanation:
          'Connective tissue consists of cells, fibres, and an extracellular matrix.',
      },
    ],
  },
  {
    id: 'blood-tissue',
    number: 14,
    domain: 'animal',
    title: 'Blood Tissue',
    textbookPages: 'Page 12',
    summary:
      'Blood as a special connective tissue: plasma matrix, red blood cells (erythrocytes), white blood cells (leucocytes), cellular fragments (platelets), clotting fibres, and all three textbook functions (Fig. 1.17).',
    relatedFigures: ['fig-1-17'],
    relatedLab: 'human-tissue-lab',
    subsections: [
      {
        heading: 'Why Blood is a Special Connective Tissue',
        textbookFacts: [
          'Blood is a special connective tissue with a fluid matrix called plasma.',
          'Unlike other connective tissues, the matrix (plasma) is NOT secreted by the blood cells.',
          'Fibres appear in blood tissue ONLY during blood clotting.',
        ],
      },
      {
        heading: 'Components of Blood Tissue (Figure 1.17)',
        textbookFacts: [
          '1. Plasma: Fluid extracellular matrix.',
          '2. Red Blood Cells (Erythrocytes): Specialized cells for oxygen transport.',
          '3. White Blood Cells (Leucocytes): Nucleated immune cells.',
          '4. Platelets: Cellular fragments involved in blood clotting.',
        ],
        simpleClarification:
          'In blood, plasma makes up the fluid portion (~55%, mostly water with dissolved proteins, nutrients, hormones, and wastes), mature mammalian RBCs are biconcave without a nucleus and carry haemoglobin (as oxyhaemoglobin), and platelets convert soluble plasma factors into fibrin fibres to clot wounds.',
        comparisonTable: {
          headers: ['Blood Component', 'Textbook Description', 'Primary Role'],
          rows: [
            ['Plasma', 'Fluid matrix (not secreted by blood cells)', 'Carries cells, nutrients, hormones, excretory materials, and heat'],
            ['Red blood cells (Erythrocytes)', 'Disc-shaped cells', 'Transport of respiratory gases (O2)'],
            ['White blood cells (Leucocytes)', 'Nucleated immune cells', 'Destroy foreign bodies/microbes by phagocytosis and producing antibodies'],
            ['Platelets', 'Cellular fragments', 'Blood clotting (fibres appear only during clotting)'],
          ],
        },
      },
      {
        heading: 'Three Main Functions of Blood (Page 12)',
        textbookFacts: [
          '1. Transportation: Transports respiratory gases, nutrients, excretory materials, and hormones.',
          '2. Protection: White blood cells destroy foreign bodies and microbes by phagocytosis and by producing antibodies.',
          '3. Maintenance of homeostasis.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-14-1',
        question: 'Why is blood classified as a special connective tissue in the textbook?',
        options: [
          'Its cells are tightly packed on a basement membrane',
          'Its fluid matrix (plasma) is not secreted by blood cells, and fibres appear only during blood clotting',
          'All blood cells contain multiple peripheral nuclei',
          'It conducts electrical impulses across synapses',
        ],
        correctIndex: 1,
        explanation:
          'Blood has a fluid matrix (plasma) not secreted by blood cells themselves, and protein fibres (fibrin) form only during clotting.',
      },
      {
        id: 'cp-14-2',
        question: 'Which blood cells carry out phagocytosis and produce antibodies to protect the body?',
        options: [
          'Erythrocytes',
          'Platelets',
          'Leucocytes (White blood cells)',
          'Plasma proteins',
        ],
        correctIndex: 2,
        explanation:
          'Leucocytes (white blood cells) protect the body by engulfing pathogens (phagocytosis) and producing antibodies.',
      },
    ],
  },
  {
    id: 'muscle-overview',
    number: 15,
    domain: 'animal',
    title: 'Muscle Tissue Overview',
    textbookPages: 'Page 13',
    summary:
      'General features of muscle tissue (good blood supply unlike epithelial tissue, high rate of oxygen/nutrient delivery, role as effector in coordination) and classification into Smooth, Skeletal, and Cardiac muscle tissues.',
    relatedFigures: ['fig-1-18', 'fig-1-19', 'fig-1-20'],
    relatedLab: 'muscle-lab',
    subsections: [
      {
        heading: 'General Features of Muscle Tissue (Page 13)',
        textbookFacts: [
          'Muscle tissue is composed of elongated cells called muscle fibres specialized to contract and relax.',
          'Unlike epithelial tissue, muscle tissue possesses a good blood supply.',
          'Therefore, muscle tissue receives oxygen and nutrients at a high rate.',
          'Muscle tissue acts as one of the effectors in responding in coordination.',
          'According to structure and function, muscle tissue is divided into three types: Smooth muscle tissue, Skeletal muscle tissue, and Cardiac muscle tissue.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-15-1',
        question: 'What is the fundamental property shared by all three types of muscle tissue?',
        options: [
          'Secretion of digestive enzymes',
          'Ability to contract and relax to produce movement',
          'Lignification of cell walls',
          'Filtration of blood plasma',
        ],
        correctIndex: 1,
        explanation:
          'All muscle tissues consist of muscle fibres specialized for contraction and relaxation.',
      },
    ],
  },
  {
    id: 'smooth-muscle',
    number: 16,
    domain: 'animal',
    title: 'Smooth Muscle Tissue',
    textbookPages: 'Page 13',
    summary:
      'Detailed study of smooth muscle (Fig. 1.18): spindle shape, single central nucleus, absence of striations, locations (digestive tract, uterus, blood vessels, bladder), involuntary control, and no easy fatigue.',
    relatedFigures: ['fig-1-18'],
    relatedLab: 'muscle-lab',
    subsections: [
      {
        heading: 'Structural Features (Figure 1.18)',
        textbookFacts: [
          'Cells are spindle-shaped and unbranched.',
          'Each cell contains a single, centrally located nucleus.',
          'Cross striations are ABSENT (non-striated).',
        ],
      },
      {
        heading: 'Locations & Functional Characteristics',
        textbookFacts: [
          'Locations: Found in the walls of the digestive tract, uterus, blood vessels, and bladder.',
          'Control: Involuntarily controlled (not under conscious will).',
          'Contraction & Fatigue: Does NOT become fatigued easily.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-16-1',
        question: 'Which set of features accurately describes Smooth Muscle cells?',
        options: [
          'Cylindrical, multinucleated, striated, voluntary',
          'Spindle-shaped, single central nucleus, non-striated, involuntary',
          'Branched, intercalated discs, faint striations, found only in the heart',
          'Star-shaped with long myelinated axons',
        ],
        correctIndex: 1,
        explanation:
          'Smooth muscle cells are spindle-shaped, uninucleate (central nucleus), lack striations, and work involuntarily without fatiguing easily.',
      },
    ],
  },
  {
    id: 'skeletal-muscle',
    number: 17,
    domain: 'animal',
    title: 'Skeletal Muscle Tissue',
    textbookPages: 'Page 14',
    summary:
      'Detailed study of skeletal muscle (Fig. 1.19): long cylindrical unbranched fibres, multinucleate peripheral nuclei, cross striations, locomotion and movements of chordates, voluntary control, fatigue, and textbook examples.',
    relatedFigures: ['fig-1-19'],
    relatedLab: 'muscle-lab',
    subsections: [
      {
        heading: 'Structural Features (Figure 1.19)',
        textbookFacts: [
          'Consists of long, cylindrical, unbranched skeletal muscle fibres.',
          'Each fibre is multinucleate with nuclei located at the periphery (just beneath the plasma membrane).',
          'Distinct cross striations are present.',
          'Contains abundant mitochondria to supply energy for contraction.',
        ],
      },
      {
        heading: 'Function, Control, Fatigue & Examples (Page 14)',
        textbookFacts: [
          'Function: Helps in locomotion and movements of chordates (attached to bones).',
          'Control: Voluntarily controlled.',
          'Fatigue: Becomes fatigued easily.',
          'Textbook Examples: Bicep muscle, Tricep muscle, Muscles in leg, Facial muscles.',
        ],
        simpleClarification:
          'Other muscles under conscious control attached to the skeleton, such as thigh muscles or tongue muscles, are also examples of skeletal muscle.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-17-1',
        question: 'Where are the nuclei located in a skeletal muscle fibre, and how many are present?',
        options: [
          'A single nucleus located at the centre',
          'Multiple nuclei located at the periphery',
          'No nuclei at maturity',
          'Two nuclei inside an intercalated disc',
        ],
        correctIndex: 1,
        explanation:
          'Skeletal muscle fibres are multinucleated with nuclei positioned at the periphery of the cylindrical fibre.',
      },
    ],
  },
  {
    id: 'cardiac-muscle',
    number: 18,
    domain: 'animal',
    title: 'Cardiac Muscle Tissue',
    textbookPages: 'Page 14',
    summary:
      'Detailed study of cardiac muscle (Fig. 1.20): exclusively in vertebrate heart, uninucleate, striated, short branched cells, intercalated discs, never become fatigued, contract rhythmically, and involuntarily controlled.',
    relatedFigures: ['fig-1-20'],
    relatedLab: 'muscle-lab',
    subsections: [
      {
        heading: 'Structural Features (Figure 1.20)',
        textbookFacts: [
          'Found EXCLUSIVELY in the vertebrate heart.',
          'Cells are short and branched.',
          'Uninucleate (single nucleus per cell).',
          'Striated (cross striations present).',
          'Intercalated discs are present among adjacent cells.',
        ],
        keyTerms: [
          {
            term: 'Intercalated Discs',
            meaning:
              'Specialized junctions present among cardiac muscle cells connecting them end-to-end for rhythmic coordinated contraction.',
          },
        ],
      },
      {
        heading: 'Rhythmic Contraction, Control & Fatigue Resistance',
        textbookFacts: [
          'Involuntarily controlled.',
          'Contract rhythmically.',
          'Never become fatigued.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-18-1',
        question: 'Which unique structural feature connects adjacent cardiac muscle cells to coordinate rhythmic contraction?',
        options: [
          'Sieve plates',
          'Basement membrane',
          'Intercalated discs',
          'Nodes of Ranvier',
        ],
        correctIndex: 2,
        explanation:
          'Intercalated discs join cardiac muscle cells end-to-end, enabling rapid signal conduction and synchronized rhythmic heartbeats.',
      },
    ],
  },
  {
    id: 'muscle-comparison',
    number: 19,
    domain: 'animal',
    title: 'Comparison of Muscle Tissue Types',
    textbookPages: 'Pages 13–14 (Assignment 1.2)',
    summary:
      'Complete side-by-side comparison of Smooth, Skeletal, and Cardiac muscle tissues covering shape, branching, nuclei, striations, intercalated discs, control, fatigue, and locations.',
    relatedFigures: ['fig-1-18', 'fig-1-19', 'fig-1-20'],
    relatedLab: 'muscle-lab',
    subsections: [
      {
        heading: 'Complete Three-Muscle Comparison (Assignment 1.2)',
        textbookFacts: [
          'Assignment 1.2 compares Smooth, Skeletal, and Cardiac muscle tissues across all anatomical and physiological characteristics.',
        ],
        comparisonTable: {
          headers: ['Characteristic', 'Smooth Muscle', 'Skeletal Muscle', 'Cardiac Muscle'],
          rows: [
            ['Cell Shape', 'Spindle-shaped', 'Long, cylindrical', 'Short, cylindrical'],
            ['Branching', 'Unbranched', 'Unbranched', 'Branched'],
            ['Nucleus', 'Single, central nucleus (uninucleate)', 'Multinucleate, peripheral nuclei', 'Single, central nucleus (uninucleate)'],
            ['Striations', 'Absent (non-striated)', 'Present', 'Present'],
            ['Intercalated Discs', 'Absent', 'Absent', 'Present'],
            ['Nervous Control', 'Involuntary', 'Voluntary', 'Involuntary (contract rhythmically)'],
            ['Fatigue', 'Does not fatigue easily', 'Becomes fatigued easily', 'Never becomes fatigued'],
            ['Examples / Location', 'Walls of digestive tract, uterus, blood vessels, bladder', 'Bicep, Tricep, Muscles in leg, Facial muscles', 'Exclusively in vertebrate heart'],
          ],
        },
      },
    ],
    checkpoint: [
      {
        id: 'cp-19-1',
        question: 'Which pair of muscle tissues are BOTH involuntary in action?',
        options: [
          'Skeletal and Cardiac',
          'Smooth and Skeletal',
          'Smooth and Cardiac',
          'Only Skeletal',
        ],
        correctIndex: 2,
        explanation:
          'Both smooth muscle and cardiac muscle operate involuntarily; only skeletal muscle is under voluntary control.',
      },
    ],
  },
  {
    id: 'nervous-tissue',
    number: 20,
    domain: 'animal',
    title: 'Nervous Tissue & Neuron Structure',
    textbookPages: 'Page 15',
    summary:
      'Nervous tissue, structural & functional unit (neuron / neurone), cell body organelles (nucleus, mitochondria, Golgi body, ER), dendrites, axon, myelin sheath, Nodes of Ranvier, and synapsis vesicles (Fig. 1.21).',
    relatedFigures: ['fig-1-21'],
    relatedLab: 'neuron-lab',
    subsections: [
      {
        heading: 'Neuron Definition & Cell Body Organelles',
        textbookFacts: [
          'The structural and functional unit of nervous tissue is the nerve cell, called a neuron (neurone).',
          'Nervous tissue receives information from receptors (eye, ear, nose, tongue, skin) or another neuron and transmits it to an effector (such as muscles) or another neuron.',
          'Cell Body: Contains cytoplasm, a nucleus, mitochondria, Golgi body, and endoplasmic reticulum.',
        ],
      },
      {
        heading: 'Nerve Fibres, Myelin Sheath & Speed of Transmission',
        textbookFacts: [
          'Dendrites: Short processes that receive impulses and transmit them toward the cell body.',
          'Axon: Single long nerve fibre transmitting impulses away from the cell body toward synapsis vesicles / axon terminals.',
          'Myelin Sheath: Fatty insulating layer covering many axons.',
          'Nodes of Ranvier: Unmyelinated gaps along the myelin sheath.',
          'Speed of Transmission: The myelin sheath increases the speed of nerve impulse transmission along the axon.',
        ],
        simpleClarification:
          'Think of the myelin sheath as plastic insulation on an electrical wire, and Nodes of Ranvier as booster stations that let the nerve impulse jump rapidly from node to node (saltatory conduction).',
      },
    ],
    checkpoint: [
      {
        id: 'cp-20-1',
        question: 'Which structure increases the speed of nerve impulse transmission along an axon?',
        options: [
          'Intercalated discs',
          'Myelin sheath interrupted by Nodes of Ranvier',
          'Large central vacuole',
          'Sieve plates',
        ],
        correctIndex: 1,
        explanation:
          'The insulating myelin sheath with gaps (Nodes of Ranvier) significantly increases the speed of nerve impulse transmission along the axon.',
      },
      {
        id: 'cp-20-2',
        question: 'What is the direction of nerve impulse flow in a neuron?',
        options: [
          'Axon → Cell body → Dendrites',
          'Dendrites → Cell body → Axon',
          'Nucleus → Myelin sheath → Dendrites',
          'Mitochondria → Golgi body → Receptor',
        ],
        correctIndex: 1,
        explanation:
          'Dendrites receive signals and carry impulses toward the cell body, while the axon transmits impulses away from the cell body.',
      },
    ],
  },
  {
    id: 'neuron-types',
    number: 21,
    domain: 'animal',
    title: 'Types of Neurons & Ganglion',
    textbookPages: 'Pages 15–16',
    summary:
      'Comparison of Sensory neurons, Interneurons, and Motor neurons (Fig. 1.22), plus the textbook Extra knowledge details on cell body location, ganglion, dendrites/axon locations, and axon length.',
    relatedFigures: ['fig-1-22'],
    relatedLab: 'neuron-lab',
    subsections: [
      {
        heading: 'Three Types of Neurons & Extra Knowledge Box (Pages 15–16)',
        textbookFacts: [
          '1. Sensory Neuron: Transmits nerve impulses from sensory organs (receptors: eye, ear, nose, tongue, skin) to the Central Nervous System (CNS). Its cell body is located at the middle of the nerve fibres inside a ganglion (outside the CNS), with dendrites at sensory organs and axon in the CNS.',
          '2. Inter Neuron (Interneuron): Located completely within the Central Nervous System (CNS). Has short axons and many dendrites; connects sensory neurons to motor neurons.',
          '3. Motor Neuron: Transmits nerve impulses from the Central Nervous System to effectors (muscles). Has its cell body inside the CNS and a long axon (sometimes more than 1 m in length).',
          'Ganglion: A collection of neuron cell bodies outside the Central Nervous System.',
        ],
        comparisonTable: {
          headers: ['Feature', 'Sensory Neuron', 'Inter Neuron', 'Motor Neuron'],
          rows: [
            ['Direction of Impulse', 'Receptor → CNS', 'Sensory neuron → Motor neuron (inside CNS)', 'CNS → Effector (muscles)'],
            ['Location of Cell Body', 'At middle of nerve fibres inside a ganglion (outside CNS)', 'Completely within CNS', 'Inside CNS (star-shaped cell body)'],
            ['Dendrites & Axon (Extra knowledge, p. 16)', 'Dendrites at sensory organs; axon in CNS', 'Whole neuron within CNS; short axons & many dendrites', 'Long axon (sometimes > 1 m in length)'],
            ['Primary Function', 'Carries sensory information to CNS', 'Relays impulses inside CNS', 'Transmits impulses to effectors'],
          ],
        },
      },
    ],
    checkpoint: [
      {
        id: 'cp-21-1',
        question: 'What is a ganglion?',
        options: [
          'A gap in the myelin sheath along an axon',
          'A cluster of neuron cell bodies located outside the Central Nervous System',
          'A junction between two cardiac muscle cells',
          'The region of active mitosis at a root tip',
        ],
        correctIndex: 1,
        explanation:
          'A ganglion is a collection of neuron cell bodies located outside the Central Nervous System, typically housing sensory neuron cell bodies.',
      },
      {
        id: 'cp-21-2',
        question: 'Which neuron has a star-shaped cell body located inside the CNS and transmits impulses to effectors?',
        options: [
          'Sensory neuron',
          'Interneuron',
          'Motor neuron',
          'Epithelial receptor cell',
        ],
        correctIndex: 2,
        explanation:
          'A motor neuron has a star-shaped cell body inside the CNS and a long axon carrying impulses away from the CNS to muscles or glands (effectors).',
      },
    ],
  },
];
