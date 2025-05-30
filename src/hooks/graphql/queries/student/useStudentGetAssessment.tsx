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

export interface OptionDto {
  id: string;
  text: string;
}

export interface AssessmentQuestionDto {
  id: string;
  name: string;
  questionType: string;

  correctAnswer: OptionDto | null;
  options: OptionDto[];

  hintText: string | null;
  mediaType: string | null;
  mediaUrl: string | null;

  orderIndex: number | null;
  points: number | null;
}

export interface StudentAssessmentSimpleType {
  applicableClasses: ClassLevelDto[];
  dueDate: string;
  id: string;
  mode: string;
  name: string;
  points: number;
  subject: SubjectDto;
  questions: AssessmentQuestionDto[];
}

interface StudentGetAssessment {
  data: StudentAssessmentSimpleType;
  message: string;
  status: string;
}

interface StudentGetAssessmentResponse {
  student_getAssessment: StudentGetAssessment;
}

const STUDENT_GET_ASSESSMENT = gql`
  query Student_getAssessment($assessmentId: String!) {
    student_getAssessment(assessmentId: $assessmentId) {
      message
      status
      data {
        applicableClasses {
          classArmName
          className
          id
        }
        id
        dueDate
        mode
        name
        points
        subject {
          code
          description
          id
          subjectName
        }
        questions {
          options {
            id
            text
          }
          id
          mediaType
          mediaUrl
          name
          orderIndex
          points
          questionType
          hintText
          correctAnswer {
            id
            text
          }
        }
      }
    }
  }
`;

interface Options {
  assessmentId: string;
}

const useStudentGetAssessment = ({ assessmentId }: Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssessmentResponse>(STUDENT_GET_ASSESSMENT, {
    variables: {
      assessmentId,
    },
    skip: !assessmentId,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.student_getAssessment?.data,
    message: data?.student_getAssessment?.message,
    status: data?.student_getAssessment.status,
  };
};

export default useStudentGetAssessment;
