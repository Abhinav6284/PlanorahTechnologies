import { redirect } from "next/navigation";
import { getActor } from "@/lib/session";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const actor = await getActor();
  if (actor) redirect(actor.role === "ADMIN" ? "/admin" : "/employee");
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Planorah Attendance</h1>
      <p className="mt-1 text-neutral-500">Sign in to continue.</p>
      <LoginForm />
    </main>
  );
}
