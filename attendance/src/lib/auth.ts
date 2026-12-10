import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { db } from "./db";

/**
 * Better Auth: scrypt password hashing and httpOnly cookie sessions stored in Postgres.
 *
 * No Better Auth HTTP route is mounted. Sign-in and sign-out run only through this
 * app's own server actions (auth.api.*), so there is no public sign-up, profile
 * update or password-reset endpoint to call. Accounts are created by the admin.
 */
export const auth = betterAuth({
  appName: "Planorah Attendance",
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "EMPLOYEE", input: false },
      active: { type: "boolean", required: false, defaultValue: true, input: false },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days, so employees are not asked to sign in daily
    updateAge: 60 * 60 * 24,
    // No cookie cache: every request reads the session from the database, so
    // deactivating an account takes effect immediately.
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
    cookiePrefix: "planorah-att",
  },
  databaseHooks: {
    session: {
      create: {
        // Deactivated accounts cannot start a session.
        before: async (session) => {
          const user = await db.user.findUnique({ where: { id: session.userId }, select: { active: true } });
          if (!user?.active) return false;
        },
      },
    },
  },
  plugins: [username({ minUsernameLength: 3, maxUsernameLength: 32, displayUsername: false }), nextCookies()],
});
