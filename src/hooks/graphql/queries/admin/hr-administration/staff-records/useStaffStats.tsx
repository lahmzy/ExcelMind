import { gql, useQuery } from "@apollo/client";

interface IBreakdown {
  academicStaffPercentage: number;
  nonAcademicStaffPercentage: number;
  totalAcademicStaff: number;
  totalActiveStaff: number;
  totalArchivedStaff: number;
  totalNonAcademicStaff: number;
  totalStaff: number;
}

interface IDepartments {
  academicStaff: number;
  departmentName: string;
  nonAcademicStaff: number;
  percentageOfTotal: number;
  totalStaff: number;
}

interface ResponseData {
  breakdown: IBreakdown;
  departments: IDepartments[];
  message: string;
  status: string;
}

interface Response {
  admin_getStaffBreakdown: ResponseData;
}

export const GET_STAFF_STATS = gql`
  query Admin_getStaffBreakdown {
    admin_getStaffBreakdown {
      breakdown {
        academicStaffPercentage
        nonAcademicStaffPercentage
        totalAcademicStaff
        totalActiveStaff
        totalArchivedStaff
        totalNonAcademicStaff
        totalStaff
      }
      departments {
        academicStaff
        departmentName
        nonAcademicStaff
        percentageOfTotal
        totalStaff
      }
      message
      status
    }
  }
`;

export const useStaffStats = () => {
  const { data, loading, error, refetch } = useQuery<Response>(GET_STAFF_STATS);
  return {
    data: {
      breakdown: data?.admin_getStaffBreakdown?.breakdown,
      departments: data?.admin_getStaffBreakdown?.departments || [],
    },
    message: data?.admin_getStaffBreakdown?.message,
    status: data?.admin_getStaffBreakdown?.status,
    refetch,
    isLoading: loading,
  };
};
