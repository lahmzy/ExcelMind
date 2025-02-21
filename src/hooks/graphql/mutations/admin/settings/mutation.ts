import { gql } from "@apollo/client";

export const RETRIEVE_BANK_ACCOUNT_NAME = gql`
  mutation RetrieveBankAccountName($accountNumber: String!, $bankCode: String!) {
    retrieveBankAccountName(accountNumber: $accountNumber, bankCode: $bankCode) {
      data {
        accountName
        accountNumber
      }
      message
      status
    }
  }
`;

export const CREATE_BANK_ACCOUNT = gql`
  mutation CreateBankAccount($createBankAccountInput: CreateBankAccountInput!) {
    createBankAccount(createBankAccountInput: $createBankAccountInput) {
      message
      status
    }
  }
`;