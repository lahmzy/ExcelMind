import React from 'react'
import { gql, useQuery } from "@apollo/client";

interface GetOrganizationSetup{
    data: {
        setupCompletion:number,
        setupProgress: {
          completed: boolean
          step: string
        }
    }
    message:string
    status:string
}


interface GetOrganizationSetupResponse {
    admin_getOrganizationSetup: GetOrganizationSetup
}

const ADMIN_GET_ORGANIZATION_SETUP = gql`
  query Admin_getOrganizationSetup {
  admin_getOrganizationSetup {
    data {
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

const useGetOrganizationSetup = () => {
 const { data, loading, error, refetch } = useQuery<GetOrganizationSetupResponse>(ADMIN_GET_ORGANIZATION_SETUP);
   return {
     orgDomainSetup: data?.admin_getOrganizationSetup?.data,
     message: data?.admin_getOrganizationSetup?.message,
     status: data?.admin_getOrganizationSetup?.status,
     isLoading: loading,
     error,
     refetch,
   };
}

export default useGetOrganizationSetup
