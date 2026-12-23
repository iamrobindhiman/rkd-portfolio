import { GEAR_TUBE, GEAR_TIP, GEAR_STRAP, GEAR_LENS } from "./gear";

/** The folded robin as one still drawing: nav, contents rope, 404. Decorative. */
export function Robin({ gear = false, className }: { gear?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox={gear ? "0 -7 64 57" : "0 0 64 50"} aria-hidden="true" focusable="false">
      <path d="M2 27 16 18 26 21 39 3 43 26 62 17 54 36 36 37 28 47 15 38Z" fill="var(--c0)" />
      <path d="M2 27 16 18 26 21 16 29Z" fill="var(--c1)" />
      <path d="M16 29 26 21 39 3 32 30Z" fill="var(--c2)" />
      <path d="M39 3 43 26 32 30Z" fill="var(--c3)" />
      <path d="M16 29 32 30 28 47Z" fill="var(--c4)" />
      <path d="M32 30 62 17 36 37 28 47Z" fill="var(--c5)" />
      <path d="M54 36 36 37 62 17Z" fill="var(--c6)" />
      <path d="M2 27 7.8 23.2 8.6 28.2Z" fill="#ffd25e" />
      <path d="M2 27 8.6 28.2 6.9 31.1Z" fill="#e9a92a" />
      {gear ? (
        <>
          <path d={GEAR_TUBE} stroke="var(--gear)" strokeWidth="2.7" fill="none" strokeLinecap="round" />
          <path d={GEAR_TIP} stroke="#ffd25e" strokeWidth="2.7" fill="none" strokeLinecap="round" />
          <path d={GEAR_STRAP} fill="var(--gear)" />
          <path d={GEAR_LENS} fill="#d9f7f5" stroke="var(--gear)" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15.6" cy="23.1" r="2.5" fill="#0b2430" />
          <circle cx="14.8" cy="22.3" r=".9" fill="#fff" />
        </>
      ) : (
        <circle cx="14.6" cy="23.6" r="1.7" fill="#0b2430" />
      )}
    </svg>
  );
}
