import { AdminShell } from "@/components/AdminShell";
import { requirePageActor } from "@/lib/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const actor = await requirePageActor("ADMIN");
  return <AdminShell name={actor.name}>{children}</AdminShell>;
}
