import { gql } from "@apollo/client";

export const GET_PARTICIPANT_USER_INFO = gql`
  query GetVirtualClassroomUserInfo($userId: Int!) {
    getVirtualClassroomUserInfo(userId: $userId) {
      message
      status
      user {
        avatarUrl
        classLevelId
        email
        firstName
        lastName
        role
        userId
      }
    }
  }
`;
