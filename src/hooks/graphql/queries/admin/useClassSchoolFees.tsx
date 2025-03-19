import { gql, useQuery } from "@apollo/client";

interface Term {
  endDate: string;
  id: string;
  name: string;
  startDate: string;
  termPlacementPosition: number;
}

interface ApplicableClass {
  className: string;
  id: string;
  classArms: { id: string; classArmName: string }[];
}

interface FeesResponseData {
  schoolFees: {
    allowInstallmentPayment: boolean;
    basePaymentAmount: number;
    disableFeesAfterPaymentPeriod: boolean;
    educationLevel: string;
    feeEntries: {
      amount: number;
      applicableClasses: ApplicableClass[];
      category: string;
      description: string;
      dueDate: string;
      duration: string;
      id: string;
      name: string;
    }[];
    id: string;
    paymentFrequency?: ["BI_WEEKLY" | "MONTHLY" | "WEEKLY"];
    term: Term;
  }[];
}

interface FeesResponse {
  data: FeesResponseData;
  message: string;
  status: string;
}

interface GetFeesResponse {
  admin_getSchoolFeeSetup: FeesResponse;
}

export const GET_SCHOOL_FEES_STRUCTURE = gql`
  query Admin_getSchoolFeeSetup {
    admin_getSchoolFeeSetup {
      data {
        schoolFees {
          allowInstallmentPayment
          basePaymentAmount
          disableFeesAfterPaymentPeriod
          educationLevel
          feeEntries {
            amount
            applicableClasses {
              classArms {
                classArmName
                id
              }
              className
              id
            }
            category
            description
            dueDate
            duration
            id
            name
          }
          id
          paymentFrequency
          term {
            endDate
            id
            name
            startDate
            termPlacementPosition
          }
        }
      }
      message
      status
    }
  }
`;

export const useSchoolFeeStructure = (filters?: { classLevelIds?: string[]; educationLevel?: string }) => {
  const { data, loading, error, refetch } = useQuery<GetFeesResponse>(GET_SCHOOL_FEES_STRUCTURE, {
    variables: {
      filters: filters,
    },
  });
  console.log({ data });

  return {
    data: data?.admin_getSchoolFeeSetup?.data.schoolFees || [],
    message: data?.admin_getSchoolFeeSetup?.message,
    status: data?.admin_getSchoolFeeSetup?.status,
    loading,
    error,
    refetch,
  };
};
