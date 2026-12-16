import { ActivityItem, AssignmentItem, TextbookDiagram } from '../types/curriculum';

export const TEXTBOOK_ACTIVITIES: ActivityItem[] = [
  {
    id: 'activity-1-1',
    code: 'Activity 1.1',
    title: 'Observing Different Plant Tissues Under an Optical Microscope',
    objective: 'To observe that plant organs are made up of different types of cells and tissues.',
    materials: [
      'Thin peel of the lower epidermis of a betel leaf',
      'Thin section of a potato tuber',
      'Thin cross-section of a soft plant stem (e.g., Balsam / Impatiens)',
      'Glass slides, cover slips, water, dropper, blade, and optical microscope',
    ],
    method: [
      'Peel a very thin layer from the lower epidermis of a fresh betel leaf and mount it in water on a glass slide.',
      'Cut an extremely thin slice of a potato tuber and prepare a wet mount on a second slide.',
      'Cut a thin transverse cross-section of a soft Balsam stem and prepare a wet mount on a third slide.',
      'Observe all three slides under low and high power of an optical microscope.',
    ],
    expectedObservations: [
      'Betel leaf lower epidermis shows closely fitting, flattened epidermal cells with bean-shaped guard cells surrounding stomatal pores.',
      'Potato tuber section shows large, thin-walled, loosely packed rounded parenchyma cells containing starch grains.',
      'Balsam stem cross-section reveals distinct organized regions: outer epidermis, cortex parenchyma, collenchyma, and arranged vascular bundles.',
    ],
    conclusion:
      'Different parts of a plant are composed of cells with different shapes, sizes, and arrangements specialized for distinct functions — forming different tissues.',
    relatedFigure: 'fig-1-1',
    interactiveCheck: {
      question: 'Which specimen in Activity 1.1 best demonstrates guard cells and closely packed protective surface cells?',
      options: [
        'Potato tuber parenchyma slice',
        'Lower epidermis peel of a betel leaf',
        'Hard shell of a coconut',
        'Banyan prop root apex',
      ],
      correctIndex: 1,
      explanation:
        'The lower epidermis peel of a betel leaf clearly displays tightly fitted epidermal cells and stomata with guard cells.',
    },
  },
  {
    id: 'activity-1-2',
    code: 'Activity 1.2',
    title: 'Examining the Growing Regions of Plant Roots',
    objective: 'To observe the external appearance of a growing root apex and distinguish meristematic growth zones from mature regions.',
    materials: [
      'Prop root of a Banyan tree (printed as "Banion" in textbook), or stilt root of Pandanus (Wetakeiya) or Rampe (Screwpine)',
      'Hand lens (magnifying glass)',
    ],
    method: [
      'Collect a fresh, undamaged aerial prop root tip (Banyan) or stilt root tip (Pandanus / Rampe).',
      'Examine the external surface from the extreme tip backward toward the mature region using a hand lens.',
      'Compare colour, texture, and softness between the tip and the older part behind it.',
    ],
    expectedObservations: [
      'The extreme growing tip (protected by the root cap) is soft, smooth, and light-coloured.',
      'Behind the growing region, the mature zone is darker, firmer, and rougher.',
    ],
    conclusion:
      'The soft, light-coloured root apex contains actively dividing meristematic tissue (apical meristem), whereas older regions behind it have differentiated into permanent tissues.',
    relatedFigure: 'fig-1-2',
    interactiveCheck: {
      question: 'In Activity 1.2, how does the growing tip of a Banyan prop root differ externally from the older part behind it?',
      options: [
        'The tip is woody and dark; the mature part is soft and white',
        'The tip is soft and light-coloured; the mature part is rough and dark-coloured',
        'Both regions look identical under a hand lens',
        'The tip contains only dead sclerenchyma fibres',
      ],
      correctIndex: 1,
      explanation:
        'Under a hand lens, the actively dividing apical meristem zone near the tip appears soft and light-coloured compared to the darker, rougher mature permanent region.',
    },
  },
  {
    id: 'activity-1-3',
    code: 'Activity 1.3',
    title: 'Identifying Permanent Tissues in a Plant Stem Cross-Section',
    objective: 'To observe and identify simple and complex permanent tissues in a dicotyledonous herbaceous stem.',
    materials: [
      'Fresh stem of Pumpkin or Tridex (Tridax) plant stem',
      'Sharp razor blade, watch glass with water, safranin/iodine stain (optional), glass slide, cover slip',
      'Optical (light) microscope',
    ],
    method: [
      'Cut several very thin transverse cross-sections of a Pumpkin or Tridex (Tridax) stem using a sharp blade.',
      'Select the thinnest complete section, mount it in a drop of water on a glass slide, and place a cover slip gently without air bubbles.',
      'Examine under low power and then high power of a light microscope.',
      'Identify tissues from the outside inward: epidermis, collenchyma, cortex parenchyma, sclerenchyma, phloem, cambium, xylem, and central pith parenchyma.',
    ],
    expectedObservations: [
      'Beneath the epidermis, living cells with thickened corners (Collenchyma) are visible.',
      'Large, thin-walled cells with intercellular air spaces occupy the cortex and pith (Parenchyma).',
      'Thick-walled dead cells appear in sclerenchyma and in xylem vessels paired with outer phloem.',
    ],
    conclusion:
      'A herbaceous dicot stem contains an organized arrangement of simple permanent tissues (parenchyma, collenchyma, sclerenchyma) and complex permanent vascular tissues (xylem and phloem).',
    relatedFigure: 'fig-1-5',
    interactiveCheck: {
      question: 'When observing a pumpkin stem cross-section in Activity 1.3, which tissue is found just inner to the epidermis providing mechanical support?',
      options: [
        'Collenchyma',
        'Xylem vessels',
        'Sieve tubes',
        'Root cap',
      ],
      correctIndex: 0,
      explanation:
        'Collenchyma lies just inner to the epidermis in herbaceous stems like pumpkin and provides mechanical support.',
    },
  },
];

