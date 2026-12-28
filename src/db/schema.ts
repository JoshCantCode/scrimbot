import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import type { AnyPgColumn } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  discordId: text("discord_id").notNull(),
  challengermodeId: text("challengermode_id"),
  teamId: text("team_id").references((): AnyPgColumn => teams.id),
  ownedTeamId: text("owned_team_id")
    .unique()
    .references((): AnyPgColumn => teams.id),
});

export const teams = pgTable("teams", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  ownerId: text("owner_id")
    .notNull()
    .unique()
    .references(() => users.id),
});

export const cmAccounts = pgTable("cm_accounts", {
  discordId: text("discord_id").primaryKey(),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token"),
  expiresAt: timestamp("expires_at"),
  linkedAt: timestamp("linked_at").notNull().defaultNow(),
});

export const usersRelations = relations(users, ({ one }) => ({
  team: one(teams, {
    relationName: "members",
    fields: [users.teamId],
    references: [teams.id],
  }),
  ownedTeam: one(teams, {
    relationName: "ownedTeam",
    fields: [users.ownedTeamId],
    references: [teams.id],
  }),
}));

export const teamsRelations = relations(teams, ({ one, many }) => ({
  members: many(users, { relationName: "members" }),
  owner: one(users, {
    relationName: "owner",
    fields: [teams.ownerId],
    references: [users.id],
  }),
}));
