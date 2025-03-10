import { gql, useQuery } from "@apollo/client";
interface ApplicableClass {
  classArms: {
    id: string;
    name: string;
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

interface Data {
  applicableClasses: ApplicableClass;
  author: Author;
  content: string;
  created_at: string;
  id: string;
  title: string;
  updated_at: string;
}

interface ResponseData {
  data: Data[];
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
            name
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
