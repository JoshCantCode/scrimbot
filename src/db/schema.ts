import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable("users", {
	id: text("id").primaryKey(),
  discordId: text("id").notNull(),
});

export const cmAccounts = pgTable('cm_accounts', {
  discordId: text('discord_id').primaryKey(),
  accessToken: text('access_token').notNull(),
  refreshToken: text('refresh_token'),
  expiresAt: timestamp('expires_at'),
  linkedAt: timestamp('linked_at').notNull().defaultNow()
});
