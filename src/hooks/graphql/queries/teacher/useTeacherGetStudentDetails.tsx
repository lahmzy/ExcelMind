import { gql, useQuery } from "@apollo/client";

interface StudentDetailsData {
  academicInfo: StudentAcademicInfo;
  attendanceSummary: TeacherStudentAttendanceSummary;
  basicInfo: TeacherStudentBasicInfo;
  classInfo: StudentClassInfo;
  remarks: string;
}

interface SubjectResponseDto {
  code?: string;
  description?: string;
  id: string;
  isCompulsory: boolean;
  passMark: number;
  subjectName: string;
}

interface StudentClassInfo {
  currentClassId: string;
  currentClassName: string;
  department?: string;
  enrolledSince?: string; // assuming ISO string from GraphQL DateTime
  enrolledSubjects: SubjectResponseDto[];
  subjectCount: number;
}

interface TeacherStudentAttendanceSummary {
  attendancePercentage?: number; // optional based on schema
  totalAbsent: number;
  totalLate: number;
  totalPresent: number;
}

export interface TeacherStudentBasicInfo {
  address?: string;
  admissionNumber?: string;
  age?: number;
  avatarUrl?: string;
  dateOfBirth?: string; // assuming ISO format (DateTime from GraphQL)
  email: string;
  fullName: string;
  gender?: string;
  id: string;
  phoneNumber?: string;
}

interface StudentAcademicInfo {
  classPosition: number;
  overallGrade: string;
  overallScore: number;
  totalPoints: number;
}

interface TeacherGetStudentDetails {
  data: StudentDetailsData;
  message: string;
  status: string;
}

interface TeacherGetStudentDetailsResponse {
  teacher_getStudentDetails: TeacherGetStudentDetails;
}

export const TEACHER_GET_STUDENT_DETAILS = gql`
  query Teacher_getStudentDetails($input: GetStudentDetailsInput!) {
    teacher_getStudentDetails(input: $input) {
      status
      message
      data {
        academicInfo {
          overallGrade
          classPosition
          overallScore
          totalPoints
        }
        attendanceSummary {
          attendancePercentage
          totalAbsent
          totalLate
          totalPresent
        }
        basicInfo {
          admissionNumber
          address
          age
          avatarUrl
          dateOfBirth
          email
          fullName
          gender
          id
          phoneNumber
        }
        classInfo {
          currentClassId
          currentClassName
          department
          enrolledSince
          subjectCount
          enrolledSubjects {
            code
            description
            isCompulsory
            passMark
            subjectName
            id
          }
        }
        remarks
      }
    }
  }
`;

interface Options {
  termId: string;
  studentId: string;
}

const useTeacherGetStudentDetails = ({ termId, studentId }: Options) => {
  const { data, loading, error, refetch } = useQuery<TeacherGetStudentDetailsResponse>(TEACHER_GET_STUDENT_DETAILS, {
    variables: {
      input: {
        termId,
        studentId,
      },
    },
    skip: !studentId || !termId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.teacher_getStudentDetails?.data ?? null,
    message: data?.teacher_getStudentDetails?.message,
    status: data?.teacher_getStudentDetails?.status,
  };
};

export default useTeacherGetStudentDetails;
