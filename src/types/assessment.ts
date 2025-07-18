type GradingScale = {
  grade: string;
  rangeEnd: number;
  rangeStart: number;
  remarks: string;
};

type CompulsorySubject = {
  subjectName: string;
  classLevelIds: string[];
  passMark: number;
};

type AssessmentStructure = {
  assessmentType: string;
  totalScore: number;
  classLevelIds: string[];
};

export enum AssessmentType {
  CA = 'CA',
  EXAM = 'EXAM',
  TEST = 'TEST',
  ASSIGNMENT = 'ASSIGNMENT',
  QUIZ = 'QUIZ',
  OTHER = 'OTHER',
}

export type AssessmentEntryType =
  | 'CA'
  | 'EXAM'
  | 'TEST'
  | 'ASSIGNMENT'
  | 'QUIZ'
  | 'OTHER'
  | 'CLASSNOTE'

export type AssessmentFormData = {
  assessmentStructures: AssessmentStructure[];
  gradingScales: GradingScale[];
  compulsorySubjects: CompulsorySubject[];
};
