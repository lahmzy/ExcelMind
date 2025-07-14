import { gql,useQuery } from "@apollo/client";

export enum AssessmentType {
  ASSIGNMENT = "ASSIGNMENT",
  CA = "CA",
  CLASSNOTE = "CLASSNOTE",
  EXAM = "EXAM",
  OTHER = "OTHER",
  QUIZ = "QUIZ",
  TEST = "TEST",
}

interface AssessmentDetailType {
  completedAt?: string; 
  dueDate?: string;    
  duration?: string;
  grade?: string;
  hasSolution: boolean;
  id: string;
  maxScore: number;
  motivationalMessage?: string;
  name: string;
  percentage?: number;
  score?: number;
  status?: string;
  subjectName: string;
  totalQuestions: number;
  type: AssessmentType;
}



interface StudentGetAssessmentDetail{
    data:AssessmentDetailType
    message:string
    status:string
}

interface StudentGetAssessmentDetailResponse {
 student_getAssessmentDetail:StudentGetAssessmentDetail
}

export const STUDENT_GET_ASSESSMENT_DETAIL = gql`
 query Student_getAssessmentDetail($assessmentId: String!) {
  student_getAssessmentDetail(assessmentId: $assessmentId) {
    status
    message
    data {
      completedAt
      dueDate
      duration
      grade
      hasSolution
      id
      maxScore
      motivationalMessage
      name
      percentage
      score
      status
      subjectName
      totalQuestions
      type
    }
  }
}
`

interface Options {
    assessmentId:string
}

const useStudentGetAssessmentDetail = ({assessmentId}:Options) => {
  
     const { data, loading, error, refetch } = useQuery<StudentGetAssessmentDetailResponse>(STUDENT_GET_ASSESSMENT_DETAIL, {
        variables: {
          assessmentId,
        },
        skip: !assessmentId,
      });
    
      return {
        loading,
        refetch,
        error,
        data: data?.student_getAssessmentDetail?.data ?? null,
        message: data?.student_getAssessmentDetail?.message,
        status: data?.student_getAssessmentDetail?.status,
      };

}

export default useStudentGetAssessmentDetail
