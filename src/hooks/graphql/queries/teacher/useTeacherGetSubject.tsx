import { gql, useQuery } from "@apollo/client";

interface SubjectTeacher {
  email: string;
  fullName: string;
  id: string;
}

interface ClassArm {
  classArmName: string;
  className: string;
  id: string;
}

interface Subject {
  code: string | null;
  description: string | null;
  id: string;
  isCompulsory: boolean;
  passMark: number;
  subjectName: string;
  applicableClasses: ClassArm[];
  teachers: SubjectTeacher[];
}

interface GetSubjectResponse {
  message: string;
  status: string;
  data: Subject;
}

interface QueryResponse {
  teacher_getSubject: GetSubjectResponse;
}

const GET_TEACHER_SUBJECT = gql`
  query Teacher_getSubject($subjectId: ID!) {
    teacher_getSubject(subjectId: $subjectId) {
      message
      status
      data {
        code
        description
        id
        isCompulsory
        passMark
        subjectName
        applicableClasses {
          classArmName
          className
          id
        }
        teachers {
          email
          fullName
          id
        }
      }
    }
  }
`;

export function useTeacherGetSubject(subjectId: string) {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_TEACHER_SUBJECT, {
    variables: {
      subjectId,
    },
    fetchPolicy: "cache-and-network",
    nextFetchPolicy: "cache-first",
    skip: !subjectId,
    notifyOnNetworkStatusChange: true,
  });

  return {
    subject: data?.teacher_getSubject?.data,
    isLoading: loading,
    error,
    refetch,
  };
}
