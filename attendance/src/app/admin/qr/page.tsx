import type { Metadata } from "next";
import QRCode from "qrcode";
import { getQrSecret, getQrVersion } from "@/lib/config";
import { createOfficeQrToken } from "@/lib/qr-token";
import { Mark } from "@/components/Mark";
import { requirePageActor } from "@/lib/session";
import { PrintButton } from "./PrintButton";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Office QR" };

/** The fixed office QR, laid out as an A4 poster to print and stick up. */
export default async function OfficeQrPage() {
  await requirePageActor("ADMIN");
  const version = getQrVersion();
  const token = createOfficeQrToken(getQrSecret(), version);
  const svg = await QRCode.toString(token, { type: "svg", errorCorrectionLevel: "Q", margin: 0, color: { dark: "#2d3142" } });
  const appHost = hostOf(process.env.BETTER_AUTH_URL) ?? "employee.planorahtechnologies.com";

  return (
    <main className="px-4 py-5 sm:px-6 lg:py-6 print:p-0">
      <div className="flex flex-wrap items-end gap-4 print:hidden">
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] font-semibold leading-8 tracking-[-0.01em]">Office QR</h1>
          <p className="mt-0.5 text-muted">
            Print on A4 and stick it near the entrance. It doesn’t expire; check-ins still need the office location and
            the employee’s own phone.
          </p>
        </div>
        <PrintButton />
      </div>

      <section className="mx-auto mt-6 flex max-w-3xl flex-col items-center rounded-lg border border-line px-8 py-12 text-center print:mt-0 print:max-w-none print:border-0 print:py-6">
        <div className="flex items-center gap-2">
          <Mark className="size-8" />
          <p className="text-[18px] font-semibold">Planorah Technologies</p>
        </div>
        <p className="mt-6 text-[40px] font-semibold leading-tight tracking-[-0.02em] print:text-[44px]">Office attendance</p>
        <p className="mt-2 text-[18px] text-muted">Scan to check in and check out</p>

        <div
          className="mt-10 w-full max-w-[420px] rounded-2xl border-2 border-ink p-6 [&>svg]:h-auto [&>svg]:w-full"
          // SVG produced server-side by the qrcode library from our own token.
          dangerouslySetInnerHTML={{ __html: svg }}
        />

        <ol className="mt-10 grid w-full max-w-xl gap-3 text-left sm:grid-cols-3 print:grid-cols-3">
          {[
            ["Open", appHost],
            ["Tap", "Check in or Check out"],
            ["Scan", "this code, allow location"],
          ].map(([title, text], i) => (
            <li key={title} className="rounded-lg bg-raised p-4 print:bg-white print:ring-1 print:ring-line">
              <span className="text-[15px] font-semibold">
                {i + 1}. {title}
              </span>
              <span className="mt-1 block break-words text-muted">{text}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[12px] text-muted">Works only inside the office · Code {version}</p>
      </section>
    </main>
  );
}

function hostOf(url: string | undefined): string | null {
  try {
    return url ? new URL(url).host : null;
  } catch {
    return null;
  }
}
