import type { AuthenticatedUser } from "../auth/auth-types";
import { signDeveloperJwt } from "../auth/jwt";
import { userRepository } from "../repositories/user-repository";

export const authService = {
  async login(username: string, password: string) {
    const user = await userRepository.validatePassword(username, password);

    if (!user) {
      return null;
    }

    const token = await signDeveloperJwt(user as AuthenticatedUser);
    return { user, token };
  },
};