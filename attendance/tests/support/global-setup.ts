import { execSync } from "node:child_process";
import { Client } from "pg";

/** Creates the test database if needed and applies the migrations to it. */
export default async function setup() {
  const url = new URL(
    process.env.TEST_DATABASE_URL ?? "postgresql://planorah:planorah_dev@localhost:5433/attendance_test",
  );
  const dbName = url.pathname.slice(1);
  const admin = new URL(url);
  admin.pathname = "/postgres";
  const client = new Client({ connectionString: admin.toString() });
  await client.connect();
  const { rowCount } = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
  if (!rowCount) await client.query(`CREATE DATABASE "${dbName.replace(/"/g, "")}"`);
  await client.end();
  execSync("npx prisma migrate deploy", {
    stdio: "ignore",
    env: { ...process.env, DATABASE_URL: url.toString() },
  });
}
