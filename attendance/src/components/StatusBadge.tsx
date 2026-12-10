import type { AttendanceStatus } from "@/lib/status";

const styles: Record<AttendanceStatus, string> = {
  "Not checked in": "bg-active text-[#353736]",
  "Checked in": "bg-accent-soft text-[#7a3416]",
  Completed: "bg-[#dcfae5] text-[#04250e]",
  "Needs review": "bg-[#fffbeb] text-[#92400e] ring-1 ring-inset ring-[#fde68a]",
};

export function StatusBadge({ status }: { status: AttendanceStatus }) {
  return (
    <span className={`inline-flex h-6 flex-none items-center whitespace-nowrap rounded-full px-2.5 text-[12px] font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
