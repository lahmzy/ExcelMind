import { gql, useQuery } from "@apollo/client";

interface AssessmentStructure {
  applicableClasses: {
    classArms: {
      id: string;
      name: string;
    }[];
    className: string;
    id: string;
  }[];
  assessmentType: string;
  id: string;
  totalScore: number;
}

interface CompulsorySubject {
  applicableClasses: {
    classArms: {
      id: string;
      name: string;
    }[];
    className: string;
    id: string;
  }[];
  id: string;
  passMark: number;
  subjectName: string;
}
interface GradingScales {
  grade: string;
  id: string;
  rangeEnd: number;
  rangeStart: number;
  remarks: string;
}
interface ResponseData {
  data: {
    assessmentStructures: AssessmentStructure[];
    compulsorySubjects: CompulsorySubject[];
    gradingScales: GradingScales[];
  };
  message: string;
  status: string;
}

interface AssessmentSetupResponse {
  admin_getAssessmentSetup: ResponseData;
}
export const GET_ASSESSMENTS_SETUP = gql`
  query Admin_getAssessmentSetup {
    admin_getAssessmentSetup {
      data {
        compulsorySubjects {
          id
          passMark
          subjectName
        }
      }
      message
      status
    }
  }
`;
export const useSchoolSubjects = () => {
  const { data, loading, error, refetch } = useQuery<AssessmentSetupResponse>(GET_ASSESSMENTS_SETUP, {
    fetchPolicy: "network-only",
  });

  console.log(data?.admin_getAssessmentSetup.data?.compulsorySubjects);
  return {
    data: data?.admin_getAssessmentSetup.data?.compulsorySubjects || [],
    message: data?.admin_getAssessmentSetup.message,
    status: data?.admin_getAssessmentSetup.status,
    isLoading: loading,
    error,
    refetch,
  };
};
