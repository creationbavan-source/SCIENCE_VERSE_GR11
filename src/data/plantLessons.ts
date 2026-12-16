import { Lesson } from '../types/curriculum';

export const PLANT_LESSONS: Lesson[] = [
  {
    id: 'tissue-definition',
    number: 1,
    domain: 'plant',
    title: 'Definition of a Tissue',
    textbookPages: 'Page 1',
    summary:
      'Introduction to cellular organization in multicellular organisms, microscopic observation of plant specimens (Activity 1.1, Fig. 1.1), and the formal textbook definition of a living tissue.',
    relatedFigures: ['fig-1-1'],
    relatedLab: 'plant-cell-lab',
    subsections: [
      {
        heading: 'From Cells to Tissues',
        textbookFacts: [
          'The structural and functional unit of all living organisms is the cell.',
          'In unicellular organisms, a single cell performs all life processes.',
          'In multicellular organisms, different groups of cells become specialized and modified to perform particular functions efficiently.',
          'When thin sections of plant parts (lower epidermis of betel leaf, potato tuber, and cross-section of a Balsam stem) are observed under an optical microscope (Activity 1.1, Fig. 1.1), cells of different shapes, sizes, and arrangements can be observed.',
        ],
        simpleClarification:
          'Think of a multicellular plant or animal like a hospital or factory: instead of one worker doing every job, specialized teams handle distinct tasks. Each specialized team of cells with a common origin is a tissue.',
        examples: [
          'Lower epidermis of a betel leaf — closely packed epidermal cells with stomata.',
          'Potato tuber section — large, thin-walled cells containing starch grains.',
          'Cross-section of a Balsam stem — organized tissue layers including epidermis, cortex, and vascular regions.',
        ],
      },
      {
        heading: 'Textbook Definition of a Tissue',
        textbookFacts: [
          'A group of cells with a common origin that has been modified to perform particular functions in the body is known as a tissue.',
          'Living tissues are broadly studied under Plant Tissues (1.1) and Animal Tissues (1.2).',
        ],
        keyTerms: [
          {
            term: 'Tissue',
            meaning:
              'A group of cells with a common origin that has been modified to perform particular functions in the body.',
          },
          {
            term: 'Common Origin',
            meaning:
              'Cells arising from the same ancestral dividing cell group during growth and development.',
          },
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-1-1',
        question: 'Which statement accurately defines a living tissue according to the Grade 11 textbook?',
        options: [
          'Any random collection of cells found inside an organ',
          'A group of cells with a common origin modified to perform a specific function',
          'A single large cell that performs all life functions',
          'Only dead cells that provide mechanical strength to stems',
        ],
        correctIndex: 1,
        explanation:
          'A tissue is defined as a group of cells with a common origin that are modified to perform a specific function.',
      },
      {
        id: 'cp-1-2',
        question: 'Which three plant materials are used in Activity 1.1 to observe different plant tissues?',
        options: [
          'Mango seed coat, coconut husk, and pine needle',
          'Betel leaf lower epidermis, potato tuber section, and Balsam stem cross-section',
          'Banyan prop root, Pandanus stilt root, and grass node',
          'Pumpkin stem, guava fruit flesh, and lotus petiole',
        ],
        correctIndex: 1,
        explanation:
          'Activity 1.1 uses thin peels/sections of the lower epidermis of betel leaf, a potato tuber, and a Balsam stem under an optical microscope.',
      },
    ],
  },
  {
    id: 'plant-classification',
    number: 2,
    domain: 'plant',
    title: 'Classification of Plant Tissues',
    textbookPages: 'Pages 2 & 4',
    summary:
      'Broad classification of plant tissues into Meristematic and Permanent tissues based on cell division ability (p. 2), and subdivision of Permanent tissues into Simple and Complex permanent tissues (p. 4).',
    relatedFigures: ['fig-1-2', 'fig-1-3', 'fig-1-4'],
    relatedLab: 'meristem-growth-lab',
    subsections: [
      {
        heading: 'Basis of Classification',
        textbookFacts: [
          'Based on the ability of cells to divide, plant tissues are divided into two main groups: Meristematic tissues and Permanent tissues.',
          'Meristematic tissues consist of cells that possess the ability of cell division (mitosis).',
          'Permanent tissues consist of cells that have differentiated and lost the ability of cell division.',
        ],
        simpleClarification:
          'Meristematic tissues act as the plant’s "growth zones" (constantly producing new cells), while permanent tissues are the "specialized adult tissues" formed from those new cells.',
      },
      {
        heading: 'Complete Plant Tissue Hierarchy',
        textbookFacts: [
          '1. Meristematic Tissues: Apical meristems, Intercalary meristems, and Lateral meristems.',
          '2. Permanent Tissues:',
          '   a) Simple Permanent tissues — One type of cells collected together: Parenchyma, Collenchyma, and Sclerenchyma.',
          '   b) Complex Permanent tissues — Different types of cells collected together: Xylem tissue and Phloem tissue.',
        ],
        comparisonTable: {
          headers: ['Category', 'Sub-types', 'Textbook Description'],
          rows: [
            ['Meristematic Tissues', 'Apical, Intercalary, Lateral', 'Tissues with cells capable of active cell division'],
            ['Simple Permanent Tissues', 'Parenchyma, Collenchyma, Sclerenchyma', 'One type of cells collected together'],
            ['Complex Permanent Tissues', 'Xylem, Phloem', 'Different types of cells collected together'],
          ],
        },
      },
    ],
    checkpoint: [
      {
        id: 'cp-2-1',
        question: 'On what primary basis are plant tissues divided into meristematic and permanent tissues?',
        options: [
          'Presence or absence of chlorophyll',
          'Ability or inability of cells to undergo cell division',
          'Whether the cells are living or dead',
          'Whether the plant is monocot or dicot',
        ],
        correctIndex: 1,
        explanation:
          'Plant tissues are classified into meristematic (actively dividing) and permanent (differentiated, lost ability to divide) based on their capacity for cell division.',
      },
      {
        id: 'cp-2-2',
        question: 'Which pair represents Complex Permanent Tissues in plants?',
        options: [
          'Parenchyma and Collenchyma',
          'Apical and Lateral meristems',
          'Xylem and Phloem',
          'Sclereids and Fibres',
        ],
        correctIndex: 2,
        explanation:
          'Xylem and Phloem are complex permanent tissues because each contains multiple cell types coordinated for transport and support.',
      },
    ],
  },
  {
    id: 'meristematic-tissues',
    number: 3,
    domain: 'plant',
    title: 'Meristematic Tissues',
    textbookPages: 'Pages 2–3',
    summary:
      'Detailed study of meristematic tissues: Activity 1.2, Figure 1.3 (Regions A–A\' & B–B\', Root cap), all six textbook structural features, apical (including axillary buds), intercalary, and lateral meristems, and cambium in dicots.',
    relatedFigures: ['fig-1-2', 'fig-1-3', 'fig-1-4'],
    relatedLab: 'meristem-growth-lab',
    subsections: [
      {
        heading: 'Definition & Activity 1.2 Observations',
        textbookFacts: [
          'Meristematic tissues are plant tissues whose cells divide actively by mitosis to produce new cells for plant growth.',
          'In Activity 1.2 (observing the prop root of Banyan [printed as "Banion"] or stilt root of Pandanus / Rampe with a hand lens, Fig. 1.2), the growing apex is soft and light-coloured, whereas the mature part behind it is rough and dark-coloured.',
          'In the longitudinal section of a root apex (Figure 1.3): Region A–A\' contains cells with the ability of cell division (meristematic tissues), Region B–B\' contains permanent tissues, and the Root cap protects the delicate root tip.',
        ],
      },
      {
        heading: 'All Six Textbook Features of Meristematic Tissues (Page 3)',
        textbookFacts: [
          '1. Small sized living cells.',
          '2. No intercellular spaces or intercellular spaces are not prominent.',
          '3. There is a distinct nucleus in each cell.',
          '4. Absence of large central vacuole, but small vacuoles may be present.',
          '5. Absence of chloroplasts.',
          '6. Large number of mitochondria are present.',
        ],
        simpleClarification:
          'In addition to the six textbook bullet points above, actively dividing meristematic cells generally have thin cellulose cell walls and dense cytoplasm so they can divide rapidly using energy from their abundant mitochondria.',
      },
      {
        heading: 'Three Types of Meristematic Tissues & Dicot Cambium',
        textbookFacts: [
          'Apical Meristems: Found in shoot apex, root apex, and axillary buds. Function: Increase the height/length of the plant.',
          'Intercalary Meristems: Found at the nodes (prominent in monocots such as grasses). Function: Increase the length of internodes.',
          'Lateral Meristems: Located laterally in the plant stem and root. Cambium tissue of dicotyledonous plant stems and roots (shown in cross-section A–B of Fig. 1.4) is a lateral meristem. Function: Increase the diameter of stem and root.',
        ],
        comparisonTable: {
          headers: ['Meristem Type', 'Location in Plant', 'Primary Function'],
          rows: [
            ['Apical Meristem', 'Shoot apex, root apex, and axillary buds', 'Increases height/length of stem and root'],
            ['Intercalary Meristem', 'At nodes (e.g., grasses)', 'Increases length of internodes'],
            ['Lateral Meristem (Cambium)', 'Lateral regions of dicot stems and roots', 'Increases diameter of stem and root'],
          ],
        },
      },
    ],
    checkpoint: [
      {
        id: 'cp-3-1',
        question: 'Which feature is TRUE of meristematic cells?',
        options: [
          'They have thick lignified secondary cell walls',
          'They have a large central vacuole pushing the nucleus to the edge',
          'They lack intercellular spaces and contain many mitochondria',
          'They are dead cells at maturity',
        ],
        correctIndex: 2,
        explanation:
          'Meristematic cells are small living cells with thin walls, prominent nucleus, no large central vacuole, no intercellular spaces, and abundant mitochondria.',
      },
      {
        id: 'cp-3-2',
        question: 'Which meristematic tissue is responsible for increasing the diameter (girth) of a dicot stem?',
        options: [
          'Apical meristem',
          'Intercalary meristem',
          'Lateral meristem (cambium)',
          'Root cap cells',
        ],
        correctIndex: 2,
        explanation:
          'Lateral meristems such as the cambium in dicot stems and roots divide to increase the diameter/thickness of the plant.',
      },
    ],
  },
  {
    id: 'permanent-tissues',
    number: 4,
    domain: 'plant',
    title: 'Permanent Tissues Overview',
    textbookPages: 'Page 4',
    summary:
      'How meristematic cells differentiate into permanent tissues (Activity 1.3), and the classification into Simple Permanent tissues and Complex Permanent tissues.',
    relatedFigures: ['fig-1-5', 'fig-1-6'],
    relatedLab: 'plant-cell-lab',
    subsections: [
      {
        heading: 'Definition of Permanent Tissues',
        textbookFacts: [
          'Permanent tissues are tissues formed by cells produced from meristematic tissues that have differentiated to perform specialized functions and lost the ability of cell division.',
          'Activity 1.3 examines permanent tissues by observing a thin transverse cross-section of a Pumpkin or Tridex (Tridax) plant stem under a microscope (Figure 1.5).',
        ],
      },
      {
        heading: 'Simple vs. Complex Permanent Tissues',
        textbookFacts: [
          'Simple Permanent tissues — One type of cells collected together: Parenchyma, Collenchyma, and Sclerenchyma (Figure 1.6).',
          'Complex Permanent tissues — Different types of cells collected together: Xylem tissue and Phloem tissue.',
        ],
        simpleClarification:
          'Simple = made of 1 kind of cell (like a wall of identical bricks). Complex = made of different types of cells working together as a coordinated transport and support unit.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-4-1',
        question: 'Why are Xylem and Phloem classified as complex permanent tissues rather than simple permanent tissues?',
        options: [
          'Because they contain actively dividing meristematic cells',
          'Because each consists of more than one type of cell working together',
          'Because they are found only in animal bodies',
          'Because they are made entirely of living parenchyma cells',
        ],
        correctIndex: 1,
        explanation:
          'Complex permanent tissues contain more than one cell type acting together as a functional unit (e.g. vessels, tracheids, fibres, and parenchyma in xylem).',
      },
    ],
  },
  {
    id: 'parenchyma',
    number: 5,
    domain: 'plant',
    title: 'Parenchyma Tissue',
    textbookPages: 'Page 5',
    summary:
      'Complete coverage of Parenchyma: structural features in cross and longitudinal sections (Fig. 1.7), all 5 locations, all functions (photosynthesis, food storage, water storage, mechanical support), and every textbook example.',
    relatedFigures: ['fig-1-6', 'fig-1-7'],
    relatedLab: 'simple-cells-lab',
    subsections: [
      {
        heading: 'Structural Features (Cross & Longitudinal Sections)',
        textbookFacts: [
          'Consists of living cells with thin primary cell walls (cellulose).',
          'Cells are usually spherical/isodiametric (roughly equal diameter in all directions).',
          'Each cell has a large central vacuole pushing the cytoplasm and nucleus to the periphery.',
          'Prominent intercellular spaces (air spaces) are present between cells.',
          'Figure 1.7 shows both the cross-section (TS) and longitudinal section (LS) of parenchyma tissue.',
        ],
      },
      {
        heading: 'Locations in Plants (All 5 Textbook Locations)',
        textbookFacts: [
          '1. Cortex and pith of plant stem.',
          '2. Pith and cortex of roots.',
          '3. Fleshy parts of fruits.',
          '4. Seeds (endosperm).',
          '5. Leaves (mesophylls).',
        ],
      },
      {
        heading: 'Functions & Textbook Examples',
        textbookFacts: [
          '1. Photosynthesis: Parenchyma cells in leaves (mesophylls) and green stems contain chloroplasts and carry out photosynthesis.',
          '2. Food Storage: Stores food in Potato tuber, Carrot and Sweet potato roots, and Papaw and Banana fruits.',
          '3. Water Storage: Specially xerophytic plants store water in parenchyma cells — Aloe leaves, Bryophyllum leaves, and Cactus cladode.',
          '4. Mechanical Support: Provides mechanical support to the herbaceous plant body by maintaining turgidity.',
        ],
        simpleClarification:
          'Parenchyma is the versatile "all-rounder" living plant tissue: when filled with water it keeps soft stems crisp (turgor), when packed with chloroplasts it makes food, and in many plants (such as aquatic plants with air spaces / aerenchyma) it can also aid buoyancy and gas exchange.',
      },
    ],
    checkpoint: [
      {
        id: 'cp-5-1',
        question: 'Which combination of features correctly describes Parenchyma tissue?',
        options: [
          'Dead cells, thick lignified walls, no intercellular spaces',
          'Living cells, unevenly thickened corners, no intercellular spaces',
          'Living isodiametric cells, thin cellulose walls, large vacuole, intercellular spaces',
          'Elongated sieve cells lacking a nucleus at maturity',
        ],
        correctIndex: 2,
        explanation:
          'Parenchyma consists of living, isodiametric cells with thin cell walls, a large central vacuole, and prominent intercellular spaces.',
      },
      {
        id: 'cp-5-2',
        question: 'How does parenchyma provide mechanical support to soft herbaceous plants like Balsam?',
        options: [
          'Through heavy lignin deposition in dead cell walls',
          'By absorbing water into vacuoles so cells become turgid',
          'By forming wooden bark layers',
          'Through intercalated discs between cells',
        ],
        correctIndex: 1,
        explanation:
          'Water enters the large vacuoles of parenchyma cells by osmosis, making the cells turgid and providing mechanical support to soft herbaceous stems.',
      },
    ],
  },
  {
    id: 'collenchyma',
    number: 6,
    domain: 'plant',
    title: 'Collenchyma Tissue',
    textbookPages: 'Page 6',
    summary:
      'Structural characteristics of Collenchyma (modified parenchyma, corner thickenings, intercellular spaces may or may not be present), textbook locations, and functions in support and photosynthesis (Fig. 1.8).',
    relatedFigures: ['fig-1-6', 'fig-1-8'],
    relatedLab: 'simple-cells-lab',
    subsections: [
      {
        heading: 'Structural Features (Figure 1.8)',
        textbookFacts: [
          'Collenchyma consists of modified parenchyma cells (living cells).',
          'Generally, cells are elongated and polygonal in cross-section.',
          'Cell walls are unevenly thickened at the corners due to cellulose thickening.',
          'Intercellular spaces may be present or may not be present.',
          'Cells contain cytoplasm, a nucleus, a vacuole, and may contain chloroplasts.',
        ],
        simpleClarification:
          'Imagine packing straws together and reinforcing the corners with extra cellulose—this gives strong mechanical support while letting young stems bend without snapping. Common classroom examples include herbaceous dicot stems such as pumpkin or Balsam.',
      },
      {
        heading: 'Locations & Functions',
        textbookFacts: [
          'Locations: Found as a cylindrical tissue inner to the epidermis of herbaceous stems, and in the veins of dicot leaves.',
          'Function 1 — Support: Provides mechanical support to the dicot plant stem before the formation of wood (provides mechanical support to herbs). Collenchyma in veins provides support to leaves.',
          'Function 2 — Photosynthesis: Chloroplasts are found in collenchyma cells of immature dicot stems, allowing them to carry out photosynthesis.',
        ],
        examples: [
          'Cylindrical tissue inner to the epidermis of herbaceous stems',
          'Veins of dicot leaves',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-6-1',
        question: 'What is the distinctive cell wall feature of Collenchyma tissue?',
        options: [
          'Uniformly lignified thick walls with narrow lumen',
          'Very thin primary walls throughout with large air spaces',
          'Unevenly thickened cell walls with extra thickening at the corners',
          'Perforated end walls forming sieve plates',
        ],
        correctIndex: 2,
        explanation:
          'Collenchyma cells are living cells characterized by unevenly thickened cellulose cell walls, especially thickened at the corners.',
      },
    ],
  },
  {
    id: 'sclerenchyma',
    number: 7,
    domain: 'plant',
    title: 'Sclerenchyma Tissue',
    textbookPages: 'Page 7',
    summary:
      'Study of Sclerenchyma: lignification, dead nature at maturity, two cell forms (Sclerenchyma fibres and Sclereids), all textbook locations and examples, and mechanical support (Fig. 1.9).',
    relatedFigures: ['fig-1-6', 'fig-1-9'],
    relatedLab: 'simple-cells-lab',
    subsections: [
      {
        heading: 'Structural Features & Lignification',
        textbookFacts: [
          'Consists of dead cells at maturity.',
          'Cell walls are evenly and heavily thickened by the deposition of lignin (lignification).',
          'Because of thick lignified walls, the central cavity (lumen) is narrow (with pits visible in walls).',
          'There are no intercellular spaces between sclerenchyma cells.',
        ],
        keyTerms: [
          {
            term: 'Lignification',
            meaning:
              'The deposition of hard lignin substance inside plant cell walls, making them rigid and impermeable so the cell dies at maturity.',
          },
        ],
      },
      {
        heading: 'Two Cell Forms: Fibres and Sclereids (Page 7)',
        textbookFacts: [
          '1. Sclerenchyma Fibres: Elongated cells with thick lignified walls and tapering ends. Textbook examples/locations: Xylem fibres (in xylem), phloem fibres (in phloem), coconut fibres, agave fibres, and cotton wool.',
          '2. Sclereids: Compact or irregular cells with thick lignified walls, pits, and a narrow lumen. Textbook examples/locations: Endocarp of coconut, Kaduru, and mango fruits; pericarp of guava fruit; pear fruit; and seed coat of coffee and dates.',
          'Primary Function: Provides mechanical support and protection to the plant body.',
        ],
        simpleClarification:
          'Note: The Grade 11 textbook (p. 7) lists cotton wool alongside coconut and agave fibres as textbook examples under fibres (botanically, cotton wool fibres are epidermal hairs of the cotton seed coat).',
        examples: [
          'Fibres: Xylem fibres, Phloem fibres, Coconut fibres, Agave fibres, Cotton wool',
          'Sclereids: Endocarp of coconut, Kaduru, and mango fruits',
          'Sclereids: Pericarp of guava fruit and pear fruit',
          'Sclereids: Seed coat of coffee and dates',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-7-1',
        question: 'Which tissue gives the gritty texture to guava flesh and forms the hard coconut shell?',
        options: [
          'Parenchyma cells',
          'Collenchyma cells',
          'Sclereids (stone cells) of sclerenchyma',
          'Companion cells of phloem',
        ],
        correctIndex: 2,
        explanation:
          'Sclereids (stone cells) are heavily lignified dead sclerenchyma cells found in coconut shells, seed coats, and gritty clusters inside guava and pear flesh.',
      },
    ],
  },
  {
    id: 'xylem',
    number: 8,
    domain: 'plant',
    title: 'Xylem Tissue',
    textbookPages: 'Pages 8–9',
    summary:
      'Complex permanent tissue Xylem (Figs. 1.10 & 1.11): Vessel elements, Tracheids, Xylem fibres, and Xylem parenchyma; living vs dead components; transportation of water and minerals and mechanical support.',
    relatedFigures: ['fig-1-10', 'fig-1-11'],
    relatedLab: 'vascular-transport-lab',
    subsections: [
      {
        heading: 'Four Component Cell Types of Xylem (Figure 1.11)',
        textbookFacts: [
          'Xylem is a complex permanent tissue composed of four different cell types:',
          '1. Vessel Elements: Cylindrical, elongated cells stacked end-to-end with cross walls dissolved to form continuous tubes.',
          '2. Tracheids: Elongated, spindle-shaped cells helping in water transport.',
          '3. Xylem Fibres: Narrower and shorter than tracheids.',
          'Vessels, tracheids, and xylem fibres become dead cells due to lignification of cell walls, providing support to the xylem tissue.',
          '4. Xylem Parenchyma: Living cells with thin cell walls that store food.',
        ],
        simpleClarification:
          'Out of the 4 cell types in Xylem, three are dead due to lignification (vessel elements, tracheids, xylem fibres) while only Xylem parenchyma is living. Under higher study, vessel walls show strengthening lignin patterns such as rings or spirals.',
      },
      {
        heading: 'Functions of Xylem Tissue (Page 9)',
        textbookFacts: [
          '1. Transportation of Water and Mineral Salts: Conducts water and mineral salts from roots through the stem to the leaves.',
          '2. Mechanical Support: Provides mechanical support to the plant body due to lignified cell walls.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-8-1',
        question: 'Which cell type in Xylem tissue remains LIVING at maturity?',
        options: [
          'Xylem vessel element',
          'Tracheid',
          'Xylem fibre',
          'Xylem parenchyma',
        ],
        correctIndex: 3,
        explanation:
          'Xylem parenchyma is the only living cell type in xylem tissue; vessels, tracheids, and xylem fibres are dead due to lignification.',
      },
    ],
  },
  {
    id: 'phloem',
    number: 9,
    domain: 'plant',
    title: 'Phloem Tissue',
    textbookPages: 'Page 9',
    summary:
      'Complex permanent tissue Phloem (Figs. 1.12 & 1.13): Sieve tube elements, Sieve plates and sieve plate pores, Companion cells, Phloem parenchyma, Phloem fibres, living vs dead cells, and translocation of food (mainly sucrose).',
    relatedFigures: ['fig-1-10', 'fig-1-12', 'fig-1-13'],
    relatedLab: 'vascular-transport-lab',
    subsections: [
      {
        heading: 'Four Component Cell Types of Phloem (Figures 1.12 & 1.13)',
        textbookFacts: [
          'Phloem is a complex permanent tissue composed of four cell types:',
          '1. Sieve Tube Elements: Living elongated cells arranged end-to-end. Cross walls are incompletely dissolved to form sieve plates containing sieve plate pores (Fig. 1.12). Mature sieve tube elements lack a nucleus.',
          '2. Companion Cells: Elongated nucleated living cells located beside sieve tube elements; the nucleus of the companion cell controls the activities of the sieve tube element.',
          '3. Phloem Parenchyma: Living thin-walled cells.',
          '4. Phloem Fibres: Dead cells found scattered in the phloem tissue.',
        ],
        simpleClarification:
          'Because mature sieve tube elements lack a nucleus to allow smooth sap flow through sieve plate pores, each one depends on its neighbouring nucleated Companion Cell to control its activities.',
      },
      {
        heading: 'Living vs. Dead Cells & Translocation',
        textbookFacts: [
          'Living cells in Phloem: Sieve tube elements, Companion cells, and Phloem parenchyma.',
          'Dead cells in Phloem: Phloem fibres (found scattered in phloem tissue).',
          'Function — Translocation: Transports synthesized food (mainly sucrose) as a solution from leaves to other parts of the plant.',
        ],
      },
    ],
    checkpoint: [
      {
        id: 'cp-9-1',
        question: 'Which statement about Phloem tissue is correct?',
        options: [
          'Sieve tube elements are dead and have lignified walls',
          'Companion cells control the activities of sieve tube elements which lack a nucleus',
          'Phloem parenchyma is the only dead cell type in phloem',
          'Phloem transports only water and mineral salts from roots to leaves',
        ],
        correctIndex: 1,
        explanation:
          'Mature sieve tube elements are living cells without a nucleus; adjacent companion cells contain a nucleus and regulate their activities.',
      },
    ],
  },
  {
    id: 'xylem-vs-phloem',
    number: 10,
    domain: 'plant',
    title: 'Comparison: Xylem vs. Phloem',
    textbookPages: 'Pages 8–10 (Assignment 1.1)',
    summary:
      'Complete structural and functional comparison between Xylem and Phloem complex permanent tissues as required for Assignment 1.1 (p. 10) and G.C.E. O/L examinations.',
    relatedFigures: ['fig-1-10', 'fig-1-11', 'fig-1-12', 'fig-1-13'],
    relatedLab: 'vascular-transport-lab',
    subsections: [
      {
        heading: 'Complete Xylem vs. Phloem Comparison Table',
        textbookFacts: [
          'Assignment 1.1 requires comparing Xylem and Phloem across cell types, living/dead nature, cell wall lignification, direction of transport, and substances transported.',
        ],
        comparisonTable: {
          headers: ['Feature', 'Xylem Tissue', 'Phloem Tissue'],
          rows: [
            ['Main Function', 'Transport of water and mineral salts; mechanical support', 'Translocation of synthesized organic food (sucrose)'],
            ['Direction of Transport', 'Unidirectional (upward from roots to leaves)', 'Bidirectional (from leaves to storage/growing parts upward & downward)'],
            ['Component Cell Types', 'Vessel elements, Tracheids, Xylem fibres, Xylem parenchyma', 'Sieve tube elements, Companion cells, Phloem parenchyma, Phloem fibres'],
            ['Living vs. Dead Cells', 'Mostly dead (only Xylem parenchyma is living)', 'Mostly living (only Phloem fibres are dead)'],
            ['Lignification', 'Present in vessels, tracheids, and fibres', 'Absent in sieve tubes, companion cells, and parenchyma (present only in phloem fibres)'],
            ['End Walls / Plates', 'End walls dissolved in vessels to form hollow continuous tubes', 'Perforated end walls forming sieve plates with sieve pores'],
            ['Nucleus in Main Conducting Cell', 'No protoplasm/nucleus (vessels and tracheids are dead)', 'Sieve tube element is living but lacks a nucleus; controlled by companion cell'],
          ],
        },
      },
    ],
    checkpoint: [
      {
        id: 'cp-10-1',
        question: 'Which contrast between Xylem and Phloem is scientifically accurate?',
        options: [
          'Xylem consists mostly of living cells; Phloem consists mostly of dead cells',
          'Xylem transports organic food; Phloem transports water and minerals',
          'Xylem vessels have dissolved end walls; Phloem sieve tubes have perforated sieve plates',
          'Xylem has companion cells; Phloem has tracheids',
        ],
        correctIndex: 2,
        explanation:
          'Xylem vessel elements lose their end walls to form open pipes, whereas phloem sieve tube elements retain perforated transverse sieve plates.',
      },
    ],
  },
];
