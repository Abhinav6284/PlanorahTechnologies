/** Who is making a request, and the checks every service applies to it. */
export type Role = "ADMIN" | "EMPLOYEE";
export type Actor = { id: string; name: string; username: string; role: Role };

export class AuthError extends Error {
  constructor(
    public readonly status: 401 | 403,
    message: string,
  ) {
    super(message);
  }
}

export function assertSignedIn(actor: Actor | null | undefined): asserts actor is Actor {
  if (!actor) throw new AuthError(401, "Please sign in again.");
}

export function assertAdmin(actor: Actor | null | undefined): asserts actor is Actor {
  assertSignedIn(actor);
  if (actor.role !== "ADMIN") throw new AuthError(403, "Only the admin can do this.");
}

export function assertEmployee(actor: Actor | null | undefined): asserts actor is Actor {
  assertSignedIn(actor);
  if (actor.role !== "EMPLOYEE") throw new AuthError(403, "Only employees can mark attendance.");
}
