import type { Metadata } from "next";
import { db } from "@/lib/db";
import { listEmployees } from "@/lib/services/employees";
import { requirePageActor } from "@/lib/session";
import { EmployeeManager } from "../EmployeeManager";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Employees" };

const linkedFmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" });

export default async function EmployeesPage() {
  const actor = await requirePageActor("ADMIN");
  const employees = await listEmployees(db, actor);
  const active = employees.filter((e) => e.active);
  const linked = active.filter((e) => e.deviceLinkedAt).length;

  return (
    <main className="px-4 py-5 sm:px-6 lg:py-6">
      <h1 className="text-[22px] font-semibold leading-8 tracking-[-0.01em]">Employees</h1>
      <p className="mt-0.5 text-muted">
        {active.length} active · {linked} of {active.length} phones linked. A phone is linked on the employee’s first
        check-in; after that only that phone works.
      </p>
      <EmployeeManager
        employees={employees.map((e) => ({
          id: e.id,
          name: e.name,
          username: e.username,
          active: e.active,
          phoneLinked: e.deviceLinkedAt ? linkedFmt.format(e.deviceLinkedAt) : null,
        }))}
      />
    </main>
  );
}
