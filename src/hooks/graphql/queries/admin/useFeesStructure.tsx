import { gql, useQuery } from "@apollo/client";

interface FeesSetup {
  schoolFees: {
    academicSession: {
      endDate: string;
      id: string;
      numberOfTerms: number;
      sessionYear: string;
      startDate: string;
    };
    allowInstallmentPayment: boolean;
    amount: number;
    applicableClasses: {
      classArms: {
        id: string;
        classArmName: string;
      }[];
      className: string;
      id: string;
    }[];
    category: string;
    description: string | null;
    disableFeesAfterPaymentPeriod: boolean;
    dueDate: string;
    duration: string;
    educationLevel: string;
    id: string;
    name: string;
  }[];
}

interface ResponseData {
  data: FeesSetup;
  message: string;
  status: string;
}
interface FeesResponse {
  admin_getSchoolFeesSetup: ResponseData;
}

export const GET_SCHOOL_FEES_STRUCTURE = gql`
  query Admin_getSchoolFeesSetup {
    admin_getSchoolFeesSetup {
      data {
        schoolFees {
          academicSession {
            endDate
            id
            numberOfTerms
            sessionYear
            startDate
          }
          allowInstallmentPayment
          amount
          applicableClasses {
            classArms {
              id
              classArmName
            }
            className
            id
          }
          category
          description
          disableFeesAfterPaymentPeriod
          dueDate
          duration
          educationLevel
          id
          name
        }
      }
      message
      status
    }
  }
`;

export const useFeesStructure = () => {
  const { data, loading, error, refetch } = useQuery<FeesResponse>(GET_SCHOOL_FEES_STRUCTURE);

  return {
    data: data?.admin_getSchoolFeesSetup?.data?.schoolFees,
    message: data?.admin_getSchoolFeesSetup?.message,
    status: data?.admin_getSchoolFeesSetup?.status,
    loading,
    error,
    refetch,
  };
};
