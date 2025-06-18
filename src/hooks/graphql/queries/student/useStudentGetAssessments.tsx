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

export interface BaseAssessmentQuestion {
  id: string;
  name: string;
  questionType: string;

  correctAnswer: OptionDto | null;
  options: OptionDto[];

  mediaType: string | null;
  mediaUrl: string | null;

  orderIndex: number | null;
  points: number | null;
}

export interface StudentAssignmentSimpleType {
  applicableClasses: ClassLevelDto[];
  dueDate: string;
  id: string;
  mode: string;
  name: string;
  points: number;
  subject: SubjectDto;
  questions: BaseAssessmentQuestion[]
  progress:number
  isCompleted:boolean
  submissionStatus:string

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
 query Student_getAssessments($subjectId: String!, $assessmentType: AssessmentType, $statusFilter: AssessmentStatusFilter) {
  student_getAssessments(subjectId: $subjectId, assessmentType: $assessmentType, statusFilter: $statusFilter) {
    status
    message
    data {
      questions {
        id
        mediaUrl
        mediaType
        name
        options {
          id
          text
        }
        orderIndex
        questionType
      }
      dueDate
      id
      isCompleted
      mode
      name
      points
      progress
      subject {
        subjectName
        id
        description
        code
      }
      submissionStatus
      submittedAt
      applicableClasses {
        classArmName
        className
        id
      }
    }
  }
}
`;

interface Options {
  subjectId?: string;
  assessmentType: "ASSIGNMENT" | "CA" | "EXAM" | "OTHERS" | "QUIZ" | "TEST";
  statusFilter?: string
}

const useStudentGetAssessments = ({ subjectId, assessmentType,statusFilter }: Options) => {
  const { data, loading, error, refetch } = useQuery<StudentGetAssessmentResponse>(STUDENT_GET_ASSESSMENT, {
    variables: {
      subjectId,
      assessmentType,
      statusFilter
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
