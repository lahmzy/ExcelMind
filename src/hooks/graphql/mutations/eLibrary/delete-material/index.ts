import { gql, useMutation } from '@apollo/client';

// GraphQL mutation
export const TEACHER_DELETE_LIBRARY_MATERIAL = gql`
  mutation Teacher_deleteLibraryMaterial($input: TeacherDeleteLibraryMaterialInput!) {
    teacher_deleteLibraryMaterial(input: $input)
  }
`;
