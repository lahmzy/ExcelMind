import { gql } from "@apollo/client";

export const CREATE_OR_UPDATE_ANNOUNCEMENT = gql`
  mutation Admin_createUpdateAnnouncement($createUpdateAnnouncementInput: CreateUpdateAnnouncementInput!) {
    admin_createUpdateAnnouncement(createUpdateAnnouncementInput: $createUpdateAnnouncementInput) {
      message
      status
    }
  }
`;
