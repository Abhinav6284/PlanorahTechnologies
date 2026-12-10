import { redirect } from "next/navigation";
import { getActor } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function Home() {
  const actor = await getActor();
  if (!actor) redirect("/login");
  redirect(actor.role === "ADMIN" ? "/admin" : "/employee");
}
