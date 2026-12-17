"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** Scroll motion follows the device's setting unless the visitor chose otherwise. The choice is shared with the main site (same address). */
export const MOTION = `(function(d){var m=null;try{var q=/[?&]motion=([01])/.exec(location.search);if(q)localStorage.setItem('motion',q[1]);m=localStorage.getItem('motion')}catch(e){}
if(m==='1'||(m!=='0'&&!matchMedia('(prefers-reduced-motion: reduce)').matches))d.classList.add('motion')})(document.documentElement)`;

const root = () => document.documentElement;
const set = (on: boolean) => {
  try { localStorage.setItem("motion", on ? "1" : "0"); } catch { /* private mode: this visit only */ }
  root().classList.toggle("motion", on);
  dispatchEvent(new Event("motionchange"));
};

const stored = () => { try { return localStorage.getItem("motion"); } catch { return null; } };

/** null on the server and while hydrating. */
export function useMotion() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => setOn(root().classList.contains("motion"));
    read(); addEventListener("motionchange", read);
    return () => removeEventListener("motionchange", read);
  }, []);
  return on;
}

/** Asks once when the device has animations switched off. */
export function MotionAsk() {
  const on = useMotion();
  const [answered, setAnswered] = useState(false);
  if (on !== false || answered || stored() !== null) return null;
  return (
    <div className="mo-ask" role="region" aria-label="Animation">
      <p>Animations are off on this device.</p>
      <button type="button" onClick={() => { set(true); setAnswered(true); }}>Turn on effects</button>
      <button type="button" className="mo-no" onClick={() => { set(false); setAnswered(true); }}>Keep off</button>
    </div>
  );
}

export function MotionToggle() {
  const on = useMotion();
  if (on === null) return null;
  return <button type="button" className="underline underline-offset-4" onClick={() => set(!on)}>{on ? "Turn animation off" : "Turn animation on"}</button>;
}

/** Quick contact on phones. It steps aside while a form field has focus (globals.css). */
export function PhoneBar() {
  return (
    <nav className="bar" aria-label="Quick contact">
      <a href={site.whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
      <a href={site.phoneHref}>Call</a>
      <a className="go" href="/security/contact/">Book a call</a>
    </nav>
  );
}
