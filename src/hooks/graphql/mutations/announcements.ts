import { gql } from "@apollo/client";

export const CREATE_OR_EDIT_ANNOUNCEMENT = gql`
  mutation CreateUpdateAnnouncement($createUpdateAnnouncementInput: CreateUpdateAnnouncementInput!) {
    createUpdateAnnouncement(createUpdateAnnouncementInput: $createUpdateAnnouncementInput) {
      message
      status
    }
  }
`;

export const DELETE_ANNOUNCEMENT = gql`
  mutation DeleteAnnouncement($deleteAnnouncementId: String!) {
    deleteAnnouncement(id: $deleteAnnouncementId) {
      message
      status
    }
  }
`;

export const DUPLICATE_ANNOUNCEMENT = gql`
  mutation DuplicateAnnouncement($duplicateAnnouncementId: String!) {
    duplicateAnnouncement(id: $duplicateAnnouncementId) {
      message
      status
    }
  }
`;
