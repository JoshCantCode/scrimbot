import { Client, definePlugins, type ParseClient } from 'seyfert';
import { context } from './lib/context';
import { databasePlugin } from './db';


const client = new Client({ context });
const plugins = definePlugins(databasePlugin);

declare module 'seyfert' {
  interface SeyfertRegistry {
    plugins: typeof plugins;
    client: ParseClient<Client<true>>;
  }
  interface ExtendContext extends ReturnType<typeof context> {}
}

await client.start();
await client.uploadCommands();
