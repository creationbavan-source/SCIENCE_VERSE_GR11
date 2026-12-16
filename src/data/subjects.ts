import { SubjectId } from '../types/curriculum';

export interface SubjectDefinition {
  id: SubjectId;
  title: string;
  gradeLabel: string;
  syllabusTag: string;
  description: string;
  accentColor: string;
  chaptersCount: number;
  active: boolean;
}

// Scalable subject registry — additional subjects (Mathematics, English, etc.)
// can be appended here cleanly with active: true.
export const SUBJECTS: SubjectDefinition[] = [
  {
    id: 'science',
    title: 'SCIENCE',
    gradeLabel: 'Grade 11 · Part I',
    syllabusTag: 'Sri Lankan National Syllabus',
    description:
      'Explore cellular organization, interactive 3D histology, optical microscopy, and complete examination mastery starting with Chapter 01: Living Tissues.',
    accentColor: '#10b981',
    chaptersCount: 1,
    active: true,
  },
];
