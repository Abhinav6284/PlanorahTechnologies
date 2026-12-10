/** The app icon drawn for ImageResponse: the clock mark on a white tile (full-bleed when maskable). */
export function IconArt({ px, maskable = false }: { px: number; maskable?: boolean }) {
  // A maskable icon must keep its art inside the central 80% safe zone.
  const art = Math.round(px * (maskable ? 0.5 : 0.62));
  return (
    <div
      style={{
        width: px,
        height: px,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
        borderRadius: maskable ? 0 : px * 0.22,
      }}
    >
      <svg width={art} height={art} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="none" stroke="#B5562F" strokeWidth="3" />
        <path d="M12 6.5V12l4 2.5" fill="none" stroke="#2D3142" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
