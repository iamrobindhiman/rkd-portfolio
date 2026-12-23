"use client";

type Props = {
  chips: { label: string; count: number }[];
  active: string;
  onChange: (label: string) => void;
  ariaLabel: string;
  showCount?: boolean;
};

export default function FilterChips({ chips, active, onChange, ariaLabel, showCount = false }: Props) {
  return (
    <div className="chips" role="group" aria-label={ariaLabel}>
      {chips.map((c) => (
        <button key={c.label} type="button" aria-pressed={c.label === active} onClick={() => onChange(c.label)}>
          {c.label}
          {showCount && <span className="n">{c.count}</span>}
        </button>
      ))}
    </div>
  );
}
