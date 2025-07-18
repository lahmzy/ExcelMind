import { gql,useQuery } from "@apollo/client"

interface AssessmentSettingsType {
  id: string
 mode: "CLOSED" | "OPEN"
 showAnswersImmediatelyAfterGrading: boolean;
  showAnswersImmediatelyAfterSelection: boolean;
  stopAcceptingSubmissions: boolean;
}

interface TeacherGetAssessmentSettings {
 data:AssessmentSettingsType
 message:string
 status:string
}

interface TeacherGetAssessmentSettingsResponse {
 student_getAssessmentSettings:TeacherGetAssessmentSettings
}

const TEACHER_GET_ASSESSMENT_SETTINGS = gql`
 query Student_getAssessmentSettings($assessmentId: String!) {
  student_getAssessmentSettings(assessmentId: $assessmentId) {
    status
    message
    data {
      stopAcceptingSubmissions
      showAnswersImmediatelyAfterSelection
      showAnswersImmediatelyAfterGrading
      id
      mode
    }
  }
}
`

interface Options {
  assessmentId:string
}

const useStudentGetAssessmentSettings = ({assessmentId}:Options) => {
   const { data, loading, error, refetch } = useQuery<TeacherGetAssessmentSettingsResponse>(TEACHER_GET_ASSESSMENT_SETTINGS, {
          variables: {
            assessmentId,
          },
          skip: !assessmentId,
        });
      
        return {
          loading,
          refetch,
          error,
          data: data?.student_getAssessmentSettings?.data ?? null,
          message: data?.student_getAssessmentSettings?.message,
          status: data?.student_getAssessmentSettings?.status,
        };
  
}

export default useStudentGetAssessmentSettings
