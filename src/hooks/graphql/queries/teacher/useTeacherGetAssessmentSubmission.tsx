import { gql, useQuery } from "@apollo/client";
import { ClassLevelType, NotificationType } from "./useTeacherGetAssessmentSubmissions";

interface SimpleUserType {
  id: string; // Required (GraphQL `String!`)
  email: string; // Required (GraphQL `String!`)
  firstName?: string; // Optional (no `!` in schema)
  lastName?: string; // Optional (no `!` in schema)
  avatarUrl?: string; // Optional (no `!` in schema)
}

export interface OptionType {
  id: string;
  text: string;
}

export interface BaseAssessmentQuestion {
  id: string;
  name: string;
  questionType: string;
  orderIndex: number;
  options: OptionType[];
  mediaType?: string;
  mediaUrl?: string;
}

interface ApplicableClassDto {
  id: string;
  className: string;
  classArmName?: string;
}

interface TeacherDto {
  id: string;
  fullName?: string;
  email?: string;
}

interface AssessmentSubjectType {
  id: string;
  subjectName: string;
  code?: string;
  description?: string;
  isCompulsory: boolean;
  passMark: number;
  applicableClasses: ApplicableClassDto[];
  teachers: TeacherDto[];
}

interface AssessmentSubmissionType {
  id: string;
  assessmentId: string;
  studentId: string;
  score?: number;
}

interface TermType {
  id: string;
  name: string;
  startDate: string; // DateTime! (ISO string format)
  endDate: string; // DateTime! (ISO string format)
  isActive: boolean;
  termPlacementPosition: number; // Float!
}

interface TermBasedAssessment {
  id: string;
  name: string;
  dueDate: string;
  points: number;
  mode: string; // Could be enum (e.g., "QUIZ", "HOMEWORK", "TEST")
  applicableClasses: ClassLevelType[];
  assigneeIds: string[]; // Array of user/student IDs
  author: SimpleUserType;
  notificationChannels: NotificationType[];
  questions?: BaseAssessmentQuestion[]; // Optional (may not exist in all queries)
  subject?: AssessmentSubjectType; // Optional
  submissions: AssessmentSubmissionType[];
  term: TermType;
}

type SubmissionStatus = "APPROVED" | "GRADED" | "NOT_GRADED" | "PENDING_REVIEW";

interface BaseAssessmentAnswer {
  selectedOptionId: string;
  text: string;
}

interface StandardAssessmentQuestion {
  id: string;
  name: string;
  orderIndex: number;
  questionType: string;
  correctAnswer: OptionType;
  options: OptionType[];
  mediaType: string | null;
  mediaUrl: string | null;
}

export interface StandardAssessmentSubmissionEntry {
  answer: BaseAssessmentAnswer;
  earnedPoints: number;
  isAnswerCorrect: boolean;
  maxPossiblePoints: number;
  question: StandardAssessmentQuestion;
}

interface ExtendedAssessmentSubmissionType {
  id: string;
  assessment: TermBasedAssessment;
  entries: StandardAssessmentSubmissionEntry[];
  isMultipleChoice: boolean;
  progress: number;
  score: number | null;
  state: "NOT_SUBMITTED" | "SUBMITTED";
  status: SubmissionStatus;
  student: SimpleUserType;
  totalQuestions: number;
  maxPosssiblePoints:number
}

interface TeacherGetAssessmentSubmission {
  data: ExtendedAssessmentSubmissionType;
  message: string;
  status: string;
}

interface TeacherGetAssessmentSubmissionResponse {
  teacher_getAssessmentSubmission: TeacherGetAssessmentSubmission;
}

const TEACHER_GET_ASSESSMENT_SUBMISSION = gql`
  query Teacher_getAssessmentSubmission($submissionId: String!) {
    teacher_getAssessmentSubmission(submissionId: $submissionId) {
      message
      status
      data {
        isMultipleChoice
        id
        assessment {
          assigneeIds
          author {
            avatarUrl
            email
            firstName
            id
            lastName
          }
          dueDate
          applicableClasses {
            classArms {
              classArmName
              id
            }
            className
            id
          }
          id
          mode
          name
          notificationChannels
          points
          subject {
            code
            description
            id
            isCompulsory
            passMark
            subjectName
            teachers {
              id
              fullName
              email
            }
            applicableClasses {
              classArmName
              className
              id
            }
          }
          questions {
            id
            mediaType
            mediaUrl
            name
            orderIndex
            questionType
            options {
              text
              id
            }
          }
          term {
            endDate
            id
            isActive
            name
            startDate
            termPlacementPosition
          }
          submissions {
            studentId
            score
            id
            assessmentId
          }
        }
        progress
        score
        state
        status
        student {
          avatarUrl
          email
          firstName
          id
          lastName
        }
        totalQuestions
        entries {
          answer {
            selectedOptionId
            text
          }
          earnedPoints
          isAnswerCorrect
          maxPossiblePoints
          question {
            correctAnswer {
              id
              text
            }
            id
            mediaType
            mediaUrl
            name
            options {
              id
              text
            }
            orderIndex
            questionType
          }
        }
      }
    }
  }
`;
interface Options {
  submissionId: string;
}

const useTeacherGetAssessmentSubmission = ({ submissionId }: Options) => {
  const { data, loading, error, refetch } = useQuery<TeacherGetAssessmentSubmissionResponse>(TEACHER_GET_ASSESSMENT_SUBMISSION, {
    variables: {
      submissionId,
    },
    skip: !submissionId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getAssessmentSubmission?.data,
    message: data?.teacher_getAssessmentSubmission?.message,
    status: data?.teacher_getAssessmentSubmission?.status,
  };
};

export default useTeacherGetAssessmentSubmission;
