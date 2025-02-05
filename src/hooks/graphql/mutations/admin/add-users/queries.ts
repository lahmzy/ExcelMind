import { gql } from "@apollo/client";

export const GET_CLASSES = gql`
  query GetClassLevels {
    getClassLevels {
      data {
        className
        id
      }
      message
      status
    }
  }
`;
