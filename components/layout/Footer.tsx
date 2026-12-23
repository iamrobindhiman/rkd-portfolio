import Link from "next/link";
import { SITE_LINKS } from "@/lib/site";
import { SERVICES_EMAIL_HREF } from "@/lib/services";
import { Fan, Poly, Rock, Weed } from "@/components/sea/paper";

/** The sea floor: an anglerfish lights the way to the email address. */
export default function Footer() {
  return (
    <footer className="floor">
      <div className="wrap floor-in">
        <div>
          <h2>You&rsquo;ve reached the bottom.</h2>
          <p>Got a store that&rsquo;s misbehaving? Tell me what you&rsquo;re dealing with.</p>
          <a className="mail" href={SERVICES_EMAIL_HREF}>{SITE_LINKS.email}</a>
        </div>
        <svg className="angler" viewBox="0 0 300 190" aria-hidden="true">
          <circle className="glow" cx="38" cy="62" r="34" />
          <path d="M128 66C112 14 58 8 40 54" fill="none" stroke="var(--k1)" strokeWidth="5" strokeLinecap="round" />
          <Poly fill="b1" pts={[[28, 62], [38, 50], [48, 62], [38, 74]]} />
          <Poly fill="r2" pts={[[232, 96], [288, 58], [272, 100]]} /><Poly fill="r1" pts={[[232, 96], [272, 100], [290, 142]]} />
          <Poly fill="r3" pts={[[78, 92], [128, 62], [186, 66], [150, 104]]} />
          <Poly fill="r1" pts={[[186, 66], [246, 98], [150, 104]]} />
          <Poly fill="r2" pts={[[150, 104], [246, 98], [190, 158], [112, 160]]} />
          <Poly fill="r1" pts={[[92, 124], [150, 104], [112, 160], [70, 144]]} />
          <Poly fill="gear" pts={[[78, 92], [150, 104], [92, 126], [70, 144]]} />
          <Poly fill="w1" pts={[[84, 95], [94, 97], [88, 110]]} /><Poly fill="w1" pts={[[102, 98], [113, 100], [106, 113]]} />
          <Poly fill="w1" pts={[[82, 134], [92, 126], [91, 114]]} /><Poly fill="w1" pts={[[101, 122], [112, 118], [106, 108]]} />
          <circle cx="136" cy="82" r="9" fill="#fff6de" /><circle cx="133" cy="82" r="4.6" fill="#0b2430" />
        </svg>
      </div>
      <div className="wrap floor-links">
        <span>© {new Date().getFullYear()} Robin Dhiman</span>
        <a href={SITE_LINKS.github} target="_blank" rel="noopener">GitHub</a>
        <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://dev.to/iamrobindhiman" target="_blank" rel="noopener">dev.to</a>
        <a href={SITE_LINKS.x} target="_blank" rel="noopener">X</a>
        <Link href="/services">Work with me</Link>
      </div>
      <svg className="floor-bed" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <Rock x={60} y={112} w={150} h={58} /><Weed x={230} y={112} n={4} w={18} h={18} /><Fan x={1180} y={114} r={48} /><Rock x={1210} y={112} w={130} h={44} /><Weed x={1370} y={112} n={5} w={18} h={18} />
        <path fill="var(--bed)" d="M0 94 220 104 520 90 820 108 1120 92 1440 104V121H0Z" />
      </svg>
    </footer>
  );
}
