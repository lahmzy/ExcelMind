
export interface BaseAssessmentAnswer {
  selectedOptionId?: string;
  text?: string;
}


export interface BaseAssessmentQuestion {
  id: string;
  name: string;
  questionType: "MULTIPLE_CHOICE" | "SHORT_ANSWER";
  options?: { key: string; text: string }[];
}

type SubmissionStatus =
  | "APPROVED"
  | "GRADED"
  | "NOT_GRADED"
  | "PENDING_REVIEW";

export interface SimpleUserType {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
}

export interface BaseAssessmentSubmissionEntry {
  answer: BaseAssessmentAnswer;
  question: BaseAssessmentQuestion;
}

export interface BaseAssessmentSubmissionType {
  id: string;
  entries: BaseAssessmentSubmissionEntry[];
  isMultipleChoice: boolean;
  progress: number;
  score?: number;
  state: "NOT_SUBMITTED" | "SUBMITTED";
  status: SubmissionStatus;
  student: SimpleUserType;
  totalQuestions: number;
}


export const sampleSubmissions: BaseAssessmentSubmissionType[] = [
  {
    id: "sub1",
    entries: [
      {
        question: {
          id: "q1",
          name: "What is the capital of Nigeria?",
          questionType: "MULTIPLE_CHOICE",
          options: [
            { key: "a", text: "Lagos" },
            { key: "b", text: "Abuja" },
            { key: "c", text: "Kano" },
          ],
        },
        answer: {
          selectedOptionId: "b",
          text: "b",
        },
      },
    ],
    isMultipleChoice: true,
    progress: 100,
    score: 8,
    state: "SUBMITTED",
    status: "GRADED",
    student: {
      id: "stu1",
      email: "jane.doe@example.com",
      firstName: "Jane",
      lastName: "Doe",
    },
    totalQuestions: 1,
  },
  {
    id: "sub2",
    entries: [
      {
        question: {
          id: "q2",
          name: "Explain the theory of relativity.",
          questionType: "SHORT_ANSWER",
        },
        answer: {
          text: "It's about spacetime and gravity.",
        },
      },
    ],
    isMultipleChoice: false,
    progress: 50,
    score: 0,
    state: "NOT_SUBMITTED",
    status: "PENDING_REVIEW",
    student: {
      id: "stu2",
      email: "john.smith@example.com",
      firstName: "John",
      lastName: "Smith",
    },
    totalQuestions: 1,
  },
];
