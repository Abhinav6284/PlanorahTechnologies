/**
 * Creates the first admin account.
 *
 *   npm run create-admin
 *
 * Asks for name, username and password (the password is not echoed). For a
 * non-interactive run, set ADMIN_NAME, ADMIN_USERNAME and ADMIN_PASSWORD in the
 * environment for that one command. Refuses to run if an admin already exists.
 */
import "dotenv/config";
import readline from "node:readline";
import { createDb } from "../src/lib/db";
import { createAccount, InputError } from "../src/lib/services/employees";

function ask(question: string, hidden = false): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  if (hidden) {
    // Print the question, then swallow echoed characters.
    const out = rl as unknown as { _writeToOutput: (s: string) => void };
    out._writeToOutput = (s: string) => {
      if (s.includes(question)) process.stdout.write(question);
    };
  }
  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer);
    }),
  );
}

async function main() {
  const db = createDb();
  try {
    const existing = await db.user.count({ where: { role: "ADMIN" } });
    if (existing > 0) {
      console.error("An admin account already exists. Nothing was changed.");
      process.exitCode = 1;
      return;
    }

    const name = process.env.ADMIN_NAME ?? (await ask("Admin name: "));
    const username = process.env.ADMIN_USERNAME ?? (await ask("Admin username: "));
    let password = process.env.ADMIN_PASSWORD;
    if (!password) {
      password = await ask("Admin password (8+ characters): ", true);
      const again = await ask("Repeat password: ", true);
      if (password !== again) {
        console.error("Passwords don't match. Nothing was changed.");
        process.exitCode = 1;
        return;
      }
    }

    const user = await createAccount(db, { name, username, password }, "ADMIN");
    console.log(`Admin “${user.username}” created. Sign in at /login.`);
  } catch (e) {
    console.error(e instanceof InputError ? e.message : `Failed: ${e instanceof Error ? e.message : e}`);
    process.exitCode = 1;
  } finally {
    await db.$disconnect();
  }
}

main();
