import { gql, useQuery } from "@apollo/client";

export interface IQueryData {
  assignedClasses: string[];
  assignedSubjects: string[];
  department: string;
  email: string;
  employmentStartDate: string;
  employmentType: string;
  fullName: string;
  gender: string;
  id: string;
  jobRole: string;
  role: "ADMIN" | "OWNER" | "PARENT" | "STAFF" | "STUDENT" | "TEACHER";
}

interface IQueryResult {
  data: IQueryData[];
  message: string;
  status: string;
}

interface Response {
  admin_getStaffRecords: IQueryResult;
}

// gender
const ADMIN_GET_STAFF_RECORDS = gql`
  query Admin_getStaffRecords($input: GetStaffRecordsInput!, $organizationId: String!) {
    admin_getStaffRecords(input: $input, organizationId: $organizationId) {
      data {
        assignedClasses
        assignedSubjects
        department
        email
        employmentStartDate
        employmentType
        fullName
        id
        jobRole
        role
      }
      message
      status
      total
    }
  }
`;

export const useStaffRecords = (filters: {
  organizationId: string;
  input: {
    department?: null;
    gender?: null;
    jobRole?: null;
    limit?: null;
    page?: null;
    role?: null;
    searchTerm?: null;
  };
}) => {
  const { data, loading, error, refetch } = useQuery<Response>(ADMIN_GET_STAFF_RECORDS, {
    variables: {
      ...filters,
    },
  });

  return {
    data: data?.admin_getStaffRecords?.data || [],
    message: data?.admin_getStaffRecords?.message || "",
    status: data?.admin_getStaffRecords?.status || "",
    isLoading: loading,
    refetch,
    error,
  };
};
