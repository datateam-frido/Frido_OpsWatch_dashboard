/** Frido OpsWatch mark: a scanned eye (eye, viewfinder corners, blue scan line) on a dark disc. Same drawing as app/icon.svg. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#111111" />
      <circle cx="32" cy="32" r="28.5" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="2" />
      <path
        d="M15 22V17a2 2 0 0 1 2-2h5M42 15h5a2 2 0 0 1 2 2v5M49 42v5a2 2 0 0 1-2 2h-5M22 49h-5a2 2 0 0 1-2-2v-5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M9 32Q32 12 55 32Q32 52 9 32Z" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="7.5" fill="#ffffff" />
      <circle cx="32" cy="32" r="3.2" fill="#111111" />
      <line x1="6" y1="32" x2="58" y2="32" stroke="#338CED" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
