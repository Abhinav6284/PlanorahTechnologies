import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import type { Db } from "../db";
import { assertAdmin, type Actor, type Role } from "../authz";

export class InputError extends Error {}

const USERNAME_RE = /^[a-z0-9_.]{3,32}$/;

export function normalizeUsername(raw: unknown): string {
  const u = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (!USERNAME_RE.test(u)) {
    throw new InputError("Username must be 3–32 characters: letters, numbers, dots or underscores.");
  }
  return u;
}

export function validatePassword(raw: unknown): string {
  const p = typeof raw === "string" ? raw : "";
  if (p.length < 8) throw new InputError("Password must be at least 8 characters.");
  if (p.length > 128) throw new InputError("Password must be at most 128 characters.");
  return p;
}

function validateName(raw: unknown): string {
  const n = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
  if (n.length < 1 || n.length > 80) throw new InputError("Enter the employee's name (up to 80 characters).");
  return n;
}

/**
 * Creates a user with a Better Auth credential account (scrypt password hash).
 * Used by the admin screen (role EMPLOYEE) and by the create-admin setup command.
 * Has no permission check of its own; callers must check.
 */
export async function createAccount(
  db: Db,
  input: { name: unknown; username: unknown; password: unknown },
  role: Role,
) {
  const name = validateName(input.name);
  const username = normalizeUsername(input.username);
  const password = validatePassword(input.password);

  const exists = await db.user.findUnique({ where: { username }, select: { id: true } });
  if (exists) throw new InputError(`The username “${username}” is already taken.`);

  const id = randomUUID();
  const hash = await hashPassword(password);
  await db.user.create({
    data: {
      id,
      name,
      username,
      // Better Auth needs a unique email; sign-in is by username only.
      email: `${username}@users.invalid`,
      role,
      active: true,
      accounts: { create: { id: randomUUID(), accountId: id, providerId: "credential", password: hash } },
    },
  });
  return { id, name, username };
}

export async function createEmployee(db: Db, actor: Actor | null, input: { name: unknown; username: unknown; password: unknown }) {
  assertAdmin(actor);
  return createAccount(db, input, "EMPLOYEE");
}

async function findEmployee(db: Db, userId: unknown) {
  if (typeof userId !== "string") throw new InputError("Unknown employee.");
  const user = await db.user.findUnique({ where: { id: userId }, select: { id: true, role: true } });
  if (!user || user.role !== "EMPLOYEE") throw new InputError("Unknown employee.");
  return user;
}

/** Sets a new password and signs the employee out of every device. */
export async function resetEmployeePassword(db: Db, actor: Actor | null, userId: unknown, newPassword: unknown) {
  assertAdmin(actor);
  const user = await findEmployee(db, userId);
  const hash = await hashPassword(validatePassword(newPassword));
  await db.$transaction([
    db.account.updateMany({ where: { userId: user.id, providerId: "credential" }, data: { password: hash } }),
    db.session.deleteMany({ where: { userId: user.id } }),
  ]);
}

/** Blocks sign-in and ends current sessions. Attendance history is kept. */
export async function deactivateEmployee(db: Db, actor: Actor | null, userId: unknown) {
  assertAdmin(actor);
  const user = await findEmployee(db, userId);
  await db.$transaction([
    db.user.update({ where: { id: user.id }, data: { active: false } }),
    db.session.deleteMany({ where: { userId: user.id } }),
  ]);
}

export async function reactivateEmployee(db: Db, actor: Actor | null, userId: unknown) {
  assertAdmin(actor);
  const user = await findEmployee(db, userId);
  await db.user.update({ where: { id: user.id }, data: { active: true } });
}

export async function listEmployees(db: Db, actor: Actor | null) {
  assertAdmin(actor);
  return db.user.findMany({
    where: { role: "EMPLOYEE" },
    select: { id: true, name: true, username: true, active: true },
    orderBy: [{ active: "desc" }, { name: "asc" }],
  });
}
