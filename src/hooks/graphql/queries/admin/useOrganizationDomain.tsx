import { gql, useQuery } from "@apollo/client";

interface AdminGetOrgDomain {
    data: {
        host:string,
        hostType:string,
        isActive:boolean
        id:string
    }[]
    message:string
    status:string
}

interface AdminGetOrgDomainResponse {
  admin_getOrgDomain : AdminGetOrgDomain
}

const ADMIN_GET_ORGANIZATION_DOMAIN = gql`
  query Admin_getOrgDomain {
    admin_getOrgDomain {
      data {
        host
        hostType
        isActive
        id
      }
      message
      status
    }
  }
`;

const useOrganisationDomain = () => {
  const { data, loading, error, refetch } = useQuery<AdminGetOrgDomainResponse>(ADMIN_GET_ORGANIZATION_DOMAIN);
  return {
    orgDomainInfo: data?.admin_getOrgDomain?.data,
    message: data?.admin_getOrgDomain?.message,
    status: data?.admin_getOrgDomain?.status,
    isLoading: loading,
    error,
    refetch,
  };
};

export default useOrganisationDomain;
