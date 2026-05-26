import type { AcmeClient } from "../client.js";
import type { User } from "../types/users.js";

export function usersOps(client: AcmeClient) {
  return {
    async getMe(): Promise<User> {
      return client.request<User>("GET", "/users/me");
    },
  };
}
