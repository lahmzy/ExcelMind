import { gql, useQuery } from "@apollo/client";

interface FeesResponseData {
  className: string;
  fees: {
    amount: number;
    applicableClasses: {
      childClasses: {
        classArmName: string;
        id: string;
      }[];
      className: string;
      id: string;
    }[];
    category: string;
    dueDate: string;
    duration: string;
    id: string;
    installment: string;
    name: string;
  }[];
  id: string;
  totalFees: number;
}

interface FeesResponse {
  data: FeesResponseData[];
  message: string;
  status: string;
}

interface GetFeesResponse {
  admin_getSchoolFees: FeesResponse;
}

export const GET_SCHOOL_FEES = gql`
  query Admin_getSchoolFees($filters: SchoolFeeFilter) {
    admin_getSchoolFees(filters: $filters) {
      data {
        className
        fees {
          amount
          applicableClasses {
            childClasses {
              classArmName
              id
            }
            className
            id
          }
          category
          dueDate
          duration
          id
          installment
          name
        }
        id
        totalFees
      }
      message
      status
    }
  }
`;

export const useSchoolFees = (filters?: { classLevelIds?: string[] | null; educationLevel?: string }) => {
  const { data, loading, error, refetch } = useQuery<GetFeesResponse>(GET_SCHOOL_FEES, {
    variables: {
      filters,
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
