
import { gql,useQuery } from "@apollo/client";


enum LessonPlanSubmissionFrequency {
  WEEKLY = "WEEKLY",
  BI_WEEKLY = "BI_WEEKLY",
  MONTHLY = "MONTHLY"
}


interface LessonPlanStructure {
  autoRemindTeachers: boolean;
  id: string;
  specialInstructions?: string;
  submissionDayOfTheWeek: string;
  submissionFrequency: LessonPlanSubmissionFrequency;
  templateUrls: string[];
  timeOfTheDay: string;
}

interface AdminGetLessonPlanStructure{
 message:string
 status:string
 data: LessonPlanStructure
}

interface AdminGetLessonPlanStructureResponse{
 admin_getLessonPlanStructure: AdminGetLessonPlanStructure
}


const ADMIN_GET_LESSON_PLAN_STRUCTURE = gql`
 query Admin_getLessonPlanStructure {
  admin_getLessonPlanStructure {
    status
    message
    data {
      autoRemindTeachers
      id
      specialInstructions
      submissionDayOfTheWeek
      templateUrls
      timeOfTheDay
      submissionFrequency
    }
  }
}
`

 


const useAdminGetLessonPlanStructure = () => {
 const { data, loading, error, refetch } = useQuery<AdminGetLessonPlanStructureResponse>(ADMIN_GET_LESSON_PLAN_STRUCTURE, {
      variables: {},
    });
  
    return {
      loading,
      refetch,
      error,
      data: data?.admin_getLessonPlanStructure?.data ?? null,
      message: data?.admin_getLessonPlanStructure?.message,
      status: data?.admin_getLessonPlanStructure?.status,
    };
}

export default useAdminGetLessonPlanStructure
