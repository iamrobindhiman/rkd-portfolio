"use client";

type Props = {
  chips: { label: string; count: number }[];
  active: string;
  onChange: (label: string) => void;
  ariaLabel: string;
};

export default function FilterChips({ chips, active, onChange, ariaLabel }: Props) {
  return (
    <div className="rd-chips" role="group" aria-label={ariaLabel}>
      {chips.map((c) => (
        <button
          key={c.label}
          type="button"
          className={"rd-chip" + (c.label === active ? " is-on" : "")}
          aria-pressed={c.label === active}
          onClick={() => onChange(c.label)}
        >
          {c.label}
          <span className="rd-chip-count"> {c.count}</span>
        </button>
      ))}
    </div>
  );
}
