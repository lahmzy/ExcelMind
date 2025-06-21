import { gql, useQuery } from "@apollo/client";
import { ClassNameEnum } from "../attendance/useAdminGetTeacherClassAttendanceSummary";
import { ResourceType } from "./useAdminGetCurriculum";

export type LessonPlanStatus = "APPROVED" | "DRAFT" | "PENDING" | "REJECTED";

export type LessonPlanSubmissionState = "COMPLETED" | "LATE" | "PENDING";

export type LessonPlanSubmissionStatus = "APPROVED" | "NOT_SUBMITTED" | "OVERDUE" | "REJECTED" | "SUBMITTED";

export interface LessonPlanResource {
  description?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
  fileType?: string | null;
  title: string;
  type: ResourceType;
  url: string;
}

export interface CurriculumResource {
  description?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
  fileType?: string | null;
  title: string;
  type: ResourceType;
  url: string;
}

export interface Curriculum {
  academicSession: AcademicSession;
  approvalOrRejectionFeedback: string;
  approvedAt?: string | null; // ISO Date string
  approvedBy: User;
  classLevel: string;
  comments?: EmbeddedComment[];
  createdBy: User;
  description?: string | null;
  feedbackFiles?: string[];
  resources?: CurriculumResource[];
  status: string;
  title: string;
}

export interface User {
  admissionNumber?: string | null;
  assignedClasses?: ClassLevel[];
  avatarUrl?: string | null;
  classArm?: ClassLevel | null;
  classLevel?: ClassLevel | null;
  classTeacherFor?: ClassLevel[];
  country?: string | null;
  firstName?: string | null;
  fullName: string;
  isHRComplete?: boolean | null;
  lastName?: string | null;
  phoneNumber?: string | null;
  state?: string | null;
  timeZone?: string | null;
}

export interface EmbeddedComment {
  comment: string;
  createdAt: string; // ISO Date string
  isAdminComment: boolean;
  updatedAt: string; // ISO Date string
  user: User;
}

export interface LessonPlan {
  approvalOrRejectionFeedback: string;
  approvedAt?: string | null; // ISO Date
  approvedBy?: User | null;
  class: ClassLevel;
  comments?: EmbeddedComment[];
  createdBy: User;
  curriculum: Curriculum;
  evaluationMethods?: string | null;
  feedbackFiles?: string[]; // array of file URLs or names
  fileName?: string | null;
  fileSize?: number | null;
  fileType?: string | null;
  fileUrl?: string | null;
  instructionalMaterials?: LessonPlanResource[];
  objectives: string;
  status: LessonPlanStatus;
  title: string;
  weekNumber: number;
}

export interface ClassLevel {
  classArmName?: string | null;
  className: ClassNameEnum;
}

export interface AcademicSession {
  endDate: string; // ISO Date string
  numberOfTerms: number;
  sessionYear: string;
  startDate: string; // ISO Date string
}

interface OrganizationSubject {
  id: string;
  code: string;
  description: string;
  subjectName: string;
  isCompulsory: boolean;
  isEligibleForVirtualClassroom: boolean;
  passMark?: number; // optional
}

export interface LessonPlanSubmission {
  academicSession: AcademicSession;
  adminFeedback?: string | null;
  class: ClassLevel;
  dueDate: string; // ISO Date string
  isOverdue: boolean;
  lastReminderSent?: string | null; // ISO Date string
  lessonPlan?: LessonPlan | null;
  publisher: User;
  remindersSent: number;
  state: LessonPlanSubmissionState;
  status: LessonPlanSubmissionStatus;
  submissionNotes?: string | null;
  submittedAt?: string | null; // ISO Date string
  teacher: User;
  weekNumber: number;
  subject: OrganizationSubject;
}

interface AdminGetLessonPlanSubmissions {
  data: LessonPlanSubmission[];
  message: string;
  status: string;
}

interface AdminGetLessonPlanSubmissionsResponse {
  admin_getLessonPlanSubmissions: AdminGetLessonPlanSubmissions;
}

const ADMIN_GET_LESSON_PLAN_SUBMISSIONS = gql`
  query Admin_getLessonPlanSubmissions($filter: LessonPlanSubmissionFilterInput!) {
    admin_getLessonPlanSubmissions(filter: $filter) {
      status
      message
      data {
        academicSession {
          endDate
          numberOfTerms
          sessionYear
          startDate
        }
        adminFeedback
        class {
          classArmName
          className
        }
        dueDate
        isOverdue
        lastReminderSent
        lessonPlan {
          approvalOrRejectionFeedback
          approvedAt
          class {
            classArmName
            className
          }
          comments {
            createdAt
            isAdminComment
            updatedAt
            comment
            user {
              admissionNumber
              avatarUrl
              classLevel {
                classArmName
                className
              }
              country
              firstName
              fullName
              isHRComplete
              lastName
              phoneNumber
              state
              timeZone
              assignedClasses {
                classArmName
                className
              }
            }
          }
          curriculum {
            approvalOrRejectionFeedback
            approvedAt
            approvedBy {
              admissionNumber
              avatarUrl
              classArm {
                className
                classArmName
              }
              firstName
              fullName
              country
              lastName
              phoneNumber
            }
            createdBy {
              admissionNumber
              avatarUrl
              country
              classArm {
                className
              }
            }
            title
            description
            resources {
              description
              fileName
              fileSize
              fileType
              title
              url
              type
            }
            status
          }
          evaluationMethods
          fileName
          feedbackFiles
          fileType
          fileSize
          fileUrl
          objectives
          instructionalMaterials {
            description
            fileName
            fileSize
            fileType
            title
            url
            type
          }
          weekNumber
          title
          status
        }
        state
        status
        subject {
          code
          description
          subjectName
          passMark
        }
          teacher {
        avatarUrl
        admissionNumber
        classArm {
          classArmName
          className
        }
      }
    }
  }
`;

interface Options {
  classId?: string;
  isOverdue?: string;
  subjectId?: string;
  teacherId?: string;
  termId?: string;
  weekNumber?: number;
  status?: LessonPlanSubmissionStatus;
}

const useAdminGetLessonPlanSubmissions = ({ classId, isOverdue, subjectId, teacherId, termId, weekNumber, status }: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetLessonPlanSubmissionsResponse>(ADMIN_GET_LESSON_PLAN_SUBMISSIONS, {
    variables: {
      filters: {
        classId,
        isOverdue,
        subjectId,
        teacherId,
        termId,
        weekNumber,
        status,
      },
    },
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getLessonPlanSubmissions?.data ?? [],
    message: data?.admin_getLessonPlanSubmissions?.message,
    status: data?.admin_getLessonPlanSubmissions?.status,
  };
};

export default useAdminGetLessonPlanSubmissions;
