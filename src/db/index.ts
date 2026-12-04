import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';
import { createPlugin } from 'seyfert';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export type Database = NodePgDatabase<typeof schema>;
export const db = drizzle(pool, { schema });
export { schema };


export const databasePlugin = createPlugin({
    name: 'database',
    client: {
        db: () => db,
  },
  ctx: {
    user: (interaction) => async () => {
      const id = interaction.user.id;

      const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id))

      return user;
    }
  },
    async setup() {
        await pool.query("select 1");
    },
    async teardown() {
      await pool.end();
    },
});
