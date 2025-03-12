import { gql, useQuery } from "@apollo/client";

interface Data {
  setupCompletion: number;
  setupProgress: {
    completed: boolean;
    step: string;
  }[];
}

interface Response {
  data: Data;
  message: string;
  status: string;
}

interface OrganizationSetupResponse {
  admin_getOrganizationSetup: Response;
}

export const GET_ORGANIZATION_SETUP = gql`
  query Admin_getOrganizationSetup {
    admin_getOrganizationSetup {
      data {
        setupCompletion
        setupProgress {
          completed
          step
        }
      }
      message
      status
    }
  }
`;

export const useOrganizationSetup = () => {
  const { data, error, loading, refetch } = useQuery<OrganizationSetupResponse>(GET_ORGANIZATION_SETUP);

  return {
    data: data?.admin_getOrganizationSetup.data,
    message: data?.admin_getOrganizationSetup.message,
    status: data?.admin_getOrganizationSetup.status,
    isLoading: loading,
    error,
    refetch,
  };
};
