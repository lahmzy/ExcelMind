import { gql, useMutation } from "@apollo/client";

// GraphQL mutation
export const TEACHER_CREATE_LIBRARY_MATERIAL = gql`
  mutation Teacher_createLibraryMaterial($input: TeacherCreateLibraryMaterialInput!) {
    teacher_createLibraryMaterial(input: $input) {
      description
      downloadCount
      fileExtension
      fileSize
      fileUrl
      id
      isActive
      materialType
      message
      organizationId
      status
      subjectId
      thumbnailUrl
      title
      topicId
      uploadedAt
      uploadedById
      viewCount
    }
  }
`;
