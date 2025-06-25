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
  lessonPlanId?:string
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
  lessonPlanId?:string
}

interface AdminGetLessonPlanSubmissions {
  data: LessonPlanSubmission[];
  message: string;
  status: string;
}

export interface AdminGetLessonPlanSubmissionsResponse {
  admin_getLessonPlanSubmissions: AdminGetLessonPlanSubmissions;
}

const ADMIN_GET_LESSON_PLAN_SUBMISSIONS = gql`
 query Admin_getLessonPlanSubmissions($filter: LessonPlanSubmissionFilterInput!) {
  admin_getLessonPlanSubmissions(filter: $filter) {
    data {
      adminFeedback

      dueDate
      isOverdue
      lastReminderSent

      remindersSent
      state
      status
      submissionNotes
      submittedAt
      weekNumber
      lessonPlan {
        title
        subject {
          subjectName
        }
        approvalOrRejectionFeedback
        approvedAt
        fileSize
        fileType
        fileUrl
        fileName
        approvedBy {
         
          firstName
          fullName
          isHRComplete
          lastName
          phoneNumber
          state
        }
        class {
          classArmName
          className
        }
        comments {
          attachments
          comment
          createdAt
          isAdminComment
          updatedAt
          user {
            admissionNumber
            avatarUrl
            country
            firstName
            fullName
            isHRComplete
            lastName
            phoneNumber
            state
            timeZone
          }
        }
        createdBy {
          admissionNumber
          avatarUrl
          country
          firstName
          fullName
          isHRComplete
          lastName
          phoneNumber
          state
          timeZone
        }
        curriculum {
          description
          feedbackFiles
          fileSize
          fileType
          resources {
            description
            fileName
            fileSize
            fileType
            title
            type
            url
          }
          status
          subject {
            code
            description
            id
            isCompulsory
            isEligibleForVirtualClassroom
            passMark
            subjectName
          }
          title
        }
        evaluationMethods
        feedbackFiles
        fileName
        fileSize
        fileType
        fileUrl
        instructionalMaterials {
          description
          fileName
          fileSize
          fileType
          title
          type
          url
        }
        objectives
        organization {
          defaultLocale
          defaultTimeZone
          logo
          schoolName
          schoolNameSlug
          setupCompletion
          setupProgress
        }
        status
        term {
          endDate
          isActive
          name
          schoolFees {
            allowInstallmentPayment
            basePaymentAmount
            disableFeesAfterPaymentPeriod
            educationLevel
            feeEntries {
              amount
              category
              description
              dueDate
              duration
              name
            }
            paymentFrequency
          }
          startDate
          termPlacementPosition
        }
        weekNumber
      }
      subject {
        subjectName
      }
      lessonPlanId
    }
    message
    status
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

<<<<<<< adminLessonPlanNew
  
=======
  console.log(weekNumber)
>>>>>>> develop
  const { data, loading, error, refetch } = useQuery<AdminGetLessonPlanSubmissionsResponse>(ADMIN_GET_LESSON_PLAN_SUBMISSIONS, {
    variables: {
      filter: {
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
