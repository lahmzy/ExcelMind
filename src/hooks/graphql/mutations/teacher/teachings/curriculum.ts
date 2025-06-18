import { gql } from "@apollo/client";


export const TEACHER_CREATE_CURRICULUM = gql`
  mutation Teacher_createCurriculum($input: CreateCurriculumInput!) {
    teacher_createCurriculum(input: $input) {
      message
      status
    }
  }
`;