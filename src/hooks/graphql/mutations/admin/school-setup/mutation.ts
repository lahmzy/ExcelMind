import { gql } from "@apollo/client";

export const CREATE_STUDENTS = gql`
  mutation CreateStudents($createStudentsInput: CreateStudentsInput!) {
    createStudents(createStudentsInput: $createStudentsInput) {
      message
      status
    }
  }
`;

export const CREATE_ACADEMIC_SESSION = gql`
  mutation CreateAcademicSession($createAcademicSessionInput: CreateAcademicSessionInput!) {
    createAcademicSession(createAcademicSessionInput: $createAcademicSessionInput) {
      message
      status
    }
  }
`;

export const CREATE_ASSESSMENT_SETUP = gql`
  mutation CreateAssessmentSetup($createAssessmentSetupInput: CreateAssessmentSetupInput!) {
    createAssessmentSetup(createAssessmentSetupInput: $createAssessmentSetupInput) {
      message
      status
    }
  }
`;

export const CREATE_CLASS_STRUCTURE = gql`
  mutation CreateClassStructure($createClassStructureInput: [CreateClassStructureInput!]!) {
    createClassStructure(createClassStructureInput: $createClassStructureInput) {
      message
      status
    }
  }
`;

export const CREATE_SCHOOL_FEES_SETUP = gql`
  mutation CreateSchoolFeesSetup($createSchoolFeesSetupInput: CreateSchoolFeesSetupInput!) {
    createSchoolFeesSetup(createSchoolFeesSetupInput: $createSchoolFeesSetupInput) {
      message
      status
    }
  }
`;
