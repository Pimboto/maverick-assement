import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

/**
 * Apollo Client instance for the Rick and Morty GraphQL API.
 *
 * The endpoint is read from an environment variable so it can be swapped
 * without touching code. See `.env.example` for the default value.
 */
const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? "https://rickandmortyapi.com/graphql";

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: endpoint }),
  cache: new InMemoryCache(),
});
