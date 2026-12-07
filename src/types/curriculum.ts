export type GradeId = 'grade-10' | 'grade-11' | 'grade-12';

export type SubjectSlug = 'toan' | 'vat-li' | 'hoa-hoc' | 'ngu-van' | 'tieng-anh';

export type VerificationStatus =
  | 'verified-textbook'
  | 'supplementary'
  | 'pending-review';

export interface Grade {
  id: GradeId;
  name: string;
  shortName: string;
  textbookSeries: string;
  isAvailable: boolean;
}

export interface Subject {
  id: string;
  gradeId: GradeId;
  slug: SubjectSlug;
  name: string;
  englishName: string;
  description: string;
  textbookTitle: string;
  volumeNote: string;
  iconName: 'sigma' | 'atom' | 'flask' | 'feather' | 'languages';
  featuredTopics: string[];
}

export interface Chapter {
  id: string;
  gradeId: GradeId;
  subjectSlug: SubjectSlug;
  order: number;
  volume: 'Tập 1' | 'Tập 2' | 'Cả năm';
  title: string;
  description: string;
}

export interface Reference {
  id: string;
  title: string;
  source: string;
  url?: string;
  note?: string;
}

export interface ConceptDefinition {
  term: string;
  definition: string;
  status: VerificationStatus;
  additionalNote?: string;
}

export interface WorkedExample {
  id: string;
  problem: string;
  solutionSteps: string[];
  answer: string;
  status: VerificationStatus;
}

export interface Exercise {
  id: string;
  lessonId: string;
  question: string;
  options?: string[];
  correctOptionIndex?: number;
  hint: string;
  explanation: string;
  status: VerificationStatus;
}

export interface Lesson {
  id: string;
  gradeId: GradeId;
  subjectSlug: SubjectSlug;
  chapterId: string;
  order: number;
  title: string;
  status: VerificationStatus;
  estimatedMinutes: number;
  keywords: string[];
  keyConcepts: string[];
  theorySummary: string[];
  supplementaryExplanation?: string;
  definitions: ConceptDefinition[];
  importantFormulaIds: string[];
  workedExamples: WorkedExample[];
  exercises: Exercise[];
  relatedLessonIds: string[];
  references: Reference[];
  updatedAt: string;
}

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit?: string;
}

export interface DerivedFormula {
  label: string;
  latex: string;
  note?: string;
}

export interface Formula {
  id: string;
  gradeId: GradeId;
  subjectSlug: SubjectSlug;
  chapterId: string;
  topic: string;
  name: string;
  latex: string;
  plainText: string;
  variables: FormulaVariable[];
  conditions: string;
  units: string;
  derivedFormulas?: DerivedFormula[];
  workedExample: {
    problem: string;
    solution: string;
  };
  commonMistakes: string[];
  relatedFormulaIds: string[];
  status: VerificationStatus;
  supplementaryNote?: string;
  references: Reference[];
}

export type ResourceCategory =
  | 'website-mien-phi'
  | 'tai-lieu-tham-khao'
  | 'cong-cu-hoc-tap'
  | 'de-luyen-tap'
  | 'nguon-huu-ich';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  subjects: (SubjectSlug | 'all')[];
  url: string;
  provider: string;
  isFree: boolean;
}
