import { Fan, Rock, Seabed, Water, Waterline, Weed } from "./paper";

/** The shorter sea at the top of every page except home. */
export default function PageSea({ children, art, to = "sand", className = "" }: {
  children: React.ReactNode; art?: React.ReactNode; to?: string; className?: string;
}) {
  return (
    <section className={`sea sea--page ${className}`}>
      <Waterline />
      <Water />
      <Seabed to={to}>
        <Weed x={34} y={240} n={5} w={20} /><Fan x={104} y={242} r={42} tone="b" />
        <Rock x={1262} y={240} w={120} h={48} /><Fan x={1252} y={244} r={44} /><Weed x={1392} y={240} n={6} w={22} />
      </Seabed>
      <div className="wrap page-in">
        <div className="page-head">{children}</div>
        {art && <div className="page-art">{art}</div>}
      </div>
    </section>
  );
}
