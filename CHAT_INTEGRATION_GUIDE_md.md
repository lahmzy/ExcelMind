# Chat WebSocket Integration Guide

This guide provides comprehensive documentation for integrating with the ExcelMind real-time chat system using GraphQL WebSockets.

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [WebSocket Connection Setup](#websocket-connection-setup)
- [Authentication](#authentication)
- [Available Operations](#available-operations)
- [Implementation Examples](#implementation-examples)
- [Error Handling](#error-handling)
- [Best Practices](#best-practices)

## Overview

The ExcelMind chat system provides real-time messaging capabilities through GraphQL subscriptions over WebSocket. Features include:
- Real-time message delivery
- Typing indicators
- Read receipts
- Message editing/deletion notifications
- Multi-tenant support with organization isolation
- Role-based access control

## Prerequisites

### Required Dependencies

For JavaScript/TypeScript clients:

```bash
npm install @apollo/client graphql graphql-ws ws
# or
yarn add @apollo/client graphql graphql-ws ws
```

For React Native:
```bash
npm install @apollo/client graphql graphql-ws react-native-get-random-values
```

### Server Information
- **HTTP Endpoint**: `https://your-server.com/graphql`
- **WebSocket Endpoint**: `wss://your-server.com/graphql`
- **Local Development**: `ws://localhost:8081/graphql`
- **Default Port**: 8081 (configurable via PORT environment variable)

### Important Notes
- The server uses the `graphql-ws` protocol for WebSocket connections
- Authentication is required via JWT token in connection parameters
- WebSocket subprotocol: `graphql-ws` (not `graphql-transport-ws`)
- The server uses PubSub with `asyncIterableIterator` (not `asyncIterator`)
- WebSocket authentication is handled by `GqlJwtWsGuard`

## WebSocket Connection Setup

### Basic Client Configuration

```typescript
import { ApolloClient, InMemoryCache, split, HttpLink } from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { setContext } from '@apollo/client/link/context';

// Get auth token from your auth service
const getAuthToken = () => {
  return localStorage.getItem('authToken'); // or your auth token source
};

// HTTP link for queries and mutations
const httpLink = new HttpLink({
  uri: 'https://your-server.com/graphql',
});

// Auth link to add headers
const authLink = setContext((_, { headers }) => {
  const token = getAuthToken();
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  }
});

// WebSocket link for subscriptions
const wsLink = new GraphQLWsLink(
  createClient({
    url: 'wss://your-server.com/graphql',
    connectionParams: () => {
      const token = getAuthToken();
      return {
        Authorization: token ? `Bearer ${token}` : "",
      };
    },
    on: {
      connected: () => console.log('WebSocket Connected'),
      closed: () => console.log('WebSocket Disconnected'),
      error: (error) => console.error('WebSocket Error:', error),
    },
  })
);

// Split links based on operation type
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,
  authLink.concat(httpLink)
);

// Create Apollo Client
export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
    },
  },
});
```

## Authentication

The chat system uses JWT authentication. The JWT token must contain:

```typescript
interface JwtPayload {
  userId: string;
  organizationId: string;
  role: 'OWNER' | 'ADMIN' | 'TEACHER' | 'STUDENT' | 'PARENT';
}
```

### WebSocket Authentication

Include the JWT token in the WebSocket connection params:

```typescript
connectionParams: {
  Authorization: 'Bearer YOUR_JWT_TOKEN',
}
```

## Available Operations

### Queries

#### Get User Conversations
```graphql
query GetUserConversations($limit: Int, $offset: Int) {
  getUserConversations(limit: $limit, offset: $offset) {
    conversations {
      id
      type
      title
      description
      lastMessageAt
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
```

#### Get Conversation Messages (with Cursor Pagination)
```graphql
query GetMessages($input: GetMessagesInput!) {
  getConversationMessages(input: $input) {
    edges {
      node {
        id
        content
        type
        senderId
        sender {
          id
          firstName
          lastName
          avatar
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
```

#### Search Messages
```graphql
query SearchMessages($conversationId: String!, $searchTerm: String!, $limit: Int) {
  searchMessages(conversationId: $conversationId, searchTerm: $searchTerm, limit: $limit) {
    id
    content
    sender {
      firstName
      lastName
    }
    created_at
  }
}
```

#### Get Unread Count
```graphql
query GetUnreadCount($conversationId: String) {
  getUnreadMessageCount(conversationId: $conversationId)
}
```

### Mutations

#### Create Conversation
```graphql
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
```

Input type:
```typescript
interface CreateConversationInput {
  type: 'DIRECT' | 'GROUP' | 'CHANNEL' | 'SUPPORT';
  participantIds: string[];
  title?: string;
  description?: string;
  metadata?: Record<string, any>;
}
```

#### Send Message
```graphql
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
```

Input type:
```typescript
interface SendMessageInput {
  conversationId: string;
  content: string;
  type?: 'TEXT' | 'IMAGE' | 'FILE' | 'VOICE' | 'VIDEO' | 'LOCATION' | 'SYSTEM';
  attachments?: string[]; // URLs to uploaded files
  replyToId?: string; // For threaded replies
  mentions?: string[]; // User IDs to mention
}
```

#### Mark Message as Read
```graphql
mutation MarkAsRead($messageId: String!) {
  markMessageAsRead(messageId: $messageId)
}
```

#### Set Typing Indicator
```graphql
mutation SetTyping($input: TypingIndicatorInput!) {
  setTypingIndicator(input: $input)
}
```

### Subscriptions

#### Message Received
```graphql
subscription OnMessageReceived($conversationId: String!) {
  messageReceived(conversationId: $conversationId) {
    id
    content
    type
    senderId
    sender {
      id
      firstName
      lastName
      avatar
    }
    attachments
    replyToId
    mentions
    created_at
  }
}
```

#### Typing Indicator
```graphql
subscription OnTypingIndicator($conversationId: String!) {
  typingIndicator(conversationId: $conversationId) {
    conversationId
    userId
    isTyping
  }
}
```

#### Message Status Updates (Read Receipts)
```graphql
subscription OnMessageStatusUpdated {
  messageStatusUpdated {
    messageId
    userId
    status # SENT, DELIVERED, READ
    readAt
  }
}
```

#### Message Edited
```graphql
subscription OnMessageEdited($conversationId: String!) {
  messageEdited(conversationId: $conversationId) {
    id
    content
    isEdited
    editedAt
  }
}
```

#### Message Deleted
```graphql
subscription OnMessageDeleted($conversationId: String!) {
  messageDeleted(conversationId: $conversationId) {
    messageId
    conversationId
  }
}
```

## Implementation Examples

### React Hook for Real-time Messages

```typescript
import { useEffect, useState } from 'react';
import { useSubscription, useMutation, useQuery } from '@apollo/client';
import { gql } from '@apollo/client';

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

export function useChat(conversationId: string) {
  const [messages, setMessages] = useState([]);
  
  // Subscribe to new messages
  const { data: newMessage } = useSubscription(MESSAGE_RECEIVED_SUBSCRIPTION, {
    variables: { conversationId },
    onError: (error) => {
      console.error('Subscription error:', error);
    },
  });

  // Send message mutation
  const [sendMessage] = useMutation(SEND_MESSAGE_MUTATION);

  // Add new messages to state
  useEffect(() => {
    if (newMessage?.messageReceived) {
      setMessages(prev => [...prev, newMessage.messageReceived]);
    }
  }, [newMessage]);

  const send = async (content: string) => {
    try {
      const result = await sendMessage({
        variables: {
          input: {
            conversationId,
            content,
            type: 'TEXT',
          },
        },
      });
      
      if (!result.data?.sendMessage?.success) {
        throw new Error(result.data?.sendMessage?.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  };

  return {
    messages,
    sendMessage: send,
  };
}
```

### Typing Indicator Implementation

```typescript
import { useSubscription, useMutation } from '@apollo/client';
import { useEffect, useState, useRef } from 'react';

const TYPING_SUBSCRIPTION = gql`
  subscription OnTyping($conversationId: String!) {
    typingIndicator(conversationId: $conversationId) {
      userId
      isTyping
    }
  }
`;

const SET_TYPING_MUTATION = gql`
  mutation SetTyping($input: TypingIndicatorInput!) {
    setTypingIndicator(input: $input)
  }
`;

export function useTypingIndicator(conversationId: string, currentUserId: string) {
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const typingTimeoutRef = useRef<NodeJS.Timeout>();
  
  // Subscribe to typing indicators
  useSubscription(TYPING_SUBSCRIPTION, {
    variables: { conversationId },
    onData: ({ data }) => {
      const { userId, isTyping } = data.data?.typingIndicator || {};
      
      if (userId && userId !== currentUserId) {
        setTypingUsers(prev => {
          const newSet = new Set(prev);
          if (isTyping) {
            newSet.add(userId);
          } else {
            newSet.delete(userId);
          }
          return newSet;
        });
      }
    },
  });

  const [setTyping] = useMutation(SET_TYPING_MUTATION);
  
  const sendTypingIndicator = (isTyping: boolean) => {
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Send typing indicator
    setTyping({
      variables: {
        input: { conversationId, isTyping },
      },
    }).catch(console.error);

    // Auto-stop typing after 3 seconds
    if (isTyping) {
      typingTimeoutRef.current = setTimeout(() => {
        sendTypingIndicator(false);
      }, 3000);
    }
  };

  return {
    typingUsers: Array.from(typingUsers),
    setTyping: sendTypingIndicator,
  };
}
```

### Connection Lifecycle Management

```typescript
import { useEffect, useRef } from 'react';
import { apolloClient } from './apollo-client';

export function useChatConnection() {
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();
  const reconnectAttemptsRef = useRef(0);

  useEffect(() => {
    const wsClient = (apolloClient.link as any).right?.client;
    
    if (wsClient) {
      wsClient.on('closed', (event: CloseEvent) => {
        console.log('WebSocket closed:', event);
        
        // Implement exponential backoff for reconnection
        const attempt = reconnectAttemptsRef.current;
        const delay = Math.min(1000 * Math.pow(2, attempt), 30000);
        
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log(`Reconnecting... (attempt ${attempt + 1})`);
          wsClient.restart();
          reconnectAttemptsRef.current += 1;
        }, delay);
      });

      wsClient.on('connected', () => {
        console.log('WebSocket reconnected');
        reconnectAttemptsRef.current = 0;
        
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
      });
    }

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []);
}
```

## Error Handling

### Common Error Types

1. **Authentication Errors**
```typescript
{
  "message": "Missing auth token!",
  "extensions": {
    "code": "UNAUTHENTICATED"
  }
}
```

2. **Authorization Errors**
```typescript
{
  "message": "You are not a participant in this conversation",
  "extensions": {
    "code": "FORBIDDEN"
  }
}
```

3. **Validation Errors**
```typescript
{
  "message": "Variable \"$input\" got invalid value",
  "extensions": {
    "code": "BAD_USER_INPUT"
  }
}
```

### Error Handling Example

```typescript
const { data, error } = useSubscription(MESSAGE_RECEIVED_SUBSCRIPTION, {
  variables: { conversationId },
  onError: (error) => {
    if (error.message.includes('not a participant')) {
      // User lost access to conversation
      redirectToConversationList();
    } else if (error.message.includes('auth token')) {
      // Authentication expired
      refreshAuthToken();
    } else {
      // Other errors
      showErrorNotification(error.message);
    }
  },
});
```

## Best Practices

### 1. Connection Management
- Implement proper reconnection logic with exponential backoff
- Handle authentication token refresh on connection
- Clean up subscriptions when components unmount

### 2. Performance Optimization
- Use cursor-based pagination for message history
- Implement message virtualization for large conversations
- Cache messages locally and sync with subscriptions

### 3. Security Considerations
- Always validate user permissions on the server
- Never expose sensitive data in subscription payloads
- Implement rate limiting for mutations

### 4. User Experience
- Show connection status to users
- Implement optimistic updates for sent messages
- Handle offline scenarios gracefully

### 5. Message Ordering
```typescript
// Ensure messages are sorted correctly
const sortedMessages = messages.sort((a, b) => 
  new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
);
```

### 6. Subscription Cleanup
```typescript
useEffect(() => {
  const subscription = apolloClient.subscribe({
    query: MESSAGE_RECEIVED_SUBSCRIPTION,
    variables: { conversationId },
  }).subscribe({
    next: (data) => handleNewMessage(data),
    error: (err) => console.error(err),
  });

  return () => {
    subscription.unsubscribe();
  };
}, [conversationId]);
```

### 7. Type Safety with TypeScript

Generate types from your GraphQL schema:

```bash
npm install -D @graphql-codegen/cli @graphql-codegen/typescript @graphql-codegen/typescript-operations @graphql-codegen/typescript-react-apollo
```

Create `codegen.yml`:
```yaml
overwrite: true
schema: "https://your-server.com/graphql"
documents: "src/**/*.{ts,tsx}"
generates:
  src/generated/graphql.tsx:
    plugins:
      - "typescript"
      - "typescript-operations"
      - "typescript-react-apollo"
    config:
      withHooks: true
      withComponent: false
```

## Testing

### Mock WebSocket for Testing

```typescript
import { MockedProvider } from '@apollo/client/testing';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';

const mockWsClient = {
  subscribe: jest.fn(() => ({
    subscribe: jest.fn(() => ({ unsubscribe: jest.fn() })),
  })),
};

const mockWsLink = new GraphQLWsLink(mockWsClient as any);

// Use in tests
<MockedProvider mocks={mocks} link={mockWsLink}>
  <YourComponent />
</MockedProvider>
```

## Testing WebSocket Connections

### Testing with Node.js Script
Create a simple test script to verify WebSocket functionality:

```javascript
const { createClient } = require('graphql-ws');
const WebSocket = require('ws');

async function testWebSocket() {
  const token = 'YOUR_JWT_TOKEN';
  const conversationId = 'YOUR_CONVERSATION_ID';

  const client = createClient({
    url: 'ws://localhost:8081/graphql',
    webSocketImpl: WebSocket,
    connectionParams: {
      Authorization: `Bearer ${token}`,
    },
    on: {
      connected: () => console.log('✅ WebSocket connected'),
      closed: () => console.log('❌ WebSocket closed'),
      error: (error) => console.error('❌ WebSocket error:', error),
    },
  });

  const subscription = `
    subscription MessageReceived($conversationId: String!) {
      messageReceived(conversationId: $conversationId) {
        id
        content
        senderId
        created_at
      }
    }
  `;

  const unsubscribe = client.subscribe(
    {
      query: subscription,
      variables: { conversationId },
    },
    {
      next: (data) => {
        console.log('📨 Message received:', JSON.stringify(data, null, 2));
      },
      error: (error) => {
        console.error('❌ Subscription error:', error);
      },
      complete: () => {
        console.log('Subscription complete');
      },
    }
  );

  // Keep running for 30 seconds
  await new Promise(resolve => setTimeout(resolve, 30000));

  // Clean up
  unsubscribe();
  await client.terminate();
}

testWebSocket();
```

### Using Apollo Studio
The easiest way to test subscriptions is using Apollo Studio:
1. Navigate to `http://localhost:8081/graphql` in your browser
2. Apollo Studio will open (if not in production mode)
3. Set your authorization header: `Authorization: Bearer YOUR_JWT_TOKEN`
4. Test subscriptions directly in the playground

### Using Alternative GraphQL Clients
For better WebSocket support, consider using:
- **Altair GraphQL Client** - Desktop app with full subscription support
- **GraphQL Playground** - Web-based tool with WebSocket capabilities
- **Insomnia** - REST/GraphQL client with subscription support

### Simple HTML Test Page
Create a test page to verify WebSocket connectivity:

```html
<!DOCTYPE html>
<html>
<head>
    <title>ExcelMind Chat WebSocket Test</title>
    <script src="https://unpkg.com/graphql-ws/umd/graphql-ws.min.js"></script>
</head>
<body>
    <h1>WebSocket Subscription Test</h1>
    <div id="status">Connecting...</div>
    <div id="messages"></div>
    
    <script>
        const client = graphqlWs.createClient({
            url: 'ws://localhost:8081/graphql',
            connectionParams: {
                Authorization: 'Bearer YOUR_JWT_TOKEN'
            }
        });

        (async () => {
            try {
                document.getElementById('status').innerHTML = 'Connected! Waiting for messages...';
                
                const subscription = client.iterate({
                    query: `
                        subscription OnMessageReceived($conversationId: String!) {
                            messageReceived(conversationId: $conversationId) {
                                id
                                content
                                sender {
                                    firstName
                                    lastName
                                }
                                created_at
                            }
                        }
                    `,
                    variables: {
                        conversationId: 'YOUR_CONVERSATION_ID'
                    }
                });

                for await (const event of subscription) {
                    console.log('Received:', event);
                    const msg = event.data.messageReceived;
                    document.getElementById('messages').innerHTML += 
                        `<p><strong>${msg.sender.firstName}:</strong> ${msg.content}</p>`;
                }
            } catch (error) {
                document.getElementById('status').innerHTML = 'Error: ' + error.message;
            }
        })();
    </script>
</body>
</html>
```

### Command Line Testing
Using `wscat` (install with `npm install -g wscat`):

```bash
# Connect to WebSocket
wscat -c ws://localhost:8081/graphql -s graphql-ws

# After connection, send:
{"type":"connection_init","payload":{"Authorization":"Bearer YOUR_JWT_TOKEN"}}

# Wait for connection_ack, then subscribe:
{"id":"1","type":"subscribe","payload":{"query":"subscription { messageReceived(conversationId: \"YOUR_CONVERSATION_ID\") { id content } }"}}
```

## Troubleshooting

### Common Issues

1. **WebSocket connection fails**
   - Check if JWT token is valid
   - Verify WebSocket endpoint URL (default port is 8081, not 3000)
   - Check CORS configuration on server
   - Ensure the server has WebSocket dependencies installed (`graphql-ws`, `ws`)

2. **"Subprotocol not acceptable" error**
   - This typically occurs with clients that don't support the `graphql-ws` protocol
   - Use Apollo Client or other GraphQL-specific clients
   - Postman has limited support for GraphQL WebSocket subscriptions

3. **Subscriptions not receiving data**
   - Ensure user is participant in conversation
   - Verify subscription query syntax
   - Check network tab for WebSocket frames
   - Confirm the conversation ID exists and user has access
   - Verify PubSub is using `asyncIterableIterator` (not `asyncIterator`)

4. **Authentication errors**
   - Token might be expired
   - Token format might be incorrect
   - Connection params must be in the format: `{"Authorization": "Bearer TOKEN"}`
   - Token must contain userId, organizationId, and role
   - Check if user exists in database (validateJwtUser must succeed)

5. **Connection immediately closes**
   - Check server logs for specific error messages
   - Verify the WebSocket path is `/graphql`
   - Ensure the server is running on the expected port

6. **"Internal server error" on subscriptions**
   - This often indicates the PubSub method name is incorrect
   - Ensure all subscriptions use `pubSub.asyncIterableIterator()` not `pubSub.asyncIterator()`
   - Check that PubSub is properly injected with the CHAT_PUBSUB_TOKEN

### Debug Mode

Enable debug logging:

```typescript
const wsClient = createClient({
  url: 'wss://your-server.com/graphql',
  connectionParams: { Authorization: `Bearer ${token}` },
  shouldRetry: () => true,
  on: {
    message: (message) => console.log('WS Message:', message),
    ping: () => console.log('WS Ping'),
    pong: () => console.log('WS Pong'),
  },
});
```

## Note on Postman WebSocket Support

Postman's WebSocket feature has limited support for GraphQL subscriptions using the `graphql-ws` protocol. While Postman can establish WebSocket connections, it may not properly handle the GraphQL subscription protocol handshake.

### Known Postman Limitations:
- Does not automatically handle the `graphql-ws` subprotocol
- May show "Subprotocol not acceptable" errors
- Connection initialization sequence may not work as expected

### Recommended Alternatives for Testing:
1. **Apollo Studio** (built into the GraphQL endpoint in development)
2. **Altair GraphQL Client** (dedicated GraphQL client with full subscription support)
3. **GraphQL Playground** (web-based alternative)
4. **Custom HTML test page** (as shown in the examples above)
5. **Command-line tools** like `wscat` with manual protocol handling

## Support

For additional support or questions about the chat integration:
- Check the [GraphQL Playground](http://localhost:8081/graphql) for schema documentation
- Review server logs for detailed error messages
- Ensure all required dependencies are installed: `graphql-ws`, `ws`, `@apollo/client`
- Verify the server is running on the correct port (default: 8081)
- Contact the development team for assistance

## Implementation Details

### WebSocket Context Setup

The server uses Apollo Server v4 with the following WebSocket configuration:

1. **Connection Setup** (`onConnect` in GraphQL config):
   - Extracts JWT token from `connectionParams.Authorization`
   - Returns context object with `authorization`, `connectionParams`, and `isWebSocket: true`

2. **Context Builder**:
   - For WebSocket connections, spreads the connection context and adds `isWebSocket: true`
   - For HTTP requests, includes the request object and sets `isWebSocket: false`

3. **Authentication Guard** (`GqlJwtWsGuard`):
   - Checks if connection is WebSocket via `context.isWebSocket`
   - Extracts and verifies JWT token
   - Validates user exists in database
   - Attaches user to GraphQL context

### PubSub Implementation

The chat system uses GraphQL PubSub for real-time updates:

```typescript
// Correct implementation
return this.pubSub.asyncIterableIterator(`messageReceived.${conversationId}`);

// Incorrect (will cause "Internal server error")
return this.pubSub.asyncIterator(`messageReceived.${conversationId}`);
```

Topic naming convention:
- Message received: `messageReceived.${conversationId}`
- Typing indicator: `typingIndicator.${conversationId}`
- Message status: `messageStatusUpdated.${userId}`
- Message edited: `messageEdited.${conversationId}`
- Message deleted: `messageDeleted.${conversationId}`

---

Last updated: January 2025