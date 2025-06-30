import { gql, useQuery } from "@apollo/client";

interface ApplicableClass {
  classArms: {
    id: string;
    classArmName: string;
  }[];
  className: string;
  id: string;
}

interface Author {
  admissionNumber: string;
  assignedClasses: {
    classArmName: string;
    className: string;
  }[];
  avatarUrl: string;
  classLevel: {
    classArmName: string;
    className: string;
  };
  classTeacherFor: {
    classArmName: string;
    className: string;
  };
  country: string;
  firstName: string;
  fullName: string;
  lastName: string;
  phoneNumber: string;
  state: string;
  subjects: {
    applicableClasses: {
      classArmName: string;
      className: string;
    }[];
    isCompulsory: boolean;
    passMark: number;
    subjectName: string;
  }[];
  timezone: string;
}

interface TargetUser {
  avatarUrl: string;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
}

export interface IAnnouncementItem {
  applicableClasses: ApplicableClass[];
  attachmentUrls: string[];
  author: Author;
  content: string;
  created_at: string;
  daysOfTheWeek: string[];
  endDate: string;
  endTime: string;
  id: string;
  isPublished: boolean;
  isReoccuring: boolean;
  isScheduled: boolean;
  notificationChannels: string[];
  publishedAt: string;
  repeatsAt: {
    date: string;
    time: string;
  };
  scheduledPublishAt: string;
  startDate: string;
  startTime: string;
  targetUsers: TargetUser[];
  title: string;
  updated_at: string;
  unpublishedAt: string;
}

interface ResponseData {
  data: IAnnouncementItem[];
  message: string;
  status: string;
}

interface AdminAnnouncementResponse {
  admin_getAnnouncements: ResponseData;
}

export const GET_ADMIN_ANNOUNCEMENTS = gql`
  query AdminGetAnnouncements($filters: AnnouncementFilter) {
    admin_getAnnouncements(filters: $filters) {
      data {
        applicableClasses {
          classArms {
            classArmName
            id
          }
          className
          id
        }
        attachmentUrls
        author {
          admissionNumber
          assignedClasses {
            classArmName
            className
          }
          avatarUrl
          classArm {
            classArmName
            className
          }
          classLevel {
            classArmName
            className
          }
          classTeacherFor {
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
          subjects {
            applicableClasses {
              classArmName
              className
            }
            code
            description
            id
            isCompulsory
            passMark
            subjectName
            teachers {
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
          timeZone
        }
        content
        created_at
        daysOfTheWeek
        endDate
        endTime
        id
        isPublished
        isReoccuring
        isScheduled
        notificationChannels
        publishedAt
        repeatsAt {
          date
          time
        }
        scheduledPublishAt
        startDate
        startTime
        targetUsers {
          avatarUrl
          email
          firstName
          id
          lastName
        }
        title
        unpublishedAt
        updated_at
      }
      message
      status
    }
  }
`;

export const useAdminAnnouncements = (filters?: {
  classIds?: string[];
  isDraft?: boolean;
  isPublished?: boolean;
  isReoccuring?: boolean;
  isScheduled?: boolean;
}) => {
  const { data, loading, error, refetch } = useQuery<AdminAnnouncementResponse>(GET_ADMIN_ANNOUNCEMENTS, {
    variables: {
      filters,
    },
    pollInterval: 8000,
  });

  return {
    data: data?.admin_getAnnouncements.data,
    message: data?.admin_getAnnouncements.message,
    status: data?.admin_getAnnouncements.status,
    isLoading: loading,
    error,
    refetch,
  };
};