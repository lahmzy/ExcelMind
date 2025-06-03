import { ApolloClient, InMemoryCache, createHttpLink, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import { getCookie } from "cookies-next";
import { ACCESS_TOKEN_KEYWORD, ORG_ID } from "./constant";
import { logoutUser } from "./utils";

const httpLink = createHttpLink({
  uri: "https://ql4svvx1-8081.uks1.devtunnels.ms/graphql",
  // credentials: "include",
});

// const httpLink = createHttpLink({
//   uri: process.env.NEXT_PUBLIC_GRAPHQL_API_URL || "https://api-dev.avancier.org/graphql",
//   credentials: "include",
// });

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

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    for (const graphQLError of graphQLErrors) {
      if (
        graphQLError.extensions?.code === "UNAUTHENTICATED" ||
        graphQLError.extensions?.status === 401 ||
        graphQLError.message === "Unauthorized"
      ) {
        logoutUser();
        window.location.href = "/login";
      }
    }
  }
});

const client = new ApolloClient({
  link: from([errorLink, authLink.concat(httpLink)]),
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

export default client;
