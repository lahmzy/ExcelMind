import { gql, useQuery } from "@apollo/client";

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

export interface IAnnouncementItem {
  author: Author;
  content: string;
  created_at: string;
  id: string;
  isRead: boolean;
  title: string;
  updated_at: string;
  attachmentUrls: string[];
}

interface ResponseData {
  data: IAnnouncementItem[];
  message: string;
  status: string;
}

interface AnnouncementResponse {
  student_getAnnouncements: ResponseData;
}

export const GET_STUDENT_ANNOUNCEMENT = gql`
  query Student_getAnnouncements {
    student_getAnnouncements {
      data {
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
        attachmentUrls
        content
        created_at
        id
        isRead
        title
        updated_at
      }
      message
      status
    }
  }
`;

export const useAnnouncements = () => {
  const { data, loading, error, refetch } = useQuery<AnnouncementResponse>(GET_STUDENT_ANNOUNCEMENT, {
    pollInterval: 8000,
  });
  return {
    data: data?.student_getAnnouncements.data,
    message: data?.student_getAnnouncements.message,
    status: data?.student_getAnnouncements.status,
    isLoading: loading,
    error,
    refetch,
  };
};
