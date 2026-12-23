import { timeline } from "@/lib/timeline";

export default function DiveLog({ brief = false }: { brief?: boolean }) {
  return (
    <ol className={`log${brief ? " log--brief" : ""}`}>
      {timeline.map((t) => (
        <li key={t.role + t.period}>
          <span className="log-when">{t.period}</span>
          <div>
            <h3>{t.role}</h3>
            {t.place && <p className="log-place">{t.place}</p>}
            {!brief && t.detail && <p className="log-detail">{t.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
