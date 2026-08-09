import { hashPassword, verifyPassword } from "../auth/password";
import type { AuthenticatedUser } from "../auth/auth-types";

interface StoredUser extends AuthenticatedUser {
  passwordHash: string;
  isActive: boolean;
}

const seedUsers = async (): Promise<StoredUser[]> => {
  const passwordHash = await hashPassword(process.env.DEVELOPER_INITIAL_PASSWORD ?? "developer1234");

  const users: StoredUser[] = [
    {
      id: 1,
      username: process.env.DEVELOPER_INITIAL_USERNAME ?? "developer",
      passwordHash,
      role: "developer" as const,
      tokenVersion: 1,
      isActive: true,
    },
  ];

  return users;
};

const usersPromise: Promise<StoredUser[]> = seedUsers();

const resolveUsers = async () => [...(await usersPromise)];

export const userRepository = {
  async findDeveloperByUsername(username: string) {
    const users = await resolveUsers();
    return users.find((user) => user.username === username && user.isActive) ?? null;
  },
  async validatePassword(username: string, password: string) {
    const user = await this.findDeveloperByUsername(username);
    if (!user) {
      return null;
    }

    const valid = await verifyPassword(user.passwordHash, password);
    return valid ? user : null;
  },
  async listUsers() {
    const users = await resolveUsers();
    return users.map(({ passwordHash, ...rest }) => rest);
  },
  async createDeveloperUser(username: string, password: string) {
    const users = await usersPromise;
    const passwordHash = await hashPassword(password);
    const nextId = Math.max(0, ...users.map((user) => user.id)) + 1;

    const user: StoredUser = {
      id: nextId,
      username,
      passwordHash,
      role: "developer",
      tokenVersion: 1,
      isActive: true,
    };

    users.push(user);
    const { passwordHash: _passwordHash, ...rest } = user;
    return rest;
  },
  async deactivateUser(userId: number) {
    const users = await usersPromise;
    const user = users.find((entry) => entry.id === userId);
    if (!user) {
      return null;
    }

    user.isActive = false;
    user.tokenVersion += 1;
    const { passwordHash: _passwordHash, ...rest } = user;
    return rest;
  },
};