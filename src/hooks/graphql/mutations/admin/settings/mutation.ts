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

export const UPDATE_CLASS_STRUCTURE = gql`
  mutation Admin_updateClassStructure($updateClassStructureInput: [UpdateClassStructureInput!]!) {
    admin_updateClassStructure(updateClassStructureInput: $updateClassStructureInput) {
      message
      status
    }
  }
`;
export const UPDATE_ASSESSMENT_STRUCTURE = gql`
  mutation Admin_updateAssessmentSetup($updateAssessmentSetupInput: UpdateAssessmentSetupInput!) {
    admin_updateAssessmentSetup(updateAssessmentSetupInput: $updateAssessmentSetupInput) {
      message
      status
    }
  }
`;

export const ADD_CUSTOM_DOMAIN = gql`
  mutation Admin_addCustomDomain($addCustomDomainInput: AddCustomDomainInput!) {
    admin_addCustomDomain(addCustomDomainInput: $addCustomDomainInput) {
      data {
        cname
        txtRecordName
        txtRecordValue
      }
      message
      status
    }
  }
`;
export const CHECK_DOMAIN_STATUS = gql`
  mutation Admin_checkCustomDomainStatus($checkCustomDomainInput: CheckCustomDomainInput!) {
    admin_checkCustomDomainStatus(checkCustomDomainInput: $checkCustomDomainInput) {
      data {
        host
        id
        hostType
        isActive
        isVerified
      }
      message
      status
    }
  }
`;

export const UPDATE_ORGANIZATION_PROFILE = gql`
  mutation Admin_updateOrganizationProfile($updateOrganizationInput: UpdateOrganizationInput!) {
    admin_updateOrganizationProfile(updateOrganizationInput: $updateOrganizationInput) {
      message
      status
    }
  }
`;

export const UPDATE_SCHOOL_FEES_STRUCTURE = gql`
  mutation Admin_updateSchoolFeeSetup($updateSchoolFeeSetupInput: UpdateSchoolFeeSetupInput!) {
    admin_updateSchoolFeeSetup(updateSchoolFeeSetupInput: $updateSchoolFeeSetupInput) {
      message
      status
    }
  }
`;

export const UPDATE_SCHOOL_ACADEMIC_SESSION = gql`
  mutation Admin_updateAcademicSession($updateAcademicSessionInput: UpdateAcademicSessionInput!) {
    admin_updateAcademicSession(updateAcademicSessionInput: $updateAcademicSessionInput) {
      message
      status
    }
  }
`;
