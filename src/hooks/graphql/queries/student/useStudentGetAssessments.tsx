import { gql, useQuery } from "@apollo/client";

export interface SubjectDto {
  id: string;
  code: string | null;
  description: string | null;
  subjectName: string;
}


export interface ClassLevelDto {
  id: string;
  classArmName: string | null;
  className: string | null;
}

export interface StudentAssignmentSimpleType {
  applicableClasses: ClassLevelDto[];
  dueDate: string;
  id: string;
  mode: string;
  name: string;
  points: number;
  subject: SubjectDto;

}

interface StudentGetAssessment {
  data: StudentAssignmentSimpleType[];
  message: string;
  status: string;
}

interface StudentGetAssessmentResponse {
  student_getAssessments: StudentGetAssessment;
}

const STUDENT_GET_ASSESSMENT = gql`
  query Student_getAssessments($subjectId: String!, $assessmentType: AssessmentType) {
    student_getAssessments(subjectId: $subjectId, assessmentType: $assessmentType) {
      message
      status
      data {
        points
        name
        mode
        id
        dueDate
        applicableClasses {
          classArmName
          className
          id
        }
        subject {
          code
          description
          id
          subjectName
        }
      }
    }
  }
`;

interface Options {
  subjectId?: string;
  assessmentType: "ASSIGNMENT" | "CA" | "EXAM" | "OTHERS" | "QUIZ" | "TEST";
}

const useStudentGetAssessments = ({ subjectId, assessmentType }: Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssessmentResponse>(STUDENT_GET_ASSESSMENT, {
    variables: {
      subjectId,
      assessmentType,
    },
    skip: !subjectId || !assessmentType,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.student_getAssessments?.data ?? [],
    message: data?.student_getAssessments?.message,
    status: data?.student_getAssessments.status,
  };
};

export default useStudentGetAssessments;
