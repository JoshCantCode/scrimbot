import { GraphQLClient } from "graphql-request";
import { getBotToken } from "../oauth/bot-token";

export const graphQLClient = new GraphQLClient(
  process.env.GRAPHQL_URL as string,
  {
    requestMiddleware: async (request) => {
      const headers = new Headers(request.headers);
      if (!headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${await getBotToken()}`);
      }
      return { ...request, headers };
    },
  },
);
