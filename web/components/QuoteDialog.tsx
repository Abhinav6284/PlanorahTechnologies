'use client';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const QuoteSteps = lazy(() => import('./QuoteSteps')); // nothing loads until the first click

/**
 * "Get a quote": any link marked data-quote opens this popup with a few questions. The link still points at /contact/, so it works
 * without JavaScript, in a new tab, and before this has loaded. ?service=… in the link answers the first question.
 * A native <dialog>: the browser handles focus, Escape and the page behind it. Answers survive closing and reopening.
 */
export default function QuoteDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<{ at: number; service?: string } | null>(null);
  const [round, setRound] = useState(0); // a new round after a request is sent, so the next one starts empty
  const sent = useRef(false);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-quote]');
      if (!a) return;
      e.preventDefault(); // capture phase: next/link sees this and stays on the page
      setOpen({ at: Date.now(), service: new URL(a.href).searchParams.get('service') ?? undefined });
      ref.current?.showModal();
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog ref={ref} className="qt" aria-labelledby="qt-h" data-zone="quote_dialog"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onClose={() => { if (sent.current) { sent.current = false; setRound((r) => r + 1); } }}>
      {open && (
        <Suspense fallback={<p className="qt-load" id="qt-h">Loading the questions…</p>}>
          <QuoteSteps key={round} open={open} onClose={close} onSent={() => { sent.current = true; }} />
        </Suspense>
      )}
    </dialog>
  );
}
