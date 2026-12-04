import { Client, definePlugins, type ParseClient } from 'seyfert';
import { context } from './lib/context';
import { databasePlugin } from './db';
import { TeamInviteResource, UserAuthResource } from './lib/resource';
import { startServer } from './server';


const client = new Client({ context });
client.cache.user_tokens = new UserAuthResource(client.cache, client);
client.cache.team_invites = new TeamInviteResource(client.cache, client);
const plugins = definePlugins(databasePlugin);

declare module 'seyfert' {
  interface Cache {
    user_tokens: UserAuthResource;
    team_invites: TeamInviteResource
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
