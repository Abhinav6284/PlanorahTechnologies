"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type QrPayload = { svg: string; serverTime: string; expiresAt: string; refreshInSeconds: number };

/**
 * Office screen. Fetches a new signed code from the server every ~20 s; each code is
 * valid for 30 s, so a code someone has just scanned still has at least 10 s left.
 */
export function QrDisplay() {
  const [qr, setQr] = useState<QrPayload | null>(null);
  const [nextAt, setNextAt] = useState(0); // local ms when the next code is fetched
  const [expiresAtLocal, setExpiresAtLocal] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [problem, setProblem] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const load = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current);
    try {
      const res = await fetch("/api/qr", { cache: "no-store", credentials: "same-origin" });
      if (res.status === 401 || res.status === 403) {
        setProblem("You have been signed out. Sign in as the admin again to show the office QR.");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as QrPayload;
      const t = Date.now();
      // Use the server's clock for the remaining validity, measured on this screen's clock.
      const validMs = new Date(data.expiresAt).getTime() - new Date(data.serverTime).getTime();
      setQr(data);
      setExpiresAtLocal(t + validMs);
      setNextAt(t + data.refreshInSeconds * 1000);
      setProblem("");
      timer.current = setTimeout(load, data.refreshInSeconds * 1000);
    } catch {
      setProblem("Can't reach the server. Retrying…");
      timer.current = setTimeout(load, 3000);
    }
  }, []);

  useEffect(() => {
    load();
    const tick = setInterval(() => setNow(Date.now()), 250);
    return () => {
      clearInterval(tick);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [load]);

  // Keep the screen awake while this page is visible (where supported).
  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    const request = async () => {
      try {
        if ("wakeLock" in navigator && document.visibilityState === "visible") {
          lock = await navigator.wakeLock.request("screen");
        }
      } catch {
        /* not allowed; ignore */
      }
    };
    request();
    const onVis = () => document.visibilityState === "visible" && request();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      lock?.release().catch(() => {});
    };
  }, []);

  const expired = !qr || now >= expiresAtLocal;
  const secondsLeft = Math.max(0, Math.ceil((nextAt - now) / 1000));

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-white p-6">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Planorah Attendance</h1>
      <p className="mt-1 text-neutral-500">Scan to check in or check out</p>

      <div
        className={`mt-6 aspect-square w-[min(80vw,70vh)] transition-opacity [&_svg]:h-full [&_svg]:w-full ${
          expired ? "opacity-15" : "opacity-100"
        }`}
        // SVG produced on the server by the `qrcode` library from our own token.
        dangerouslySetInnerHTML={qr ? { __html: qr.svg } : undefined}
        aria-label="Office attendance QR code"
        role="img"
      />

      <p className="mt-4 text-sm tabular-nums text-neutral-500" aria-live="polite">
        {problem ? (
          <span className="text-red-600">{problem}</span>
        ) : qr ? (
          `New code in ${secondsLeft}s`
        ) : (
          "Loading…"
        )}
      </p>
    </main>
  );
}
