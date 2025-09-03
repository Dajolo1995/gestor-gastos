// src/apollo/client.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const apolloClient = new ApolloClient({
  link: new HttpLink({
    uri: "http://localhost:3000/graphql", // ajusta a tu server
  }),
  cache: new InMemoryCache(),
});
