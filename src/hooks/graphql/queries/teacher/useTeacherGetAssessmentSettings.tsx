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
 teacher_getAssessmentSettings:TeacherGetAssessmentSettings
}

const TEACHER_GET_ASSESSMENT_SETTINGS = gql`
 query Teacher_getAssessmentSettings($assessmentId: String!) {
  teacher_getAssessmentSettings(assessmentId: $assessmentId) {
    status
    message
    data {
      id
      mode
      showAnswersImmediatelyAfterGrading
      showAnswersImmediatelyAfterSelection
      stopAcceptingSubmissions
    }
  }
}
`

interface Options {
  assessmentId:string
}

const useTeacherGetAssessmentSettings = ({assessmentId}:Options) => {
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
          data: data?.teacher_getAssessmentSettings?.data ?? null,
          message: data?.teacher_getAssessmentSettings?.message,
          status: data?.teacher_getAssessmentSettings?.status,
        };
  
}

export default useTeacherGetAssessmentSettings
