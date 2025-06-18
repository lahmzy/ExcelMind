import { gql,useQuery } from "@apollo/client";

interface ClassArmType {
  id: string;         
  classArmName: string; 

}

export type NotificationType = "EMAIL" | "SMS" | "WHATSAPP" | "IN_APP" | "PUSH";

export interface ClassLevelType {
  id: string;          
  className: string;  
  classArms?: ClassArmType[]; 
}

interface OptionType {
  id: string;
  text: string;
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

interface TermType {
  id: string;
  name: string;
  startDate: string;  // DateTime! (ISO string format)
  endDate: string;    // DateTime! (ISO string format)
  isActive: boolean;
  termPlacementPosition: number;  // Float!
}

interface AssessmentSubmissionType {
  id: string;
  assessmentId: string;
  studentId: string;
  score?: number;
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

interface AssessmentSubmissionStats {
  totalSubmissions: number;
  gradedSubmissions: number;
  assignedStudents: number;
}



interface BaseAssessmentAnswer {
  selectedOptionId?: string;
  text?: string;
}

interface BaseAssessmentQuestion {
  id: string;
  name: string;
  questionType: string;
  orderIndex: number;
  options: OptionType[];
  mediaType?: string;
  mediaUrl?: string;
}

interface BaseAssessmentSubmissionEntry {
  answer: BaseAssessmentAnswer;
  question: BaseAssessmentQuestion;
}

type SubmissionStatus = 
  | "APPROVED"
  | "GRADED"
  | "NOT_GRADED"
  | "PENDING_REVIEW";

interface SimpleUserType {
  id: string;            // Required (GraphQL `String!`)
  email: string;         // Required (GraphQL `String!`)
  firstName?: string;    // Optional (no `!` in schema)
  lastName?: string;     // Optional (no `!` in schema)
  avatarUrl?: string;    // Optional (no `!` in schema)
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

interface OffsetMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

interface PaginatedAssessmentSubmissionType {
  items: BaseAssessmentSubmissionType[];
  metadata: OffsetMetadata;
}


interface StandardAssessmentSubmissionType {
  assessment: TermBasedAssessment;
  stats: AssessmentSubmissionStats;
  submissions: PaginatedAssessmentSubmissionType;
}

interface TeacherGetAssessmentSubmission{
 data: StandardAssessmentSubmissionType
 message:string
 status:string
}

interface TeacherGetAssessmentSubmissionResponse {
 teacher_getAssessmentSubmissions: TeacherGetAssessmentSubmission
}

const TEACHER_GET_ASSESSMENT_SUBMISSION = gql `
 query Teacher_getAssessmentSubmissions($assessmentId: String!, $paginationArgs: OffsetPaginationArgs!, $searchQuery: String, $filters: AssessmentSubmissionFilter) {
  teacher_getAssessmentSubmissions(assessmentId: $assessmentId, paginationArgs: $paginationArgs, searchQuery: $searchQuery, filters: $filters) {
    status
    message
    data {
      assessment {
        author {
          avatarUrl
          email
          firstName
          id
          lastName
        }
        assigneeIds
        applicableClasses {
          className
          id
          classArms {
            classArmName
            id
          }
        }
        dueDate
        id
        mode
        name
        notificationChannels
        points
        questions {
          id
          mediaType
          mediaUrl
          options {
            id
            text
          }
          questionType
          orderIndex
          name
        }
        subject {
          code
          description
          id
          isCompulsory
          passMark
          subjectName
          applicableClasses {
            className
            id
            classArmName
          }
          teachers {
            id
            fullName
            email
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
          assessmentId
          id
          score
          studentId
        }
      }
      stats {
        assignedStudents
        gradedSubmissions
        totalSubmissions
      }
      submissions {
        metadata {
          hasNextPage
          hasPreviousPage
          page
          pageSize
          totalItems
          totalPages
        }
        items {
          id
          isMultipleChoice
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
          }
        }
      }
    }
  }
}
`

interface Options {
    assessmentId:string
    paginationArgs?: { page: number; pageSize: number }
    searchQuery?:string
    filters:{
        assessmentType: "ASSIGNMENT" | "CA" | "EXAM" | "OTHERS" | "QUIZ" | "TEST" | "CLASSNOTE"
        status?: "APPROVED" | "GRADED" | "NOT_GRADED" | "PENDING_REVIEW"
    }
}

const useTeacherGetAssessmentSubmissions = ({assessmentId,paginationArgs,filters,searchQuery}:Options) => {

  
   const { data, loading, error, refetch } = useQuery<TeacherGetAssessmentSubmissionResponse>(TEACHER_GET_ASSESSMENT_SUBMISSION, {
      variables: {
        assessmentId,
        searchQuery,
        filters:{
          assessmentType:filters?.assessmentType,
          status:filters?.status
        },
        paginationArgs
      },
      skip: !assessmentId || !filters?.assessmentType,
    });
  
    return {
      loading,
      refetch,
      error,
      data: data?.teacher_getAssessmentSubmissions?.data,
      message: data?.teacher_getAssessmentSubmissions?.message,
      status: data?.teacher_getAssessmentSubmissions?.status,
    };
}

export default useTeacherGetAssessmentSubmissions
