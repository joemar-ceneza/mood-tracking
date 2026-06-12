import CredentialsProvider from "next-auth/providers/credentials";
import type { AuthOptions } from "next-auth";
import { env } from "@/lib/env";
import { userService } from "@/lib/services/user.service";

const SESSION_MAX_AGE_SECONDS = 60 * 60;

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid email or password");
        }

        const normalizedEmail = credentials.email.toLowerCase().trim();
        const user = await userService.verifyCredentials(normalizedEmail, credentials.password);
        if (!user) {
          throw new Error("Invalid email or password");
        }

        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE_SECONDS,
  },
  pages: {
    signIn: "/",
  },
  secret: env.NEXTAUTH_SECRET,

  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      } else if (trigger === "update" && token.email) {
        const dbUser = await userService.findByEmail(token.email);
        token.name = dbUser?.name ?? token.name;
        token.id = dbUser?.id ?? token.id;
      }
      // Sessions created before ids were stored in the token lack token.id
      if (!token.id && token.email) {
        const dbUser = await userService.findByEmail(token.email);
        token.id = dbUser?.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? "";
        session.user.name = token.name;
      }
      return session;
    },
  },
};
