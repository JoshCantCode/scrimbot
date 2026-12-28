import type { CacheFrom } from "seyfert";
import { BaseResource } from "seyfert";

interface UserAuthData {
  verifier: string
  token: string
  createdAt: number
}

export class UserAuthResource extends BaseResource<UserAuthData, UserAuthData> {
  namespace = "user_tokens";

  override set(from: CacheFrom, id: string, data: UserAuthData) {
    return super.set(from, id, {
      ...data,
    });
  }
}

interface TeamInviteData {
  inviteId: string;
  discordId: string;
  teamId: string
  sentAt: Date
  expiresAt: Date
}

export class TeamInviteResource extends BaseResource<TeamInviteData, TeamInviteData> {
  namespace = "team_invites";

  override set(from: CacheFrom, id: string, data: TeamInviteData) {
    return super.set(from, id, {
      ...data,
    });
  }
}

interface ScrimInviteData {
  teamOneId: string
  teamTwoId: string
  expiresAt: Date
}

export class ScrimInviteResource extends BaseResource<ScrimInviteData, ScrimInviteData> {
  namespace = "scrim_invites";

  override set(from: CacheFrom, id: string, data: ScrimInviteData) {
    return super.set(from, id, {
      ...data,
    });
  }
}
