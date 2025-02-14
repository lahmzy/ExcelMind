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

type AssessmentType = {
  assessmentType: string;
  totalScore: number;
  classLevelIds: string[];
};

export type AssessmentFormData = {
  assessmentStructures: AssessmentType[];
  gradingScales: GradingScale[];
  compulsorySubjects: CompulsorySubject[];
};
