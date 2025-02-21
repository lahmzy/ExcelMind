import { gql, useQuery } from "@apollo/client";
import React from "react";

interface BankInfo {
  accountName: string;
  accountNumber: string;
  bankLogoUrl: string;
  bankName: string;
  isActive: string;
}

interface GetBankAccounts {
  data: BankInfo[];
  message: string;
  status: string;
}

interface GetBankAccountResponse {
  getBankAccounts: GetBankAccounts;
}
export const GET_ORGANISATION_BANK = gql`
  query GetBankAccounts {
    getBankAccounts {
      data {
        accountName
        accountNumber
        bankLogoUrl
        bankName
        isActive
      }
      message
      status
    }
  }
`;
const useOrganisationBank = () => {
  const { data, loading, error, refetch } = useQuery<GetBankAccountResponse>(GET_ORGANISATION_BANK);
  return {
    bankInfo: data?.getBankAccounts.data,
    message: data?.getBankAccounts.message,
    status: data?.getBankAccounts.status,
    isLoading: loading,
    error,
    refetch,
  };
};

export default useOrganisationBank;
