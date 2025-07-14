import useUserInfo from "@/hooks/useUserInfo";
import { gql, useQuery } from "@apollo/client";

export const GET_USERS_CONVERSATIONS = gql`
  query GetUserConversations($onlyUnread: Boolean, $limit: Int, $offset: Int) {
    getUserConversations(onlyUnread: $onlyUnread, limit: $limit, offset: $offset) {
      conversations {
        id
        type
        title
        unreadCount
        description
        lastMessageAt
        messages {
          content
          created_at
        }
        participants {
          userId
          role
          status
          user {
            id
            firstName
            lastName
            avatar
          }
        }
      }
      total
      success
      error
    }
  }
`;

export const GET_CONVERSATION_MESSAGES = gql`
  query GetMessages($input: GetMessagesInput!) {
    getConversationMessages(input: $input) {
      edges {
        node {
          id
          content
          contentType
          type
          senderId
          sender {
            id
            firstName
            lastName
            avatar
          }
          statuses {
              userId
              status
              readAt
              deliveredAt
          }
          attachments
          replyTo {
            id
            content
            sender {
              firstName
              lastName
            }
          }
          reactions
          mentions
          isEdited
          editedAt
          isDeleted
          deletedAt
          created_at
          metadata
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
    }
  }
`;


export const GET_CONVERSATION_DETAILS = gql`
  query GetConversation($conversationId: String!) {
  getConversation(conversationId: $conversationId) {
    conversation {
      avatar
      created_at
      type
      description
      id
      isActive
      isPinned
      lastMessageAt
      metadata
      participants {
        lastReadAt
        role
        status
        user {
          firstName
          avatar
          lastName
          id
        }
        id
      }
      title
      unreadCount
      messages {
        content
        attachments
        contentType
        conversationId
        created_at
      }
    }
  }
}
`;


export const ON_MESSAGE_RECEIVED_SUBSCRIPTION = gql`
  subscription OnMessageReceived($conversationId: String!) {
    messageReceived(conversationId: $conversationId) {
      id
      content
      sender {
        id
        firstName
        lastName
      }
      created_at
    }
  }
`;

export const ON_MESSAGE_RECEIVED = gql`
    subscription UserMessageReceived {
      userMessageReceived {
        conversation {
          id
          participantCount
          title
          type
        }
        conversationUnreadCount
        message {
          attachments
          content
          contentType
          conversationId
          created_at
          deletedAt
          editedAt
          expiresAt
          id
          isDeleted
          isEdited
          isPinned
          mentions
          reactions
          type
          updated_at
        }
        recipientId
        timestamp
        totalUnreadCount
      }
  }
`

export const USER_MESSAGE_RECEIVED = gql`
  subscription UserMessageReceived {
  userMessageReceived {
    conversation {
      id
      participantCount
      title
      type
    }
    conversationUnreadCount
    message {
      attachments
      content
      contentType
      conversationId
      created_at
      deletedAt
      editedAt
      expiresAt
      id
      isDeleted
      isEdited
      isPinned
      mentions
      reactions
      type
      updated_at
    }
    recipientId
    timestamp
    totalUnreadCount
  }
}
`

export function useConversations(options?: {onlyUnread?: boolean, limit?: number; offset?: number, }) {
  const user = useUserInfo();
  const { data, loading, error, refetch, subscribeToMore } = useQuery(GET_USERS_CONVERSATIONS, {
    variables: {
      onlyUnread: options?.onlyUnread ?? false,
      limit: options?.limit ?? 20,
      offset: options?.offset ?? 0,
    },
  });

  return {
    loading,
    refetch,
    error,
    conversations: data?.getUserConversations.conversations ?? [],
    total: data?.getUserConversations.total ?? 0,
    success: data?.getUserConversations.success,
    apiError: data?.getUserConversations.error,
  };
}

export function useConversationMessages(input: any) {
  const { data, loading, error, refetch, fetchMore, subscribeToMore } = useQuery(GET_CONVERSATION_MESSAGES, {
    variables: { input },
    // fetchPolicy: "no-cache",
  });

  return {
    loading,
    error,
    refetch,
    fetchMore,
    subscribeToMore,
    messages: data?.getConversationMessages?.edges?.map((edge: any) => edge.node) ?? [],
    pageInfo: data?.getConversationMessages?.pageInfo,
    totalCount: data?.getConversationMessages?.totalCount ?? 0,
  };
}

export function useConversationDetails(conversationId: string) {
  const { data, loading, error, refetch, fetchMore } = useQuery(GET_CONVERSATION_DETAILS,
    {
      variables: { conversationId },
    }
  );
  return {
    loading,
    error,
    refetch,
    fetchMore,
    conversation: data?.getConversation?.conversation,
    messages: data?.getConversation?.conversation?.messages,
    success: data?.getConversation?.success,
    apiError: data?.getConversation?.error,

  };
}
