import { gql, useQuery } from "@apollo/client";

interface Data {
  fileLocation: string;
  signedUrl: string;
}
interface TermsResponse {
  data: Data;
  message: string;
  status: string;
}

interface GetTermResponse {
  initiateFileUpload: TermsResponse;
}

export const INITIATE_FILE_UPLOAD = gql`
  query InitiateFileUpload($contentType: FileUploadContentTypeInput!) {
    initiateFileUpload(contentType: $contentType) {
      data {
        fileLocation
        signedUrl
      }
      message
      status
    }
  }
`;

export function useFileUploadInit(fileType: string) {
  const { data, loading, error } = useQuery<GetTermResponse>(INITIATE_FILE_UPLOAD, {
    variables: {
      contentType: {
        fileType: fileType,
      },
    },
    skip: fileType === "",
  });

  return {
    fileResponse: data?.initiateFileUpload.data,
    message: data?.initiateFileUpload.message,
    status: data?.initiateFileUpload.status,
    isLoading: loading,
    error,
  };
}
