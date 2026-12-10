import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { db } from "./db";
import type { Actor } from "./authz";

/**
 * The signed-in, active user for this request, or null.
 * Reads the session and the user's current role/active flag from the database.
 */
export async function getActor(): Promise<Actor | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, username: true, role: true, active: true },
  });
  if (!user || !user.active || !user.username) return null;
  if (user.role !== "ADMIN" && user.role !== "EMPLOYEE") return null;
  return { id: user.id, name: user.name, username: user.username, role: user.role };
}

/** For pages: send anyone who is not signed in (or has the wrong role) to the right place. */
export async function requirePageActor(role: Actor["role"]): Promise<Actor> {
  const actor = await getActor();
  if (!actor) redirect("/login");
  if (actor.role !== role) redirect(actor.role === "ADMIN" ? "/admin" : "/employee");
  return actor;
}
