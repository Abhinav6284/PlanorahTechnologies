import { signOut } from "@/app/sign-out-action";

export function Header({ name, children }: { name: string; children?: React.ReactNode }) {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold tracking-tight">Planorah Attendance</p>
          <p className="truncate text-sm text-neutral-500">{name}</p>
        </div>
        {children}
        <form action={signOut}>
          <button
            type="submit"
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm font-medium hover:bg-neutral-100"
          >
            Sign out
          </button>
        </form>
      </div>
    </header>
  );
}
