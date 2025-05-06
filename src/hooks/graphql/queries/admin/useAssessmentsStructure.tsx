import { gql, useQuery } from "@apollo/client";

interface AssessmentStructure {
  applicableClasses: {
    classArms: {
      id: string;
      classArmName: string;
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
      classArmName: string;
    }[];
    className: string;
    id: string;
  }[];
  id: string;
  passMark: number;
  subjectName: string;
  isCompulsory: boolean;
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

export interface AssessmentSetupResponse {
  admin_getAssessmentSetup: ResponseData;
}
export const GET_ASSESSMENTS_SETUP = gql`
  query Admin_getAssessmentSetup {
    admin_getAssessmentSetup {
      data {
        assessmentStructures {
          applicableClasses {
            classArms {
              id
              classArmName
            }
            className
            id
          }
          assessmentType
          id
          totalScore
        }
        compulsorySubjects {
          applicableClasses {
            classArms {
              id
              classArmName
            }
            className
            id
          }
          id
          passMark
          subjectName
          isCompulsory
        }
        gradingScales {
          grade
          id
          rangeEnd
          rangeStart
          remarks
        }
      }
      message
      status
    }
  }
`;
export const useAssessmentsStructure = () => {
  const { data, loading, error, refetch } = useQuery<AssessmentSetupResponse>(GET_ASSESSMENTS_SETUP, {
    fetchPolicy: "network-only",
  });
  return {
    data: data?.admin_getAssessmentSetup.data,
    message: data?.admin_getAssessmentSetup.message,
    status: data?.admin_getAssessmentSetup.status,
    isLoading: loading,
    error,
    refetch,
  };
};
