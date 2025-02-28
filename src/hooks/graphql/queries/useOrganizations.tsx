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
  public_getOrganizationPublicList: OrganizationInfoResponse;
}
export const GET_ORGANIZATION_INFO = gql`
  query GetOrganizationPublicProfile {
    public_getOrganizationPublicList {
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

export function useOrganizations() {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_ORGANIZATION_INFO);

  return {
    orgInfo: data?.public_getOrganizationPublicList.data,
    message: data?.public_getOrganizationPublicList.message,
    status: data?.public_getOrganizationPublicList.status,
    isLoading: loading,
    error,
    refetch,
  };
}
