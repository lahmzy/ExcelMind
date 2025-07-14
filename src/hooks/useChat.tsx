import { useEffect, useState } from 'react';
import { useSubscription, useMutation, useQuery } from '@apollo/client';
import { gql } from '@apollo/client';
import { useChatConnection } from './useChatConnection';
import { GET_CONVERSATION_MESSAGES, GET_USERS_CONVERSATIONS, ON_MESSAGE_RECEIVED } from './graphql/queries/useConversations';
import { SEND_MESSAGE } from './graphql/mutations/chat/mutation';

const MESSAGE_RECEIVED_SUBSCRIPTION = gql`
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

const SEND_MESSAGE_MUTATION = gql`
  mutation SendMessage($input: SendMessageInput!) {
    sendMessage(input: $input) {
      message {
        id
      }
      success
      error
    }
  }
`;

export function useChat(conversationId: string, messagesInput: object) {
  const { data, loading, error, refetch } = useQuery(GET_CONVERSATION_MESSAGES, {
    variables: { input: messagesInput },
  });
  const { refetch: refetchConversations } = useQuery(GET_USERS_CONVERSATIONS);

  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    if (data?.getConversationMessages) {
      const newMsgs = data.getConversationMessages.edges.map((e: {node: any}) => e.node);
      setMessages(newMsgs);
    }
  }, [data]);

  // Subscription: add new messages in real-time
  useSubscription(ON_MESSAGE_RECEIVED, {
    onData: ({ data }: { data: any }) => {
      const newMsg = data?.messageReceived;
      refetchConversations()
      refetch()
      if (newMsg) {
        setMessages(prev =>
          prev.some(m => m.id === newMsg.id) ? prev : [...prev, newMsg]
        );
      }
    },
    onError: (err) => {
      console.error('Subscription error:', err);
    },
  });

  // Send message mutation
  const [sendMessageMutation] = useMutation(SEND_MESSAGE);
  const sendMessage = async (content: string) => {
    await sendMessageMutation({
      variables: { input: { conversationId, content, type: 'TEXT' } }
    });
    refetch()
  };

  return {
    messages,
    loading,
    error,
    sendMessage,
    refetch,
  };
}

// export function useChat(conversationId: string) {
//   const [messages, setMessages] = useState([]);
//   const { refetch: refetchConversations } = useQuery(GET_USERS_CONVERSATIONS);
//   const { refetch: refetchMessages } = useQuery(GET_CONVERSATION_MESSAGES, {
//     variables: { conversationId },
//   });

//   useSubscription(ON_MESSAGE_RECEIVED, {
//     variables: { conversationId },
//     onData: () => {
//       refetchConversations();
//       refetchMessages();
//     },
//     onError: (error) => {
//       console.error("Subscription error:", error);
//     }
//   });

//   // Subscribe to new messages
//   const { data: newMessage, loading, error } = useSubscription(MESSAGE_RECEIVED_SUBSCRIPTION, {
//     variables: { conversationId },
//     onError: (error) => {
//       console.error('Subscription error:', error);
//     },
//   });



//   // Send message mutation
//   const [sendMessage] = useMutation(SEND_MESSAGE_MUTATION);

//   // Add new messages to state
//   useEffect(() => {
//     if (newMessage?.messageReceived) {
      
//     }
//   }, [newMessage]);

//   const send = async (content: string) => {
//     try {
//       const result = await sendMessage({
//         variables: {
//           input: {
//             conversationId,
//             content,
//             type: 'TEXT',
//           },
//         },
//       });

//       if (!result.data?.sendMessage?.success) {
//         throw new Error(result.data?.sendMessage?.error || 'Failed to send message');
//       }
//     } catch (error) {
//       console.error('Failed to send message:', error);
//       throw error;
//     }
//   };

//   return {
//     messages,
//     sendMessage: send,
//   };
// }