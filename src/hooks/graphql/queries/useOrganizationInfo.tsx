import { gql, useQuery } from "@apollo/client";
import React from "react";

interface OrganizationInfoResponse {
  data: {
    id: string;
    logo: string;
    schoolName: string;
  };
  message: string;
  status: string;
}

interface QueryResponse {
  getOrganizationPublicProfile: OrganizationInfoResponse;
}
export const GET_ORGANIZATION_INFO = gql`
  query GetOrganizationPublicProfile {
    getOrganizationPublicProfile {
      data {
        id
        logo
        schoolName
      }
      message
      status
    }
  }
`;

export function useOrganizationInfo() {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_ORGANIZATION_INFO);
  console.log({ data });

  return {
    orgInfo: data?.getOrganizationPublicProfile.data,
    message: data?.getOrganizationPublicProfile.message,
    status: data?.getOrganizationPublicProfile.status,
    isLoading: loading,
    error,
    refetch,
  };
}
