/** The product mark: a clock face in brand orange with a slate hand, for "time at the office". */
export function Mark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10" fill="none" stroke="#B5562F" strokeWidth="3" />
      <path d="M12 6.5V12l4 2.5" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
