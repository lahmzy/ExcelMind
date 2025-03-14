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
    className: string;
  }[];
  avatarUrl: string;
  classLevel: {
    className: string;
  };
  classTeacherFor: {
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
  author: Author;
  content: string;
  created_at: string;
  id: string;
  title: string;
  updated_at: string;
  attachmentUrls: string[];
  endDate: string;
  endTime: string;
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
  unpublishedAt: string;
  daysOfTheWeek: string[];
  targetUsers: TargetUser[];
}

interface ResponseData {
  data: IAnnouncementItem[];
  message: string;
  status: string;
}

interface AnnouncementResponse {
  getAnnouncements: ResponseData;
}

export const GET_ANNOUNCEMENT = gql`
  query GetAnnouncements {
    getAnnouncements {
      data {
        applicableClasses {
          classArms {
            id
            classArmName
          }
          className
          id
        }
        author {
          admissionNumber
          assignedClasses {
            className
          }
          avatarUrl
          classLevel {
            className
          }
          classTeacherFor {
            className
          }
          country
          firstName
          fullName
          lastName
          phoneNumber
          state
          subjects {
            applicableClasses {
              className
            }
            isCompulsory
            passMark
            subjectName
          }
          timeZone
        }
        content
        created_at
        id
        title
        updated_at
        endDate
        endTime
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
        unpublishedAt
        attachmentUrls
        daysOfTheWeek
        targetUsers {
          avatarUrl
          email
          firstName
          id
          lastName
        }
      }
      message
      status
    }
  }
`;

export const useAnnouncements = () => {
  const { data, loading, error, refetch } = useQuery<AnnouncementResponse>(GET_ANNOUNCEMENT);
  return {
    data: data?.getAnnouncements.data,
    message: data?.getAnnouncements.message,
    status: data?.getAnnouncements.status,
    isLoading: loading,
    error,
    refetch,
  };
};
