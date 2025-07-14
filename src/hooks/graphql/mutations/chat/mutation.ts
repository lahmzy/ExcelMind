import { gql, useMutation } from "@apollo/client";


// GraphQL mutation
export const CREATE_CONVERSATION = gql`
 mutation CreateConversation($input: CreateConversationInput!) {
  createConversation(input: $input) {
    conversation {
      id
      type
      title
      participants {
        userId
        role
        user {
          id
          firstName
          lastName
        }
      }
    }
    success
    error
  }
}
`;

export const SEND_MESSAGE = gql`
 mutation SendMessage($input: SendMessageInput!) {
  sendMessage(input: $input) {
    message {
      id
      content
      type
      sender {
        id
        firstName
        lastName
      }
      created_at
    }
    success
    error
  }
}
`

export const MARK_AS_READ = gql`
  mutation MarkAsRead($messageId: String!) {
  markMessageAsRead(messageId: $messageId){
    message
    success
    error
  }
}
`

export const DELETE_CONVERSATION = gql`
mutation DeleteConversation($conversationId: String!) {
  deleteConversation(conversationId: $conversationId) {
    message
    success
    error
  }
}
`
export const MARK_ALL_AS_READ = gql`
  mutation MarkAllMessagesAsRead($conversationId: String!) {
    markAllMessagesAsRead(conversationId: $conversationId)
}
`

export const DELETE_MESSAGE = gql`
 mutation DeleteConversation($messageId: String!) {
  deleteMessage(messageId: $messageId) {
    error
    message {
      content
      senderId
    }
    success
  }
}
`