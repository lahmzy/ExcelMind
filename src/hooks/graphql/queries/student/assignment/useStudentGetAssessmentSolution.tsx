import { gql, useQuery } from "@apollo/client";

interface SolutionOptionType {
  explanation?: string;
  id: string;
  isCorrect: boolean;
  text: string;
}

export type QuestionType =
//   | "COMPLETION"
//   | "ESSAY"
//   | "LONG_ANSWER"
//   | "MATCHING"
//   | "MIXED"
  | "MULTIPLE_CHOICE"
  | "SHORT_ANSWER"
//   | "TRUE_FALSE";
|"FILE_UPLOAD"

export interface QuestionSolutionType {
  correctAnswer?: SolutionOptionType;
  correctAnswerText?: string;
  explanation?: string;
  hintText?: string;
  id: string;
  isCorrect: boolean;
  mediaUrl?: string;
  name: string;
  options?: SolutionOptionType[];
  orderIndex: number;
  points?: number;
  questionType: QuestionType;
  scoreEarned?: number;
  studentAnswer?: SolutionOptionType;
  studentAnswerText?: string;
}

export interface AssessmentSolutionType {
  assessmentId: string;
  assessmentName: string;
  completedAt?: string;
  correctAnswers: number;
  duration?: number;
  grade?: string;
  maxScore: number;
  percentage: number;
  questions: QuestionSolutionType[];
  subjectName: string;
  totalQuestions: number;
  totalScore: number;
}

interface StudentGetAssessmentSolution {
  data: AssessmentSolutionType;
  message: string;
  status: string;
}

interface StudentGetAssessmentSolutionResponse {
  student_getAssessmentSolution: StudentGetAssessmentSolution;
}

const STUDENT_GET_ASSESSMENT_SOLUTION = gql`
  query Student_getAssessmentSolution($assessmentId: String!) {
    student_getAssessmentSolution(assessmentId: $assessmentId) {
      status
      message
      data {
        questions {
          correctAnswerText
          explanation
          isCorrect
          hintText
          mediaUrl
          id
          correctAnswer {
            text
            isCorrect
            id
            explanation
          }
          name
          orderIndex
          points
          scoreEarned
          studentAnswerText
          options {
            explanation
            id
            isCorrect
            text
          }
          questionType
          studentAnswer {
            explanation
            id
            isCorrect
            text
          }
        }
        assessmentId
        assessmentName
        completedAt
        correctAnswers
        duration
        grade
        maxScore
        percentage
        subjectName
        totalQuestions
        totalScore
      }
    }
  }
`;

interface Option {
  assessmentId: string;
}

const useStudentGetAssessmentSolution = ({ assessmentId }: Option) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssessmentSolutionResponse>(STUDENT_GET_ASSESSMENT_SOLUTION, {
    variables: {
      filters: {
        assessmentId,
      },
    },
    skip: !assessmentId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.student_getAssessmentSolution?.data ?? null,
    message: data?.student_getAssessmentSolution?.message,
    status: data?.student_getAssessmentSolution?.status,
  };
};

export default useStudentGetAssessmentSolution;
