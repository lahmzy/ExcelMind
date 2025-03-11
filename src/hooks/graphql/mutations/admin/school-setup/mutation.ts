import { gql } from "@apollo/client";

export const CREATE_STUDENTS = gql`
  mutation Admin_createStudents($createStudentsInput: CreateStudentsInput!) {
    admin_createStudents(createStudentsInput: $createStudentsInput) {
      message
      status
    }
  }
`;

export const CREATE_ACADEMIC_SESSION = gql`
  mutation Admin_createAcademicSession($createAcademicSessionInput: CreateAcademicSessionInput!) {
    admin_createAcademicSession(createAcademicSessionInput: $createAcademicSessionInput) {
      message
      status
    }
  }
`;

export const CREATE_ASSESSMENT_SETUP = gql`
  mutation Admin_createAssessmentSetup($createAssessmentSetupInput: CreateAssessmentSetupInput!) {
    admin_createAssessmentSetup(createAssessmentSetupInput: $createAssessmentSetupInput) {
      message
      status
    }
  }
`;

export const CREATE_CLASS_STRUCTURE = gql`
  mutation Admin_createClassStructure($createClassStructureInput: [CreateClassStructureInput!]!) {
    admin_createClassStructure(createClassStructureInput: $createClassStructureInput) {
      message
      status
    }
  }
`;

export const CREATE_SCHOOL_FEES_SETUP = gql`
  mutation Admin_createAssessmentSetup($createSchoolFeesSetupInput: CreateSchoolFeesSetupInput!) {
    admin_createSchoolFeesSetup(createSchoolFeesSetupInput: $createSchoolFeesSetupInput) {
      message
      status
    }
  }
`;
export const CREATE_TEACHERS = gql`
  mutation Admin_createTeachers($createTeachersInput: CreateTeachersInput!) {
    admin_createTeachers(createTeachersInput: $createTeachersInput) {
      message
      status
    }
  }
`;
