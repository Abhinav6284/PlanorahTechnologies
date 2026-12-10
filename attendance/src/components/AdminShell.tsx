import { signOut } from "@/app/sign-out-action";
import { AdminNav } from "./AdminNav";
import { Mark } from "./Mark";
import { MobileMenu } from "./MobileMenu";

/**
 * Tinted frame (sidebar) holding a white sheet with the page.
 * Below lg the sidebar folds into a 48px top bar with a menu sheet.
 */
export function AdminShell({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[228px_1fr] print:block">
      <aside className="sticky top-0 hidden h-dvh flex-col px-3 py-4 lg:flex print:hidden">
        <Brand />
        <div className="mt-6 flex-1">
          <AdminNav />
        </div>
        <Account name={name} />
      </aside>

      <header className="sticky top-0 z-30 flex h-12 items-center gap-2 bg-frame px-4 lg:hidden print:hidden">
        <Brand />
        <MobileMenu>
          <AdminNav />
          <div className="mt-4 border-t border-line pt-4">
            <Account name={name} />
          </div>
        </MobileMenu>
      </header>

      <div className="min-w-0 lg:py-2 lg:pr-2 print:p-0">
        <div className="min-h-[calc(100dvh-3rem)] bg-sheet lg:min-h-[calc(100dvh-1rem)] lg:rounded-2xl lg:border lg:border-line print:border-0">
          {children}
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2 px-1.5">
      <Mark className="size-6" />
      <div className="leading-tight">
        <p className="text-[14px] font-semibold">Planorah</p>
        <p className="text-[12px] text-muted">Attendance</p>
      </div>
    </div>
  );
}

function Account({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2.5 px-1.5">
      <span className="grid size-8 flex-none place-items-center rounded-full bg-accent-soft text-[13px] font-semibold text-accent">
        {name.trim().charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-[14px] font-medium" title={name}>
          {name}
        </p>
        <form action={signOut}>
          <button type="submit" className="text-[12px] text-muted hover:text-ink hover:underline">
            Admin · Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
