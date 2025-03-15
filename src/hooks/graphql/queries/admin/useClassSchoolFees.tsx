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
  paymentFrequency?: "BI_WEEKLY" | "MONTHLY" | "WEEKLY";
  term: Term;
}

interface FeesResponse {
  data: FeesResponseData[];
  message: string;
  status: string;
}

interface GetFeesResponse {
  admin_getSchoolFees: FeesResponse;
}

export const GET_CLASS_SCHOOL_FEES = gql`
  query Admin_getSchoolFees($filters: SchoolFeeFilter) {
    admin_getSchoolFees(filters: $filters) {
      data {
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
      message
      status
    }
  }
`;

export const useClassSchoolFees = (filters?: { classLevelIds?: string[]; educationLevel?: string }) => {
  const { data, loading, error, refetch } = useQuery<GetFeesResponse>(GET_CLASS_SCHOOL_FEES, {
    variables: {
      filters: filters,
    },
  });

  return {
    data: data?.admin_getSchoolFees?.data || [],
    message: data?.admin_getSchoolFees?.message,
    status: data?.admin_getSchoolFees?.status,
    loading,
    error,
    refetch,
  };
};
