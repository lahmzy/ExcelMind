import { gql } from "@apollo/client";

export const CREATE_OR_UPDATE_ANNOUNCEMENT = gql`
  mutation Teacher_createUpdateAnnouncement($createUpdateAnnouncementInput: CreateUpdateAnnouncementInput!) {
    teacher_createUpdateAnnouncement(createUpdateAnnouncementInput: $createUpdateAnnouncementInput) {
      message
      status
    }
  }
`;
