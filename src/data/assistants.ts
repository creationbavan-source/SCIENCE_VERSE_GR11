import { AssistantId } from '../types/curriculum';

export interface AssistantProfile {
  id: AssistantId;
  name: string;
  codename: string;
  avatar: string;
  personality: string;
  greeting: string;
  accentHex: string;
  secondaryHex: string;
  cardGradient: string;
  badgeText: string;
  voiceProfile: {
    pitch: number;
    rate: number;
    voiceStyle: string;
  };
  lines: {
    welcome: (studentName: string) => string;
    subjectPrompt: (studentName: string) => string;
    chapterPrompt: string;
    topicSelect: (topicName: string) => string;
    labWelcome: (stationName: string) => string;
    correctAnswer: string;
    wrongAnswer: string;
  };
}

export const ASSISTANTS: AssistantProfile[] = [
  {
    id: 'gojo',
    name: 'GOJO',
    codename: 'Infinity Bio-Strategist',
    avatar: '/src/assets/images/assistant_gojo_original_1797402557192.jpg',
    personality: 'Confident, humorous and extremely energetic.',
    greeting: 'Relax! With me as your guide, even the trickiest living tissues will look crystal clear.',
    accentHex: '#22d3ee',
    secondaryHex: '#8b5cf6',
    cardGradient: 'from-cyan-500/20 via-slate-900 to-violet-500/20',
    badgeText: 'High-Energy Prodigy',
    voiceProfile: {
      pitch: 1.06,
      rate: 1.04,
      voiceStyle: 'Crisp & energetic synthetic voice',
    },
    lines: {
      welcome: (studentName) =>
        `Welcome to the BAVAN BIOVERSE, ${studentName}! Your journey to mastering science begins now!`,
      subjectPrompt: (studentName) => `Which subjects do you want to master, ${studentName}?`,
      chapterPrompt: 'How would you like to begin your learning journey?',
      topicSelect: (topicName) => `Excellent choice! Let's master ${topicName}.`,
      labWelcome: (stationName) =>
        `Welcome to this experiment. Let me guide you through ${stationName}!`,
      correctAnswer: 'Flawless call! Your scientific vision is sharper than an optical microscope.',
      wrongAnswer: 'Close! Re-check the textbook structure carefully and take another confident shot.',
    },
  },
  {
    id: 'naruto',
    name: 'NARUTO',
    codename: 'Solar Bio-Cadet',
    avatar: '/src/assets/images/assistant_naruto_original_1797402557127.jpg',
    personality: 'Friendly, motivational and encouraging.',
    greeting: 'Believe it! Step by step, we are going to master every single cell and tissue together!',
    accentHex: '#f59e0b',
    secondaryHex: '#10b981',
    cardGradient: 'from-amber-500/20 via-slate-900 to-emerald-500/20',
    badgeText: 'Relentless Motivator',
    voiceProfile: {
      pitch: 1.12,
      rate: 1.05,
      voiceStyle: 'Warm & upbeat synthetic voice',
    },
    lines: {
      welcome: (studentName) =>
        `Welcome to the BAVAN BIOVERSE, ${studentName}! Your journey to mastering science begins now!`,
      subjectPrompt: (studentName) => `Which subjects do you want to master, ${studentName}?`,
      chapterPrompt: 'How would you like to begin your learning journey?',
      topicSelect: (topicName) => `Excellent choice! Let's master ${topicName}.`,
      labWelcome: (stationName) =>
        `Welcome to this experiment. Let me guide you through ${stationName}!`,
      correctAnswer: 'Awesome job! Every checkpoint you crush brings you closer to total mastery!',
      wrongAnswer: 'Never give up! Read the textbook highlight again and try once more!',
    },
  },
  {
    id: 'obito',
    name: 'OBITO',
    codename: 'Dimensional Analyst',
    avatar: '/src/assets/images/assistant_obito_original_1797402557543.jpg',
    personality: 'Mysterious, intelligent and serious.',
    greeting: 'Look past the surface. Every organism is built from hidden patterns of specialized tissues.',
    accentHex: '#a855f7',
    secondaryHex: '#f97316',
    cardGradient: 'from-violet-500/20 via-slate-950 to-amber-500/15',
    badgeText: 'Precision Theorist',
    voiceProfile: {
      pitch: 0.9,
      rate: 0.95,
      voiceStyle: 'Calm & analytical deep synthetic voice',
    },
    lines: {
      welcome: (studentName) =>
        `Welcome to the BAVAN BIOVERSE, ${studentName}! Your journey to mastering science begins now!`,
      subjectPrompt: (studentName) => `Which subjects do you want to master, ${studentName}?`,
      chapterPrompt: 'How would you like to begin your learning journey?',
      topicSelect: (topicName) => `Excellent choice! Let's master ${topicName}.`,
      labWelcome: (stationName) =>
        `Welcome to this experiment. Let me guide you through ${stationName}!`,
      correctAnswer: 'Accurate deduction. You saw straight through the microscopic structure.',
      wrongAnswer: 'Examine the structural evidence again. Precision separates mastery from guesswork.',
    },
  },
  {
    id: 'luffy',
    name: 'LUFFY',
    codename: 'Bio-Frontier Captain',
    avatar: '/src/assets/images/assistant_luffy_original_1797402566311.jpg',
    personality: 'Adventurous, playful and enthusiastic.',
    greeting: 'Yosh! Ready to set sail across plant vessels, beating hearts, and lightning-fast nerves?',
    accentHex: '#10b981',
    secondaryHex: '#ef4444',
    cardGradient: 'from-rose-500/20 via-slate-900 to-emerald-500/20',
    badgeText: 'Fearless Explorer',
    voiceProfile: {
      pitch: 1.15,
      rate: 1.07,
      voiceStyle: 'Spirited & playful synthetic voice',
    },
    lines: {
      welcome: (studentName) =>
        `Welcome to the BAVAN BIOVERSE, ${studentName}! Your journey to mastering science begins now!`,
      subjectPrompt: (studentName) => `Which subjects do you want to master, ${studentName}?`,
      chapterPrompt: 'How would you like to begin your learning journey?',
      topicSelect: (topicName) => `Excellent choice! Let's master ${topicName}.`,
      labWelcome: (stationName) =>
        `Welcome to this experiment. Let me guide you through ${stationName}!`,
      correctAnswer: 'Woohoo! That was spot-on! Onward to the next discovery!',
      wrongAnswer: 'Haha, almost got it! Check the clues on screen and let us try again!',
    },
  },
  {
    id: 'doraemon',
    name: 'DORAEMON',
    codename: 'Future Lab Companion',
    avatar: '/src/assets/images/assistant_doraemon_original_1797402559629.jpg',
    personality: 'Helpful, patient and knowledgeable.',
    greeting: 'Hello! I have every Grade 11 textbook slide, 3D model, and helpful tip ready for you!',
    accentHex: '#38bdf8',
    secondaryHex: '#34d399',
    cardGradient: 'from-sky-500/20 via-slate-900 to-cyan-500/20',
    badgeText: 'Patient Encyclopedia',
    voiceProfile: {
      pitch: 1.18,
      rate: 0.98,
      voiceStyle: 'Clear & friendly helper synthetic voice',
    },
    lines: {
      welcome: (studentName) =>
        `Welcome to the BAVAN BIOVERSE, ${studentName}! Your journey to mastering science begins now!`,
      subjectPrompt: (studentName) => `Which subjects do you want to master, ${studentName}?`,
      chapterPrompt: 'How would you like to begin your learning journey?',
      topicSelect: (topicName) => `Excellent choice! Let's master ${topicName}.`,
      labWelcome: (stationName) =>
        `Welcome to this experiment. Let me guide you through ${stationName}!`,
      correctAnswer: 'Wonderful! You remembered that textbook principle accurately.',
      wrongAnswer: 'No worries at all! Let us review the simpler explanation and try again together.',
    },
  },
];

export function getAssistantById(id?: AssistantId | null): AssistantProfile {
  return ASSISTANTS.find((a) => a.id === id) ?? ASSISTANTS[0];
}
