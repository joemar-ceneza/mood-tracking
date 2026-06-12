import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import type { AuthUser, PublicUser } from "@/types";
import type { RegisterInput } from "@/lib/validations/auth";

const BCRYPT_SALT_ROUNDS = 10;

export const userService = {
  findByEmail: async (email: string): Promise<AuthUser | null> => {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, name: true },
    });
    return user;
  },

  create: async ({ email, password }: RegisterInput): Promise<PublicUser> => {
    const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    const user = await prisma.user.create({
      data: { email, password: passwordHash },
      select: { id: true, email: true },
    });
    return user;
  },

  updateNameByEmail: async (email: string, name: string): Promise<void> => {
    await prisma.user.update({
      where: { email },
      data: { name },
    });
  },

  /**
   * Returns the user when the email/password pair is valid, null otherwise.
   * Never reveals whether the email or the password was the wrong part.
   */
  verifyCredentials: async (email: string, password: string): Promise<AuthUser | null> => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return null;

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return null;

    return { id: user.id, email: user.email, name: user.name };
  },
};
