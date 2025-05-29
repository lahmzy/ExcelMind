import { gql, useQuery } from "@apollo/client";
import { ClassNameEnum } from "../../admin/academics/attendance/useAdminGetTeacherClassAttendanceSummary";

interface ApplicableClassDto {
  classArmName: string;
  className: ClassNameEnum;
  id:string
}


export interface TeacherDto {
  email: string;
  fullName: string;
  id: string;
}

export interface SubjectField {
  applicableClasses: ApplicableClassDto[];
  code: string;
  description: string;
  id: string;
  isCompulsory: boolean;
  message: string;
  passMark: number;
  status: string;
  subjectName: string;
  teachers: TeacherDto[];
}

interface StudentGetSubject {
  data: SubjectField[];
  message: string;
  status: string;
}

interface StudentGetSubjectResponse {
  student_getSubjects: StudentGetSubject;
}

const STUDENT_GET_SUBJECTS = gql`
  query Student_getSubjects($classLevelId: String!) {
    student_getSubjects(classLevelId: $classLevelId) {
      message
      status
      data {
        applicableClasses {
          classArmName
          className
          id
        }
        code
        description
        id
        isCompulsory
        passMark
        subjectName
        teachers {
          email
          fullName
          id
        }
      }
    }
  }
`;

interface Options {
  classLevelId?: string;
}

const useStudentSubject = ({ classLevelId }: Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetSubjectResponse>(STUDENT_GET_SUBJECTS, {
    variables: {
      classLevelId,
    },
    skip: !classLevelId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.student_getSubjects?.data ?? ["abc"],
    message: data?.student_getSubjects.message,
    status: data?.student_getSubjects.status,
  };
};

export default useStudentSubject;
