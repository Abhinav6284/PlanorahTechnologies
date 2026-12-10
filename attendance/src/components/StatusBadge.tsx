import type { AttendanceStatus } from "@/lib/status";

const styles: Record<AttendanceStatus, string> = {
  "Not checked in": "bg-neutral-100 text-neutral-600",
  "Checked in": "bg-blue-50 text-blue-700",
  Completed: "bg-green-50 text-green-700",
  "Needs review": "bg-amber-50 text-amber-800",
};

export function StatusBadge({ status }: { status: AttendanceStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
