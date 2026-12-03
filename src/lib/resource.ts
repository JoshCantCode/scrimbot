import { BaseResource, CacheFrom } from "seyfert";

interface UserAuthData {
  verifier: string
  token: string
  createdAt: number
}

export class UserAuthResource extends BaseResource<UserAuthData, UserAuthData> {
  namespace = "user_tokens";

  override set(from: CacheFrom, id: string, data: UserAuthData) {
          return super.set(from, id, {
											...data
										});
      }
}
