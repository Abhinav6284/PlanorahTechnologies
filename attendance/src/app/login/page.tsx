import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Mark } from "@/components/Mark";
import { getActor } from "@/lib/session";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  const actor = await getActor();
  if (actor) redirect(actor.role === "ADMIN" ? "/admin" : "/employee");
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-sheet p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Mark className="size-7" />
          <div className="leading-tight">
            <p className="font-semibold">Planorah Technologies</p>
            <p className="text-[12px] text-muted">Office attendance</p>
          </div>
        </div>
        <h1 className="mt-8 text-[22px] font-semibold leading-8 tracking-[-0.01em]">Sign in</h1>
        <p className="mt-0.5 text-muted">Use the username and password your admin gave you.</p>
        <LoginForm />
      </div>
    </main>
  );
}