export const TEXTBOOK_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'assignment-1-1',
    code: 'Assignment 1.1',
    title: 'Compare Structural and Functional Features of Xylem and Phloem',
    prompt:
      'Prepare a structured comparison table contrasting Xylem and Phloem tissues according to cell types, living/dead nature, wall lignification, end walls, substances transported, and direction of transport.',
    headers: ['Feature', 'Xylem Tissue', 'Phloem Tissue'],
    rowFeatures: [
      'Component cell types',
      'Living vs. Dead cells',
      'Cell wall thickening',
      'Transverse end walls',
      'Substances transported',
      'Direction of transport',
    ],
    modelRows: [
      {
        feature: 'Component cell types',
        values: [
          'Vessel elements, Tracheids, Xylem fibres, Xylem parenchyma',
          'Sieve tube elements, Companion cells, Phloem parenchyma, Phloem fibres',
        ],
      },
      {
        feature: 'Living vs. Dead cells',
        values: [
          'Mostly dead (vessels, tracheids, fibres dead; only xylem parenchyma living)',
          'Mostly living (sieve tubes, companion cells, parenchyma living; only phloem fibres dead)',
        ],
      },
      {
        feature: 'Cell wall thickening',
        values: [
          'Thick, lignified secondary cell walls in vessels, tracheids, and fibres',
          'Thin cellulose walls in conducting cells (only phloem fibres are lignified)',
        ],
      },
      {
        feature: 'Transverse end walls',
        values: [
          'Completely dissolved in vessel elements to form continuous hollow tubes',
          'Perforated by sieve pores to form sieve plates between sieve tube elements',
        ],
      },
      {
        feature: 'Substances transported',
        values: [
          'Water and dissolved mineral salts (plus mechanical support)',
          'Synthesized organic food (sucrose/nutrients)',
        ],
      },
      {
        feature: 'Direction of transport',
        values: [
          'Unidirectional (upward from roots to aerial parts)',
          'Bidirectional (upward and downward from leaves to growing/storage parts)',
        ],
      },
    ],
    markingPoints: [
      '1 mark: Accurately lists all four cell types for both Xylem and Phloem.',
      '1 mark: Identifies Xylem parenchyma as the only living cell in Xylem, and Phloem fibres as the only dead cell in Phloem.',
      '1 mark: States lignified walls vs. cellulose walls with sieve plates.',
      '1 mark: Correctly distinguishes water/minerals (unidirectional) vs. organic food translocation (bidirectional).',
    ],
  },
  {
    id: 'assignment-1-2',
    code: 'Assignment 1.2',
    title: 'Compare Smooth, Skeletal, and Cardiac Muscle Tissues',
    prompt:
      'Construct a complete comparison table highlighting structural features, nuclei, striations, intercalated discs, control, fatigue resistance, and body locations of all three muscle tissue types.',
    headers: ['Feature', 'Smooth Muscle', 'Skeletal Muscle', 'Cardiac Muscle'],
    rowFeatures: [
      'Cell shape & branching',
      'Number & position of nuclei',
      'Cross striations',
      'Intercalated discs',
      'Control & fatigue',
      'Body locations',
    ],
    modelRows: [
      {
        feature: 'Cell shape & branching',
        values: [
          'Spindle-shaped, unbranched',
          'Long, cylindrical, unbranched',
          'Short, cylindrical, branched network',
        ],
      },
      {
        feature: 'Number & position of nuclei',
        values: [
          'Single central nucleus',
          'Multinucleated, peripheral nuclei',
          'Single central nucleus',
        ],
      },
      {
        feature: 'Cross striations',
        values: ['Absent', 'Present (prominent)', 'Present (faint)'],
      },
      {
        feature: 'Intercalated discs',
        values: ['Absent', 'Absent', 'Present'],
      },
      {
        feature: 'Control & fatigue',
        values: [
          'Involuntary; does not fatigue easily',
          'Voluntary; fatigues easily',
          'Involuntary (rhythmic); never fatigues',
        ],
      },
      {
        feature: 'Body locations',
        values: [
          'Walls of digestive tract, uterus, blood vessels, bladder',
          'Bicep muscle, Tricep muscle, Muscles in leg, Facial muscles',
          'Exclusively in vertebrate heart',
        ],
      },
    ],
    markingPoints: [
      '1 mark: Distinguishes spindle (smooth), cylindrical unbranched (skeletal), and branched cylindrical (cardiac).',
      '1 mark: Correctly contrasts single central nucleus vs. multinucleated peripheral nuclei.',
      '1 mark: Notes presence/absence of striations and unique presence of intercalated discs in cardiac muscle.',
      '1 mark: States voluntary vs. involuntary control, fatigue behaviour, and accurate body locations.',
    ],
  },
];

