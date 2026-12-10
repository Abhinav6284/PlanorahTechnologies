import { beforeEach, describe, expect, it } from "vitest";
import { auth } from "@/lib/auth";
import { deactivateEmployee } from "@/lib/services/employees";
import { db, makeUser, resetDb } from "./support/fixtures";

beforeEach(resetDb);

const signIn = (username: string, password: string) =>
  auth.api.signInUsername({ body: { username, password }, headers: new Headers() });

describe("sign-in (Better Auth)", () => {
  it("accepts accounts created by the app, rejects wrong passwords", async () => {
    await makeUser("asha", "EMPLOYEE", "correct-horse");
    const ok = await signIn("asha", "correct-horse");
    expect(ok.token).toBeTruthy();
    expect(await db.session.count()).toBe(1);
    await expect(signIn("asha", "wrong-password")).rejects.toMatchObject({ status: "UNAUTHORIZED" });
    await expect(signIn("nobody", "whatever1")).rejects.toMatchObject({ status: "UNAUTHORIZED" });
  });

  it("a deactivated employee cannot sign in", async () => {
    const admin = await makeUser("boss", "ADMIN");
    const asha = await makeUser("asha", "EMPLOYEE", "correct-horse");
    await deactivateEmployee(db, admin, asha.id);
    await expect(signIn("asha", "correct-horse")).rejects.toMatchObject({
      body: { code: "FAILED_TO_CREATE_SESSION" },
    });
    expect(await db.session.count()).toBe(0);
  });

  it("public sign-up is disabled", async () => {
    await expect(
      auth.api.signUpEmail({
        body: { email: "x@example.com", password: "password123", name: "X", username: "intruder" } as never,
        headers: new Headers(),
      }),
    ).rejects.toBeTruthy();
    expect(await db.user.count()).toBe(0);
  });

  it("signing out ends the session but does not touch attendance", async () => {
    const asha = await makeUser("asha", "EMPLOYEE", "correct-horse");
    await db.attendance.create({
      data: { userId: asha.id, workDate: new Date("2026-12-10T00:00:00Z"), checkInAt: new Date() },
    });
    const { token } = await signIn("asha", "correct-horse");
    const cookieName = "planorah-att.session_token";
    const session = await auth.api.getSession({ headers: new Headers({ cookie: `${cookieName}=${await signedCookie(token)}` }) });
    expect(session?.user.id).toBe(asha.id);
    await auth.api.signOut({ headers: new Headers({ cookie: `${cookieName}=${await signedCookie(token)}` }) });
    expect(await db.session.count()).toBe(0);
    const row = await db.attendance.findFirstOrThrow();
    expect(row.checkOutAt).toBeNull();
  });
});

/** Better Auth signs its session cookie value with the secret (HMAC-SHA256). */
async function signedCookie(token: string) {
  const { createHmac } = await import("node:crypto");
  const sig = createHmac("sha256", process.env.BETTER_AUTH_SECRET!).update(token).digest("base64");
  return encodeURIComponent(`${token}.${sig}`);
}
