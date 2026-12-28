import { Client, definePlugins, type ParseClient } from 'seyfert';
import { context } from './lib/context';
import { databasePlugin } from './db';
import { ScrimInviteResource, TeamInviteResource, UserAuthResource } from './lib/resource';
import { startServer } from './server';
import { GraphQLClient } from 'graphql-request';
import { getBotToken } from './oauth';

export const graphQLClient = new GraphQLClient(
	process.env.GRAPHQL_URL as string,
	{
		requestMiddleware: async (request) => {
			const headers = new Headers(request.headers);
			const callerAuth = headers.has("Authorization");
			if (!callerAuth) {
				headers.set("Authorization", `Bearer ${await getBotToken()}`);
			}
			return { ...request, headers };
		},
	},
);

const client = new Client({ context });
client.cache.user_tokens = new UserAuthResource(client.cache, client);
client.cache.team_invites = new TeamInviteResource(client.cache, client);
client.cache.scrim_invites = new ScrimInviteResource(client.cache, client);
const plugins = definePlugins(databasePlugin);

declare module 'seyfert' {
  interface Cache {
    user_tokens: UserAuthResource;
    team_invites: TeamInviteResource
    scrim_invites: ScrimInviteResource
  }
  interface SeyfertRegistry {
    plugins: typeof plugins;
    client: ParseClient<Client<true>>;
  }
  interface ExtendContext extends ReturnType<typeof context> {}
}

async function main() {
  await client.start({
    token: process.env.BOT_TOKEN
  });
  startServer();
  await client.uploadCommands();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
