import { hashPassword, verifyPassword } from "../auth/password";
import type { AuthenticatedUser } from "../auth/auth-types";

import db from "api/db";
import { users as db_users } from "api/db/schema";
import { eq } from "drizzle-orm";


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

    const user = await db.select().from(db_users).where(eq(db_users.username, username));
    return user[0];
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
    const users = await db.select().from(db_users);
    return users.map(({ passwordHash, ...rest }) => rest);
  },
  async createDeveloperUser(username: string, password: string) {
    const passwordHash = await hashPassword(password);

    await db.insert(db_users).values({
      username: username, 
      passwordHash: passwordHash, 
      role: "developer", 
    })

    const user = await this.findDeveloperByUsername(username)
    const { passwordHash: _passwordHash, ...rest } = user;
    return rest;
  },
  async deactivateUser(userId: number) {
    const users = await db.select().from(db_users).where(eq(db_users.id, userId));
    let user = users[0];
    if (!user) {
      return null;
    }

    try {
      await db.update(db_users).set({isActive: false, tokenVersion: user.tokenVersion + 1})
      user.isActive = false;
      user.tokenVersion += 1;
      const { passwordHash: _passwordHash, ...rest } = user;
      return rest;
    } catch {
      return null;
    }
  },
};