"use client";

import jsQR from "jsqr";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { looksLikeOfficeToken } from "@/lib/qr-format";

type Action = "check-in" | "check-out";
type Phase = "idle" | "camera" | "locating" | "sending";


/**
 * Primary action: opens the live rear camera, reads the office QR on the device,
 * then takes one fresh location reading and sends token + coordinates + accuracy.
 * No frames are stored or uploaded, and the location is read only at this moment.
 */
export function PunchPanel({ action, home = false }: { action: Action; /** Today was started from home. */ home?: boolean }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");
  const [success, setSuccess] = useState("");

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const loopRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const attemptRef = useRef(0);

  const stopCamera = useCallback(() => {
    attemptRef.current++; // invalidates any camera request still waiting for permission
    activeRef.current = false;
    if (loopRef.current !== null) {
      clearTimeout(loopRef.current);
      loopRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  // Always release the camera when leaving the page or hiding the tab.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden" && activeRef.current) {
        stopCamera();
        setPhase("idle");
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      stopCamera();
    };
  }, [stopCamera]);

  const send = useCallback(
    async (token: string) => {
      // 1. Fresh location, only now.
      setPhase("locating");
      let pos: GeolocationPosition;
      try {
        pos = await getPosition();
      } catch (e) {
        setPhase("idle");
        setError(locationErrorMessage(e));
        return;
      }

      // 2. Send to the server, which checks everything and uses its own clock.
      setPhase("sending");
      try {
        const res = await fetch("/api/punch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          cache: "no-store",
          signal: AbortSignal.timeout(20000),
          body: JSON.stringify({
            action,
            token,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; message?: string; time?: string };
        if (data.ok) {
          setSuccess(`${action === "check-in" ? "Checked in" : "Checked out"} at ${data.time}`);
          setPhase("idle");
          router.refresh();
          return;
        }
        setPhase("idle");
        if (data.code === "UNAUTHENTICATED") {
          setError("You have been signed out. Please sign in again.");
          router.refresh();
        } else if (data.code === "ALREADY_CHECKED_IN" || data.code === "ALREADY_CHECKED_OUT") {
          setError(data.message ?? "Already done.");
          router.refresh();
        } else {
          setError(data.message ?? "Something went wrong. Please try again.");
        }
      } catch {
        setPhase("idle");
        setError("Couldn't reach the server. Check your internet connection and try again.");
      }
    },
    [action, router],
  );

  /** Work from home: no QR and no location; the server still checks the linked phone. */
  const punchFromHome = useCallback(
    async (act: Action) => {
      setError("");
      setHint("");
      setSuccess("");
      if (act === "check-in" && !confirm("Mark today as work from home? Your check-in time is recorded now.")) return;
      setPhase("sending");
      try {
        const res = await fetch("/api/punch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          cache: "no-store",
          signal: AbortSignal.timeout(20000),
          body: JSON.stringify({ action: act, mode: "home" }),
        });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; message?: string; time?: string };
        setPhase("idle");
        if (data.ok) {
          setSuccess(`${act === "check-in" ? "Checked in from home" : "Checked out"} at ${data.time}`);
          router.refresh();
          return;
        }
        if (data.code === "UNAUTHENTICATED" || data.code === "ALREADY_CHECKED_IN" || data.code === "ALREADY_CHECKED_OUT") router.refresh();
        setError(data.message ?? "Something went wrong. Please try again.");
      } catch {
        setPhase("idle");
        setError("Couldn't reach the server. Check your internet connection and try again.");
      }
    },
    [router],
  );

  const start = useCallback(async () => {
    setError("");
    setHint("");
    setSuccess("");
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setError("This browser can't open the camera here. Open the site over https in Chrome or Safari.");
      return;
    }
    if (!("geolocation" in navigator)) {
      setError("This browser can't share your location, which is needed to mark attendance.");
      return;
    }
    setPhase("camera");
    const attempt = ++attemptRef.current;
    activeRef.current = true; // from now on, hiding the page or Cancel releases the camera
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      // Cancelled (or page hidden) while the permission prompt was open: release at once.
      if (attempt !== attemptRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play();
    } catch (e) {
      if (attempt !== attemptRef.current) return;
      stopCamera();
      setPhase("idle");
      setError(cameraErrorMessage(e));
      return;
    }

    // Decode frames in memory; nothing is kept or sent.
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const scan = () => {
      if (!activeRef.current) return;
      const video = videoRef.current;
      if (ctx && video && video.readyState >= 2 && video.videoWidth > 0) {
        const scale = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(img.data, img.width, img.height, { inversionAttempts: "dontInvert" });
        if (code?.data) {
          if (looksLikeOfficeToken(code.data)) {
            stopCamera();
            canvas.width = canvas.height = 0;
            void send(code.data);
            return;
          }
          setHint("That isn't the office attendance QR. Point at the code posted in the office.");
        }
      }
      loopRef.current = window.setTimeout(scan, 120);
    };
    scan();
  }, [send, stopCamera]);

  const cancel = () => {
    stopCamera();
    setPhase("idle");
  };

  const busy = phase !== "idle";
  const busyLabel = phase === "locating" ? "Checking location…" : phase === "sending" ? "Saving…" : null;
  const primary = "flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 text-[16px] font-semibold text-white active:scale-[0.99] disabled:opacity-60";
  const secondary = "flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-control bg-sheet px-5 text-[15px] font-medium active:scale-[0.99] disabled:opacity-60";

  return (
    <div>
      {action === "check-in" ? (
        <div className="space-y-2.5">
          <button onClick={start} disabled={busy} className={primary}>
            <QrIcon />
            {busyLabel ?? "Check in at office"}
          </button>
          <button onClick={() => punchFromHome("check-in")} disabled={busy} className={secondary}>
            <HomeIcon />
            Working from home today
          </button>
        </div>
      ) : home ? (
        <button onClick={() => punchFromHome("check-out")} disabled={busy} className={primary}>
          <HomeIcon />
          {busyLabel ?? "Check out"}
        </button>
      ) : (
        <button onClick={start} disabled={busy} className={primary}>
          <QrIcon />
          {busyLabel ?? "Check out (scan office QR)"}
        </button>
      )}

      {success && (
        <p role="status" className="mt-3 rounded-lg bg-[#dcfae5] px-4 py-3 text-center font-medium text-[#04250e]">
          {success}
        </p>
      )}
      {error && (
        <div role="alert" className="mt-3 rounded-lg bg-[#ffedea] px-4 py-3 text-[#831c1e]">
          <p>{error}</p>
          <p className="mt-1 text-[13px]">Tap the button again to retry.</p>
        </div>
      )}

      {/* Camera overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col bg-black ${phase === "camera" ? "" : "hidden"}`}
        aria-hidden={phase !== "camera"}
      >
        <div className="relative flex-1 overflow-hidden">
          <video ref={videoRef} playsInline muted className="absolute inset-0 h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="aspect-square w-[70vmin] rounded-3xl border-4 border-white/90 shadow-[0_0_0_100vmax_rgba(0,0,0,0.45)]" />
          </div>
          <p className="absolute inset-x-0 top-0 p-5 text-center text-lg font-medium text-white">
            Point at the office attendance QR
          </p>
          {hint && (
            <p className="absolute inset-x-4 bottom-4 rounded-xl bg-black/70 p-3 text-center text-sm text-white">{hint}</p>
          )}
        </div>
        <div className="bg-black p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button onClick={cancel} className="w-full rounded-2xl bg-white px-6 py-4 text-lg font-semibold text-neutral-900">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function QrIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h2v2h-2zM15 15h1.5v1.5H15z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9.5 10 4l7 5.5M5 8v8h10V8M8.5 16v-4h3v4" />
    </svg>
  );
}

function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      maximumAge: 0, // never reuse an old fix
      timeout: 20000,
    }),
  );
}

function cameraErrorMessage(e: unknown): string {
  const name = e instanceof DOMException ? e.name : "";
  switch (name) {
    case "NotAllowedError":
    case "SecurityError":
      return "Camera permission is blocked. Allow camera access for this site in your browser settings, then try again.";
    case "NotFoundError":
    case "OverconstrainedError":
      return "No camera was found on this device.";
    case "NotReadableError":
    case "AbortError":
      return "The camera is being used by another app. Close it and try again.";
    default:
      return "Couldn't open the camera. Please try again.";
  }
}

function locationErrorMessage(e: unknown): string {
  const code = (e as GeolocationPositionError | undefined)?.code;
  if (code === 1) {
    return "Location permission is blocked. Allow location for this site in your browser settings (and turn on Location in your phone settings), then try again.";
  }
  if (code === 3) return "Getting your location took too long. Step near a window or outside the door and try again.";
  return "Your phone couldn't find your location. Turn on Location / GPS and try again.";
}
