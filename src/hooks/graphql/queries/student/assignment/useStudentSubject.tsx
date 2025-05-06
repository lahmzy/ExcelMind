import { gql,useQuery } from "@apollo/client";
import { ClassNameEnum } from "../../admin/academics/attendance/useAdminGetTeacherClassAttendanceSummary";

interface ClassLevel {
  classArmName: string;
  className: ClassNameEnum;
}

interface User {
  admissionNumber: string;
  assignedClasses: ClassLevel[];
  avatarUrl: string;
  classArm: ClassLevel;
  classLevel: ClassLevel;
  classTeacherFor: ClassLevel[];
  country: string;
  firstName: string;
  fullName: string;
  isHRComplete?: boolean; // Optional, since it's not marked as non-null
  lastName: string;
  phoneNumber: string;
  state: string;
  subjects: OrganizationSubject[];
  timeZone: string;
}

export interface OrganizationSubject {
  applicableClasses: ClassLevel[];
  code: string;
  description: string;
  id: string;
  isCompulsory: boolean;
  passMark?: number; // optional since it's not marked as non-null
  subjectName: string;
  teachers: User[];
}

interface StudentGetSubject {
  data: OrganizationSubject[];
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
        code
        applicableClasses {
          classArmName
          className
        }
        description
        id
        isCompulsory
        passMark
        subjectName
      }
    }
  }
`;

interface Options {
  classLevelId?: string
}

const useStudentSubject = ({classLevelId}:Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetSubjectResponse>(STUDENT_GET_SUBJECTS, {
        variables: {
          filters: {
            classLevelId:classLevelId,
          },
        },
        skip:!classLevelId,
      });

      return {
        loading,
        refetch,
        error,
        data: data?.student_getSubjects?.data ?? [] ,
        message: data?.student_getSubjects.message,
        status: data?.student_getSubjects.status,
      };
};

export default useStudentSubject;
