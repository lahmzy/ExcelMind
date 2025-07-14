import { ApolloClient, InMemoryCache, createHttpLink, from, Observable } from "@apollo/client";
import { split } from "@apollo/client/link/core";
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import { getCookie } from "cookies-next";
import { ACCESS_TOKEN_KEYWORD, ORG_ID } from "./constant";
import { logoutUser } from "./utils";
import { refreshAccessToken, startTokenRefreshTimer } from "./auth-utils";
import { getMainDefinition } from "@apollo/client/utilities";

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_API_URL || "https://api-dev.avancier.org/graphql",
  credentials: "include",
});
console.log('httpLink', httpLink);

const authLink = setContext((_, { headers }) => {
  const token = getCookie(ACCESS_TOKEN_KEYWORD);
  const organizationId = getCookie(ORG_ID);

  let headerData = {
    ...headers,
    authorization: token ? `Bearer ${token}` : "",
  };
  if (organizationId) {
    headerData = {
      ...headerData,
      "x-tenant-id": organizationId, //this is for logged in users
    };
  }
  return {
    headers: headerData,
  };
});

const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    for (const graphQLError of graphQLErrors) {
      if (
        graphQLError.extensions?.code === "UNAUTHENTICATED" ||
        graphQLError.extensions?.status === 401 ||
        graphQLError.message === "Unauthorized"
      ) {
        return new Observable((observer) => {
          refreshAccessToken(client)
            .then((newToken) => {
              if (newToken) {
                const oldHeaders = operation.getContext().headers;
                operation.setContext({
                  headers: {
                    ...oldHeaders,
                    authorization: `Bearer ${newToken}`,
                  },
                });
                
                const subscriber = {
                  next: observer.next.bind(observer),
                  error: observer.error.bind(observer),
                  complete: observer.complete.bind(observer),
                };
                
                forward(operation).subscribe(subscriber);
              } else {
                throw new Error("Unable to refresh token");
              }
            })
            .catch(async (error) => {
              await logoutUser();
              window.location.href = "/login";
              observer.error(error);
            });
        });
      }
    }
  }
});

const wsLink = typeof window !== 'undefined'
  ? new GraphQLWsLink(
      createClient({
        url: process.env.NEXT_PUBLIC_GRAPHQL_API_URL || "https://api-dev.avancier.org/graphql",
        connectionParams: () => {
          const token = getCookie(ACCESS_TOKEN_KEYWORD);
          return {
            Authorization: token ? `Bearer ${token}` : "",
          };
        },
        retryAttempts: Infinity,
         lazy: false,
        retryWait: async (retries) => {
    // Exponential backoff, up to 10 seconds
          await new Promise(res => setTimeout(res, Math.min(1000 * 2 ** retries, 10000)));
        },
        on: {
      connected: () => console.log('WebSocket Connected'),
      closed: () => console.log('WebSocket Disconnected'),
      error: (error) => console.error('WebSocket Error:', error),
    },
      })
    )
  : null;


// Split links based on operation type
const splitLink = typeof window !== 'undefined' && wsLink
  ? split(
      ({ query }) => {
        const definition = getMainDefinition(query);
        return (
          definition.kind === 'OperationDefinition' && definition.operation === 'subscription'
        );
      },
      wsLink,
      authLink.concat(httpLink)
    )
  : authLink.concat(httpLink);


const client = new ApolloClient({
  link: from([errorLink, splitLink]),
  cache: new InMemoryCache({
    typePolicies: {
      ClassLevelType: { keyFields: false },
      DaySchedule: { keyFields: false },
      TimetableResponse: { keyFields: false },
      TimetableStructure: { keyFields: false },
      AssessmentTimetableStructuresResponse: { keyFields: false },
      AnnouncementsResponse: { keyFields: false },
      EventType: { keyFields: false },
      AssessmentTimetableStructuresResp: { keyFields: false },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-first",
    },
  },
});

if (typeof window !== "undefined") {
  startTokenRefreshTimer(client);
}

export default client;