export const TEXTBOOK_DIAGRAMS: TextbookDiagram[] = [
  {
    id: 'fig-1-1',
    figureNumber: 'Figure 1.1',
    title: 'Different Plant Tissues Under an Optical Microscope',
    domain: 'plant',
    pageRef: 'Page 1',
    explanation:
      'Shows microscopic observations from Activity 1.1: lower epidermis of betel leaf (tightly packed cells with stomata), potato tuber parenchyma (starch-filled storage cells), and Balsam stem cross-section.',
    identificationPoints: [
      'Different plant organs exhibit distinct cell shapes and wall thicknesses.',
      'Epidermal cells fit closely together without gaps except at stomatal pores.',
      'Storage parenchyma cells are large and thin-walled.',
    ],
    labels: [
      { id: 'f1-1-epi', label: 'Lower Epidermis (Betel Leaf)', x: 18, y: 24, description: 'Closely packed protective cells with stomata' },
      { id: 'f1-1-par', label: 'Potato Tuber Section', x: 50, y: 24, description: 'Thin-walled storage parenchyma with starch grains' },
      { id: 'f1-1-bal', label: 'Cross-Section of Balsam Stem', x: 82, y: 24, description: 'Organized tissue layers in stem cross-section' },
      { id: 'f1-1-sto', label: 'Stoma & Guard Cells', x: 18, y: 60, description: 'Pore regulated by guard cells in betel leaf epidermis' },
    ],
    examQuestion: {
      prompt: 'State why cells in the betel leaf epidermis differ in shape from cells in a potato tuber and Balsam stem.',
      answer: 'They are specialized into different tissues to perform particular functions in the plant body.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-2',
    figureNumber: 'Figure 1.2',
    title: 'External View of a Growing Root',
    domain: 'plant',
    pageRef: 'Page 2',
    explanation:
      'Illustrates the external appearance of a prop or stilt root tip observed in Activity 1.2, showing the soft light-coloured growing apex and rough dark mature region.',
    identificationPoints: [
      'Root cap covers the extreme terminal point.',
      'Apical growing zone is light-coloured and soft.',
      'Mature zone behind the apex is dark and rough.',
    ],
    labels: [
      { id: 'f1-2-mat', label: 'Mature Region (Dark & Rough)', x: 50, y: 22, description: 'Differentiated permanent tissues' },
      { id: 'f1-2-gro', label: 'Growing Region (Soft & Light)', x: 50, y: 58, description: 'Active apical meristematic region' },
      { id: 'f1-2-cap', label: 'Root Cap', x: 50, y: 84, description: 'Protective cap over the root tip' },
    ],
    examQuestion: {
      prompt: 'Which region of the root shown in Figure 1.2 contains actively dividing cells by mitosis?',
      answer: 'The soft, light-coloured growing region just behind the root cap (apical meristem).',
      marks: 1,
    },
  },
  {
    id: 'fig-1-3',
    figureNumber: 'Figure 1.3',
    title: 'Microscopic View of Longitudinal Section of a Root Apex',
    domain: 'plant',
    pageRef: 'Page 2',
    explanation:
      'Longitudinal section of a root apex showing Region B–B\' (permanent tissues), Region A–A\' (cells with the ability of cell division / meristematic tissues), and the protective Root cap.',
    identificationPoints: [
      'Region A–A\': small cells with ability of cell division (meristematic tissues).',
      'Region B–B\': differentiated permanent tissues.',
      'Root cap shields the delicate apical meristem.',
    ],
    labels: [
      { id: 'f1-3-bb', label: 'Region B–B\' (Permanent Tissues)', x: 50, y: 24, description: 'Differentiated cells behind the growing zone' },
      { id: 'f1-3-aa', label: 'Region A–A\' (Meristematic Tissues)', x: 50, y: 60, description: 'Cells with ability of cell division' },
      { id: 'f1-3-cap', label: 'Root Cap', x: 50, y: 86, description: 'Protects the delicate root apex' },
    ],
    examQuestion: {
      prompt: 'In Figure 1.3, which region (A–A\' or B–B\') consists of cells with the ability of cell division?',
      answer: 'Region A–A\' (meristematic tissues).',
      marks: 1,
    },
  },
  {
    id: 'fig-1-4',
    figureNumber: 'Figure 1.4',
    title: 'Locations of Meristematic Tissues in a Plant',
    domain: 'plant',
    pageRef: 'Page 3',
    explanation:
      'Shows all three types of meristematic tissues on a plant body: Apical meristems (shoot apex, axillary buds, and root apex), Intercalary meristems (nodes), and Lateral meristems (cambium, shown in cross-section A–B).',
    identificationPoints: [
      'Apical meristem sits at shoot apex, axillary buds, and root apex.',
      'Intercalary meristem sits at nodal bases.',
      'Lateral meristem (cambium) shown along stem and in cross-section A–B.',
    ],
    labels: [
      { id: 'f1-4-api-s', label: 'Apical Meristem (Shoot Apex)', x: 50, y: 12, description: 'Increases plant height' },
      { id: 'f1-4-axil', label: 'Axillary Bud (Apical Meristem)', x: 34, y: 32, description: 'Apical meristem found in axillary buds' },
      { id: 'f1-4-int', label: 'Intercalary Meristem (Node)', x: 64, y: 38, description: 'Increases length of internodes' },
      { id: 'f1-4-lat', label: 'Lateral Meristem (Cambium · CS A–B)', x: 34, y: 58, description: 'Increases stem and root diameter' },
      { id: 'f1-4-api-r', label: 'Apical Meristem (Root Apex)', x: 50, y: 88, description: 'Increases root length' },
    ],
    examQuestion: {
      prompt: 'Name the three locations where apical meristems are found according to page 3.',
      answer: 'Shoot apex, root apex, and axillary buds.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-5',
    figureNumber: 'Figure 1.5',
    title: 'Microscopic View of Cross-Section of a Dicot Stem',
    domain: 'plant',
    pageRef: 'Page 4',
    explanation:
      'Transverse section of a herbaceous dicotyledonous stem (Activity 1.3: Pumpkin / Tridex) showing concentric organization of epidermis, collenchyma, parenchyma cortex, vascular bundles arranged in a ring (phloem, cambium, xylem), and pith.',
    identificationPoints: [
      'Vascular bundles arranged in a distinct ring (typical of dicot stems).',
      'Cambium ring present between xylem and phloem.',
      'Large central pith composed of parenchyma.',
    ],
    labels: [
      { id: 'f1-5-epi', label: 'Epidermis', x: 50, y: 10, description: 'Single outermost protective layer' },
      { id: 'f1-5-col', label: 'Collenchyma', x: 24, y: 20, description: 'Support layer inner to epidermis' },
      { id: 'f1-5-par', label: 'Parenchyma (Cortex)', x: 20, y: 42, description: 'Thin-walled ground tissue with air spaces' },
      { id: 'f1-5-phl', label: 'Phloem', x: 74, y: 27, description: 'Outer part of vascular bundle' },
      { id: 'f1-5-cam', label: 'Cambium', x: 70, y: 36, description: 'Lateral meristem between xylem and phloem' },
      { id: 'f1-5-xyl', label: 'Xylem', x: 64, y: 45, description: 'Inner part of vascular bundle with vessels' },
      { id: 'f1-5-pit', label: 'Pith (Parenchyma)', x: 50, y: 52, description: 'Central parenchyma region' },
    ],
    examQuestion: {
      prompt: 'Which lateral meristem lies between the xylem and phloem in a dicot stem cross-section?',
      answer: 'Cambium.',
      marks: 1,
    },
  },
  {
    id: 'fig-1-6',
    figureNumber: 'Figure 1.6',
    title: 'Simple Permanent Tissue Types Overview',
    domain: 'plant',
    pageRef: 'Page 4',
    explanation:
      'Comparative overview of the three simple permanent tissues: Parenchyma, Collenchyma, and Sclerenchyma.',
    identificationPoints: [
      'Parenchyma: thin walls + triangular intercellular spaces.',
      'Collenchyma: thickened corners (intercellular spaces may or may not be present).',
      'Sclerenchyma: thick lignified walls + narrow lumen.',
    ],
    labels: [
      { id: 'f1-6-par', label: 'Parenchyma', x: 18, y: 22, description: 'Thin walls, living, intercellular spaces' },
      { id: 'f1-6-col', label: 'Collenchyma', x: 50, y: 22, description: 'Corner-thickened living cells' },
      { id: 'f1-6-scl', label: 'Sclerenchyma', x: 82, y: 22, description: 'Evenly lignified dead cells' },
    ],
    examQuestion: {
      prompt: 'How can collenchyma be visually distinguished from parenchyma and sclerenchyma in cross-section?',
      answer: 'Collenchyma has walls thickened specifically at the corners, whereas parenchyma has uniformly thin walls and sclerenchyma has uniformly thick lignified walls.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-7',
    figureNumber: 'Figure 1.7',
    title: 'Parenchyma Tissue (Cross & Longitudinal Sections)',
    domain: 'plant',
    pageRef: 'Page 5',
    explanation:
      'Detailed cross-section (TS) and longitudinal section (LS) of parenchyma tissue showing thin cell walls, large central vacuole, peripheral cytoplasm with nucleus, and intercellular spaces.',
    identificationPoints: [
      'Living cells with thin cell walls.',
      'Large central vacuole pushing nucleus to the periphery.',
      'Prominent intercellular spaces between cells.',
    ],
    labels: [
      { id: 'f1-7-wall', label: 'Thin Cell Wall', x: 24, y: 28, description: 'Uniform thin primary cell wall' },
      { id: 'f1-7-vac', label: 'Large Central Vacuole', x: 30, y: 50, description: 'Maintains turgidity and stores water' },
      { id: 'f1-7-nuc', label: 'Peripheral Nucleus', x: 19, y: 56, description: 'Pushed to edge by large vacuole' },
      { id: 'f1-7-ics', label: 'Intercellular Space', x: 42, y: 66, description: 'Spaces between adjacent cells' },
      { id: 'f1-7-ls', label: 'Longitudinal Section (LS)', x: 74, y: 30, description: 'Longitudinal view of parenchyma cells' },
    ],
    examQuestion: {
      prompt: 'Why is the nucleus in a mature parenchyma cell located near the periphery rather than the centre?',
      answer: 'Because a large central vacuole occupies most of the cell volume, pushing the cytoplasm and nucleus to the periphery.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-8',
    figureNumber: 'Figure 1.8',
    title: 'Collenchyma Tissue (Cross & Longitudinal Sections)',
    domain: 'plant',
    pageRef: 'Page 6',
    explanation:
      'Cross-section and longitudinal section of collenchyma showing elongated polygonal living cells with cellulose thickening at the corners.',
    identificationPoints: [
      'Modified parenchyma cells, polygonal in cross-section.',
      'Cell walls thickened at the corners.',
      'Intercellular spaces may be present or may not be present.',
    ],
    labels: [
      { id: 'f1-8-cor', label: 'Corner Thickening (Cellulose)', x: 30, y: 34, description: 'Cellulose thickening at cell corners' },
      { id: 'f1-8-cyt', label: 'Cytoplasm & Vacuole', x: 25, y: 54, description: 'Living cell contents' },
      { id: 'f1-8-nuc', label: 'Nucleus', x: 72, y: 46, description: 'Present since collenchyma cells are living' },
      { id: 'f1-8-ls', label: 'Elongated Cells (LS)', x: 74, y: 24, description: 'Longitudinal view showing elongated supportive cells' },
    ],
    examQuestion: {
      prompt: 'State the two locations where collenchyma tissue is found according to page 6.',
      answer: 'As a cylindrical tissue inner to the epidermis of herbaceous stems, and in the veins of dicot leaves.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-9',
    figureNumber: 'Figure 1.9',
    title: 'Sclerenchyma Tissue (Fibres & Sclereids)',
    domain: 'plant',
    pageRef: 'Page 7',
    explanation:
      'Illustrates both forms of sclerenchyma: Sclerenchyma fibres and Sclereids, highlighting Lignified cell walls, Pit, and narrow Lumen.',
    identificationPoints: [
      'Lignified cell walls evenly thickened.',
      'Narrow lumen and pits in walls.',
      'Fibres are elongated; sclereids occur in nut endocarps, fruit pericarps, and seed coats.',
    ],
    labels: [
      { id: 'f1-9-fib', label: 'Sclerenchyma Fibre', x: 24, y: 26, description: 'Elongated lignified dead cell (e.g., coconut, agave)' },
      { id: 'f1-9-lig', label: 'Lignified Cell Walls', x: 64, y: 28, description: 'Hard lignified secondary wall' },
      { id: 'f1-9-lum', label: 'Lumen', x: 70, y: 50, description: 'Narrow central cavity' },
      { id: 'f1-9-pit', label: 'Pit', x: 58, y: 52, description: 'Canal through thick lignified wall' },
      { id: 'f1-9-scl', label: 'Sclereid', x: 74, y: 80, description: 'Found in coconut/Kaduru/mango endocarp, guava, coffee/dates' },
    ],
    examQuestion: {
      prompt: 'Give two textbook examples each for Sclerenchyma fibres and Sclereids (page 7).',
      answer: 'Fibres: xylem fibres, phloem fibres, coconut fibres, agave fibres, cotton wool. Sclereids: endocarp of coconut/Kaduru/mango, pericarp of guava/pear, seed coat of coffee/dates.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-10',
    figureNumber: 'Figure 1.10',
    title: 'Complex Permanent Tissues in Vascular Bundle',
    domain: 'plant',
    pageRef: 'Page 8',
    explanation:
      'Shows the arrangement of Xylem and Phloem complex permanent tissues inside a vascular bundle.',
    identificationPoints: [
      'Xylem and phloem occur together in vascular bundles.',
      'Different types of cells collected together perform transport and support.',
    ],
    labels: [
      { id: 'f1-10-phl', label: 'Phloem Region', x: 50, y: 26, description: 'Translocates food (mainly sucrose)' },
      { id: 'f1-10-cam', label: 'Cambium Layer', x: 50, y: 48, description: 'Dividing strip in dicots' },
      { id: 'f1-10-xyl', label: 'Xylem Region', x: 50, y: 70, description: 'Transports water and mineral salts' },
    ],
    examQuestion: {
      prompt: 'Name the two complex permanent tissues that form a vascular bundle.',
      answer: 'Xylem tissue and Phloem tissue.',
      marks: 1,
    },
  },
  {
    id: 'fig-1-11',
    figureNumber: 'Figure 1.11',
    title: 'Components of Xylem Tissue',
    domain: 'plant',
    pageRef: 'Page 8',
    explanation:
      'Detailed diagram of all four cell types in Xylem tissue: Vessel elements (cross walls dissolved), Tracheids, Xylem fibres (narrower and shorter than tracheids), and living Xylem parenchyma.',
    identificationPoints: [
      'Vessels are cylindrical stacked cells with cross walls dissolved.',
      'Tracheids are elongated, spindle-shaped cells.',
      'Xylem fibres are narrower and shorter than tracheids.',
      'Xylem parenchyma cells are living with thin walls.',
    ],
    labels: [
      { id: 'f1-11-ves', label: 'Vessel Element', x: 22, y: 42, description: 'Cylindrical elongated cell with dissolved cross walls' },
      { id: 'f1-11-tra', label: 'Tracheid', x: 46, y: 42, description: 'Elongated spindle-shaped cell helping water transport' },
      { id: 'f1-11-fib', label: 'Xylem Fibre', x: 68, y: 42, description: 'Narrower and shorter than tracheid; dead lignified' },
      { id: 'f1-11-par', label: 'Xylem Parenchyma', x: 86, y: 48, description: 'Living thin-walled cell storing food' },
    ],
    examQuestion: {
      prompt: 'Identify the two main water-conducting cell types and the only living cell type in Xylem tissue.',
      answer: 'Water-conducting: Vessel elements and Tracheids. Only living cell type: Xylem parenchyma.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-12',
    figureNumber: 'Figure 1.12',
    title: 'Longitudinal Section of Phloem Tissue',
    domain: 'plant',
    pageRef: 'Page 9',
    explanation:
      'Vertical section of Phloem showing sieve tube elements arranged end-to-end separated by sieve plates with sieve plate pores, adjacent nucleated companion cells, and phloem parenchyma.',
    identificationPoints: [
      'Cross walls incompletely dissolved to form sieve plates.',
      'Sieve plate pores allow transport of food solution.',
      'Companion cell nucleus controls sieve tube element activities.',
    ],
    labels: [
      { id: 'f1-12-ste', label: 'Sieve Tube Element', x: 35, y: 34, description: 'Living elongated cell without nucleus' },
      { id: 'f1-12-sp', label: 'Sieve Plate', x: 25, y: 50, description: 'Incompletely dissolved cross wall' },
      { id: 'f1-12-spp', label: 'Sieve Plate Pores', x: 44, y: 54, description: 'Pores in sieve plate for food flow' },
      { id: 'f1-12-cc', label: 'Companion Cell', x: 60, y: 42, description: 'Nucleated living cell controlling sieve tube activity' },
      { id: 'f1-12-pp', label: 'Phloem Parenchyma', x: 78, y: 56, description: 'Living thin-walled cell' },
    ],
    examQuestion: {
      prompt: 'Explain the role of the companion cell shown beside the sieve tube element in Figure 1.12.',
      answer: 'Since mature sieve tube elements lack a nucleus, the nucleus of the companion cell controls the activities of the sieve tube element.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-13',
    figureNumber: 'Figure 1.13',
    title: 'Cross-Section of Phloem Tissue',
    domain: 'plant',
    pageRef: 'Page 9',
    explanation:
      'Transverse section of Phloem showing sieve tube with sieve plate pores, companion cell with nucleus, phloem parenchyma, and dead phloem fibres scattered in the phloem tissue.',
    identificationPoints: [
      'Sieve plates visible face-on with sieve plate pores.',
      'Companion cells situated directly beside sieve tubes.',
      'Phloem fibres are dead cells scattered in phloem tissue.',
    ],
    labels: [
      { id: 'f1-13-st', label: 'Sieve Tube & Sieve Plate Pores', x: 40, y: 46, description: 'Wide lumen showing perforated sieve plate' },
      { id: 'f1-13-cc', label: 'Companion Cell', x: 60, y: 40, description: 'Nucleated cell beside sieve tube' },
      { id: 'f1-13-pp', label: 'Phloem Parenchyma', x: 34, y: 74, description: 'Thin-walled living cell' },
      { id: 'f1-13-pf', label: 'Phloem Fibre', x: 74, y: 72, description: 'Dead cell scattered in phloem tissue' },
    ],
    examQuestion: {
      prompt: 'Which cell type in Figure 1.13 is non-living at maturity?',
      answer: 'Phloem fibre.',
      marks: 1,
    },
  },
  {
    id: 'fig-1-14',
    figureNumber: 'Figure 1.14',
    title: 'Different Tissues in the Human Body',
    domain: 'animal',
    pageRef: 'Page 10',
    explanation:
      'Anatomical diagram showing examples of human body tissues: Connective tissue, Bone tissue, Epithelial tissue, Nervous tissue, Cardiac muscle tissue, and Smooth muscle tissue.',
    identificationPoints: [
      'Shows all 6 textbook callouts from Figure 1.14.',
      'Illustrates the four main animal tissue families in the human body.',
    ],
    labels: [
      { id: 'f1-14-ner', label: 'Nervous Tissue', x: 50, y: 14, description: 'Receives and transmits nerve impulses' },
      { id: 'f1-14-epi', label: 'Epithelial Tissue', x: 26, y: 36, description: 'Covers external and internal surfaces' },
      { id: 'f1-14-car', label: 'Cardiac Muscle Tissue', x: 52, y: 42, description: 'Exclusively in the heart wall' },
      { id: 'f1-14-con', label: 'Connective Tissue', x: 74, y: 42, description: 'Connects tissues and organs' },
      { id: 'f1-14-smo', label: 'Smooth Muscle Tissue', x: 50, y: 58, description: 'Found in digestive tract & internal organs' },
      { id: 'f1-14-bon', label: 'Bone Tissue', x: 72, y: 74, description: 'Hard connective tissue providing support' },
    ],
    examQuestion: {
      prompt: 'Name the four main tissue types present in the human body.',
      answer: 'Epithelial tissue, Connective tissue, Muscle tissue, and Nervous tissue.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-15',
    figureNumber: 'Figure 1.15',
    title: 'Epithelial Tissue (Cell Shape & Number of Layers)',
    domain: 'animal',
    pageRef: 'Page 11',
    explanation:
      'Illustrates tightly packed epithelial cells resting on a non-cellular basement membrane, classified according to cell shape and number of cell layers.',
    identificationPoints: [
      'Non-cellular basement membrane beneath cells.',
      'Tightly packed without intercellular spaces.',
      'Classified by shape of cell and number of cell layers.',
    ],
    labels: [
      { id: 'f1-15-squ', label: 'Flat Epithelial Cells', x: 20, y: 36, description: 'Single layer of flat cells' },
      { id: 'f1-15-cub', label: 'Cube-shaped Cells', x: 46, y: 36, description: 'Single layer of cube-shaped cells' },
      { id: 'f1-15-col', label: 'Tall Columnar Cells', x: 76, y: 36, description: 'Elongated epithelial cells' },
      { id: 'f1-15-bas', label: 'Basement Membrane', x: 50, y: 74, description: 'Non-cellular sheet upon which cells rest' },
    ],
    examQuestion: {
      prompt: 'State three functions of epithelial tissue and two textbook locations (page 11).',
      answer: 'Functions: Protection, Absorption, Perception of stimuli, Secretion, Filtration. Locations: Wall of blood capillaries, Thyroid gland, Lining of nasal cavity, Wall of urinary bladder, Skin.',
      marks: 3,
    },
  },
  {
    id: 'fig-1-16',
    figureNumber: 'Figure 1.16',
    title: 'Different Connective Tissues in a Human Arm',
    domain: 'animal',
    pageRef: 'Page 12',
    explanation:
      'Shows connective tissues present in a human arm as labeled in Figure 1.16: Connective tissue under skin, Bones, Cartilage, and Blood.',
    identificationPoints: [
      'Bones provide rigid structural support.',
      'Cartilage cushions bone ends at joints.',
      'Connective tissue under skin and Blood inside vessels.',
    ],
    labels: [
      { id: 'f1-16-bon', label: 'Bones', x: 42, y: 32, description: 'Hard connective tissue providing support' },
      { id: 'f1-16-car', label: 'Cartilage', x: 52, y: 52, description: 'Smooth supportive tissue at joints' },
      { id: 'f1-16-ski', label: 'Connective Tissue Under Skin', x: 24, y: 60, description: 'Connective tissue beneath the skin' },
      { id: 'f1-16-bld', label: 'Blood', x: 74, y: 44, description: 'Fluid connective tissue with plasma matrix' },
    ],
    examQuestion: {
      prompt: 'Name the four connective tissues labeled in the human arm in Figure 1.16.',
      answer: 'Connective tissue under skin, Bones, Cartilage, and Blood.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-17',
    figureNumber: 'Figure 1.17',
    title: 'Blood Tissue (Microscopic Components)',
    domain: 'animal',
    pageRef: 'Page 12',
    explanation:
      'Microscopic view of human blood tissue showing the fluid matrix (plasma), red blood cells (erythrocytes), white blood cells (leucocytes), and platelets (cellular fragments).',
    identificationPoints: [
      'Plasma is a fluid matrix not secreted by blood cells.',
      'Fibres appear only during blood clotting.',
      'Contains red blood cells, white blood cells, and platelets.',
    ],
    labels: [
      { id: 'f1-17-pla', label: 'Plasma', x: 20, y: 24, description: 'Fluid matrix of blood tissue' },
      { id: 'f1-17-rbc', label: 'Red Blood Cell (Erythrocyte)', x: 35, y: 55, description: 'Transports respiratory gases (O2)' },
      { id: 'f1-17-wbc', label: 'White Blood Cell (Leucocyte)', x: 68, y: 44, description: 'Destroys microbes by phagocytosis and antibodies' },
      { id: 'f1-17-plt', label: 'Platelets', x: 74, y: 74, description: 'Cellular fragments essential for clotting' },
    ],
    examQuestion: {
      prompt: 'State the three main functions of blood tissue (page 12).',
      answer: '1. Transportation (respiratory gases, nutrients, excretory materials, hormones). 2. Protection (phagocytosis and antibodies). 3. Maintenance of homeostasis.',
      marks: 3,
    },
  },
  {
    id: 'fig-1-18',
    figureNumber: 'Figure 1.18',
    title: 'Smooth Muscle Tissue',
    domain: 'animal',
    pageRef: 'Page 13',
    explanation:
      'Shows spindle-shaped, unbranched smooth muscle cells enclosed by plasma membranes, each with a single central nucleus and no cross striations.',
    identificationPoints: [
      'Spindle-shaped unbranched cells.',
      'Single centrally positioned nucleus.',
      'No cross striations; plasma membrane surrounds each cell.',
    ],
    labels: [
      { id: 'f1-18-cell', label: 'Spindle-shaped Cell', x: 36, y: 34, description: 'Unbranched spindle-shaped smooth muscle cell' },
      { id: 'f1-18-nuc', label: 'Nucleus', x: 52, y: 50, description: 'Single central nucleus' },
      { id: 'f1-18-pm', label: 'Plasma Membrane', x: 72, y: 62, description: 'Cell membrane enclosing the smooth muscle cell' },
    ],
    examQuestion: {
      prompt: 'Give the four textbook locations of smooth muscle tissue (page 13).',
      answer: 'Walls of the digestive tract, uterus, blood vessels, and bladder.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-19',
    figureNumber: 'Figure 1.19',
    title: 'Skeletal Muscle Tissue',
    domain: 'animal',
    pageRef: 'Page 14',
    explanation:
      'Shows parallel, long, cylindrical, unbranched skeletal muscular fibres surrounded by plasma membranes, with cross striations and multiple peripheral nuclei.',
    identificationPoints: [
      'Long cylindrical unbranched skeletal muscular fibres.',
      'Clear cross striations and plasma membrane.',
      'Multinucleate with peripheral nuclei.',
    ],
    labels: [
      { id: 'f1-19-fib', label: 'Skeletal Muscular Fibre', x: 26, y: 28, description: 'Long cylindrical unbranched muscle fibre' },
      { id: 'f1-19-str', label: 'Cross Striations', x: 52, y: 48, description: 'Alternating dark and light cross bands' },
      { id: 'f1-19-nuc', label: 'Peripheral Nucleus', x: 72, y: 30, description: 'Multinucleate with nuclei at periphery' },
      { id: 'f1-19-pm', label: 'Plasma Membrane', x: 74, y: 66, description: 'Outer membrane enclosing muscle fibre' },
    ],
    examQuestion: {
      prompt: 'List the four examples of skeletal muscles given on page 14 of the textbook.',
      answer: 'Bicep muscle, Tricep muscle, Muscles in leg, and Facial muscles.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-20',
    figureNumber: 'Figure 1.20',
    title: 'Cardiac Muscle Tissue',
    domain: 'animal',
    pageRef: 'Page 14',
    explanation:
      'Shows short, branched, striated cardiac muscle cells enclosed by plasma membranes, each with a single central nucleus and connected by intercalated discs.',
    identificationPoints: [
      'Short branched cells exclusively in the vertebrate heart.',
      'Intercalated discs present among cells.',
      'Uninucleate and striated.',
    ],
    labels: [
      { id: 'f1-20-bra', label: 'Branched Cell', x: 28, y: 34, description: 'Short branched cardiac muscle cell' },
      { id: 'f1-20-nuc', label: 'Nucleus', x: 50, y: 46, description: 'Uninucleate cell' },
      { id: 'f1-20-int', label: 'Intercalated Disc', x: 66, y: 42, description: 'Junction present among cardiac muscle cells' },
      { id: 'f1-20-pm', label: 'Plasma Membrane & Striations', x: 38, y: 74, description: 'Cross striations within plasma membrane' },
    ],
    examQuestion: {
      prompt: 'Where is cardiac muscle tissue exclusively found, and what junction connects its cells?',
      answer: 'Exclusively in the vertebrate heart; adjacent cells are connected by intercalated discs.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-21',
    figureNumber: 'Figure 1.21',
    title: 'Structure of a Typical Neuron (Nerve Cell)',
    domain: 'animal',
    pageRef: 'Page 15',
    explanation:
      'Detailed diagram of a neuron showing dendrites, cell body (nucleus, mitochondria, Golgi body, ER), axon, myelin sheath, Nodes of Ranvier, and synapsis vesicles at terminals.',
    identificationPoints: [
      'Cell body containing nucleus, mitochondria, Golgi body, and ER.',
      'Dendrites transmit impulses toward cell body; axon carries impulses away.',
      'Myelin sheath, Nodes of Ranvier, and synapsis vesicles.',
    ],
    labels: [
      { id: 'f1-21-den', label: 'Dendrites', x: 16, y: 32, description: 'Receive stimuli and transmit impulses toward cell body' },
      { id: 'f1-21-cb', label: 'Cell Body', x: 28, y: 48, description: 'Contains nucleus, mitochondria, Golgi body, ER' },
      { id: 'f1-21-ax', label: 'Axon', x: 50, y: 50, description: 'Long fibre conducting impulses away from cell body' },
      { id: 'f1-21-mye', label: 'Myelin Sheath', x: 58, y: 36, description: 'Insulating layer increasing speed of impulse transmission' },
      { id: 'f1-21-nod', label: 'Node of Ranvier', x: 67, y: 50, description: 'Gap along the myelin sheath' },
      { id: 'f1-21-ter', label: 'Synapsis Vesicles', x: 88, y: 48, description: 'Terminal vesicles at axon endings' },
    ],
    examQuestion: {
      prompt: 'Name four structures/organelles found inside the cell body of a neuron.',
      answer: 'Nucleus, Mitochondria, Golgi body, and Endoplasmic reticulum.',
      marks: 2,
    },
  },
  {
    id: 'fig-1-22',
    figureNumber: 'Figure 1.22',
    title: 'Types of Neurons (Sensory, Inter, Motor)',
    domain: 'animal',
    pageRef: 'Page 16',
    explanation:
      'Compares the three functional types of neurons from page 16: Sensory neuron (cell body at middle of nerve fibres in ganglion), Inter neuron (completely within CNS with short axons and many dendrites), and Motor neuron (long axon, sometimes > 1 m).',
    identificationPoints: [
      'Sensory neuron: cell body in ganglion; dendrites at sensory organs, axon in CNS.',
      'Inter neuron: whole neuron within CNS; short axons, many dendrites.',
      'Motor neuron: cell body in CNS; long axon (sometimes > 1 m) to effector.',
    ],
    labels: [
      { id: 'f1-22-sen', label: 'Sensory Neuron', x: 22, y: 30, description: 'Receptor → CNS; dendrites at sensory organs, axon in CNS' },
      { id: 'f1-22-gan', label: 'Cell Body in Ganglion', x: 26, y: 60, description: 'At middle of nerve fibres inside ganglion (outside CNS)' },
      { id: 'f1-22-int', label: 'Inter Neuron', x: 52, y: 48, description: 'Within CNS; short axons and many dendrites' },
      { id: 'f1-22-mot', label: 'Motor Neuron', x: 80, y: 48, description: 'CNS → Effector; long axon (sometimes > 1 m)' },
    ],
    examQuestion: {
      prompt: 'According to the Extra knowledge box on page 16, what is special about the length of a motor neuron axon?',
      answer: 'Motor neurons have a long axon, sometimes more than 1 m in length.',
      marks: 1,
    },
  },
];

// ============================================================================
// TEXTBOOK EXERCISE DIAGRAMS (PAGES 18–19: EXERCISE (3) AND EXERCISE (5.))
// ============================================================================
export const EXERCISE_DIAGRAMS: TextbookDiagram[] = [
  {
    id: 'ex-q3-plant-tissues',
    figureNumber: 'Exercise (3)',
    title: 'Identify Plant Tissues (a), (b), and (c)',
    domain: 'plant',
    pageRef: 'Page 18',
    explanation:
      'Textbook Exercise (3) on page 18 shows three plant tissue micrographs: (a) evenly thickened red-stained polygonal dead cells with narrow lumen (Sclerenchyma), (b) living polygonal cells thickened at corners (Collenchyma), and (c) thin-walled rounded living cells with intercellular spaces (Parenchyma).',
    identificationPoints: [
      '(a) Evenly thickened lignified walls + narrow lumen = Sclerenchyma',
      '(b) Uneven cellulose thickening at cell corners = Collenchyma',
      '(c) Thin walls + intercellular spaces = Parenchyma',
    ],
    labels: [
      { id: 'ex3-a', label: '(a) Sclerenchyma', x: 18, y: 20, description: 'Thick lignified walls, dead cells' },
      { id: 'ex3-b', label: '(b) Collenchyma', x: 50, y: 20, description: 'Uneven corner thickenings, living cells' },
      { id: 'ex3-c', label: '(c) Parenchyma', x: 82, y: 20, description: 'Thin cell walls with intercellular spaces' },
    ],
    examQuestion: {
      prompt: 'Name the tissue types given below: (a), (b), (c).',
      answer: '(a) Sclerenchyma tissue, (b) Collenchyma tissue, (c) Parenchyma tissue.',
      marks: 3,
    },
  },
  {
    id: 'ex-q5-animal-tissues',
    figureNumber: 'Exercise (5.)',
    title: 'Identify Animal Tissues (a), (b), and (c)',
    domain: 'animal',
    pageRef: 'Page 19',
    explanation:
      'Textbook Exercise (5.) on page 19 shows three animal tissue diagrams: (a) tightly packed cells resting on a basement membrane (Epithelial tissue), (b) a neuron with cell body, dendrites, and myelinated axon (Nervous tissue), and (c) short branched striated cells with intercalated discs (Cardiac muscle tissue).',
    identificationPoints: [
      '(a) Cells resting on a basement membrane = Epithelial tissue',
      '(b) Neuron with dendrites, cell body, axon = Nervous tissue',
      '(c) Branched striated cells with intercalated discs = Cardiac muscle tissue',
    ],
    labels: [
      { id: 'ex5-a', label: '(a) Epithelial Tissue', x: 18, y: 20, description: 'Cells arranged on a basement membrane' },
      { id: 'ex5-b', label: '(b) Nervous Tissue', x: 50, y: 20, description: 'Neuron conducting nerve impulses' },
      { id: 'ex5-c', label: '(c) Cardiac Muscle Tissue', x: 82, y: 20, description: 'Branched striated cells with intercalated discs' },
    ],
    examQuestion: {
      prompt: 'Name the animal tissues given below in diagrams: (a), (b), (c).',
      answer: '(a) Epithelial tissue, (b) Nervous tissue, (c) Cardiac muscle tissue.',
      marks: 3,
    },
  },
];

export const getDiagramById = (id: string): TextbookDiagram | undefined =>
  TEXTBOOK_DIAGRAMS.find((d) => d.id === id) ??
  EXERCISE_DIAGRAMS.find((d) => d.id === id);

// ============================================================================
// CHAPTER 01 SUMMARY (PAGE 17)
// ============================================================================
export const TEXTBOOK_SUMMARY_P17 = {
  pageRef: 'Page 17',
  flowchart: {
    root: 'Plant tissue',
    branches: [
      {
        name: 'Meristematic tissue',
        items: ['Apical meristem', 'Lateral meristem', 'Intercalary meristem'],
      },
      {
        name: 'Permanent tissue',
        subBranches: [
          {
            name: 'Simple permanent (one type of cell)',
            items: ['Parenchyma', 'Collenchyma', 'Sclerenchyma'],
          },
          {
            name: 'Complex permanent (More than two types of cells)*',
            items: ['Xylem', 'Phloem'],
          },
        ],
      },
    ],
    printNote:
      '*Textbook print quirk (p. 17): The Summary flowchart labels Complex permanent as "More than two types of cells", whereas page 4 states "Different types of cells collected together". Both Xylem and Phloem consist of 4 component cell types.',
  },
  bullets: [
    'According to the ability of cell division, plant tissues can be divided into meristematic tissues and permanent tissues.',
    'There are four main types of animal tissues. They are epithelial tissue, connective tissue, muscle tissue and nervous tissue.',
    'The epithelial tissue carries out functions such as protection, absorption, perception, secretion and filteration (textbook spelling).',
    'The main functions of connective tissues are connecting tissues and organs and providing support to the body.',
    'The three types of muscle tissue are smooth muscle tissue, skeletal muscle tissue and cardiac muscle tissue.',
    'Nervous tissue helps in coordination. It is made up of nerve cells or neurons.',
  ],
};

// ============================================================================
// CHAPTER 01 TECHNICAL TERMS (PAGE 19 — ALL 16 ROWS)
// ============================================================================
export interface TechnicalTermRow {
  english: string;
  sinhala: string;
  tamil: string;
  errataNote?: string;
}

export const TECHNICAL_TERMS_P19: TechnicalTermRow[] = [
  { english: 'Meristematic tissues', sinhala: 'විභාජක පටක', tamil: 'பிரிஇழையம்' },
  { english: 'Apical meristems', sinhala: 'අග්‍රස්ථ විභාජක', tamil: 'உச்சிப் பிரிஇழையம்' },
  {
    english: 'Lateral meristems',
    sinhala: 'පාර්ශ්වික විභාජක',
    tamil: 'இடைப் புகுந்த பிரிஇழையம்',
    errataNote: 'PDF print quirk: Tamil column swapped Lateral & Intercalary meristems (correct Tamil for Lateral is பக்கப் பிரிஇழையம்).',
  },
  {
    english: 'Intercalary meristems',
    sinhala: 'අන්තර්ස්ථ විභාජක',
    tamil: 'பக்கப் பிரிஇழையம்',
    errataNote: 'PDF print quirk: Tamil column swapped Lateral & Intercalary meristems (correct Tamil for Intercalary is இடைப் புகுந்த பிரிஇழையம்).',
  },
  { english: 'Parenchyma tissue', sinhala: 'මෘදුස්තර පටකය', tamil: 'புடைக் கலவிழையம்' },
  { english: 'Collenchyma tissue', sinhala: 'ස්ථූලකෝණාස්තර පටක', tamil: 'ஒட்டுக் கலவிழையம்' },
  { english: 'Sclerenchyma tissue', sinhala: 'දෘඪස්තර පටකය', tamil: 'வல்லருகுக் கலவிழையம்' },
  { english: 'Xylem tissue', sinhala: 'ශෛලම පටකය', tamil: 'காழ்' },
  { english: 'Phloem tissue', sinhala: 'ප්ලෝයම පටකය', tamil: 'உரியம்' },
  { english: 'Fibres', sinhala: 'තන්තු', tamil: 'நார்கள்' },
  { english: 'Sclereids', sinhala: 'උපල', tamil: 'வல்லுருக்கள்' },
  { english: 'Animal tissues', sinhala: 'සත්ත්ව පටක', tamil: 'விலங்கிழையம்' },
  {
    english: 'Epithelial tissues',
    sinhala: 'අපිච්ඡද පටක',
    tamil: 'விலங்கிழையம்',
    errataNote: 'PDF print quirk: repeats Tamil term for "Animal tissues" instead of மேலணி இழையம்.',
  },
  { english: 'Muscle tissues', sinhala: 'පේශි පටක', tamil: 'தசையிழையம்' },
  { english: 'Connective tissues', sinhala: 'සම්බන්ධක පටක', tamil: 'தொடுப்பிழையம்' },
  { english: 'Nervous tissues', sinhala: 'ස්නායු පටක', tamil: 'நரம்பிழையம்' },
];

