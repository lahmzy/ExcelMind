import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { getCookie } from "cookies-next";
import { ACCESS_TOKEN_KEYWORD, EXCELMIND_USER, ORG_ID } from "./constant";

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_API_URL || "https://api-dev.avancier.org/graphql",
  credentials: "include",
});

const authLink = setContext((_, { headers }) => {
  const token = getCookie(ACCESS_TOKEN_KEYWORD);
  const organizationId = getCookie(ORG_ID);

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
      "x-tenant-id": organizationId || "",
    },
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
