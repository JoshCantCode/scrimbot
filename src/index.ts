import { Client, type ParseClient } from 'seyfert';
import { context } from './lib/context';

const client = new Client({ context });

declare module 'seyfert' {
  interface SeyfertRegistry {
          client: ParseClient<Client<true>>;
      }
  interface ExtendContext extends ReturnType<typeof context> {}
}

await client.start();
await client.uploadCommands();
