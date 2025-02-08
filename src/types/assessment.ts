type GradingScale = {
  grade: string;
  scoreRange: string;
  remarks: string;
};

type CompulsorySubject = {
  subject: string;
  applicableClasses: string;
  passMark: string;
};

type AssessmentType = {
  type: string;
  totalScore: string;
  applicableClasses: string;
};

export type AssessmentFormData = {
  assessmentTypes: AssessmentType[];
  gradingScales: GradingScale[];
  compulsorySubjects: CompulsorySubject[];
};
