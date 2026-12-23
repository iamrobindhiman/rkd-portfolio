import Link from "next/link";
import { SITE_LINKS } from "@/lib/site";
import { SERVICES_EMAIL_HREF } from "@/lib/services";
import SeaFloor from "@/components/sea/SeaFloor";

export default function Footer() {
  return (
    <footer className="floor">
      <SeaFloor />
      <div className="wrap floor-in">
        <h2>You&rsquo;ve reached the bottom.</h2>
        <p>Got a store that&rsquo;s misbehaving? Tell me what you&rsquo;re dealing with.</p>
        <a className="mail" href={SERVICES_EMAIL_HREF}>{SITE_LINKS.email}</a>
      </div>
      <div className="wrap floor-links">
        <span>© {new Date().getFullYear()} Robin Dhiman</span>
        <a href={SITE_LINKS.github} target="_blank" rel="noopener">GitHub</a>
        <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <a href="https://dev.to/iamrobindhiman" target="_blank" rel="noopener">dev.to</a>
        <a href={SITE_LINKS.x} target="_blank" rel="noopener">X</a>
        <Link href="/services">Work with me</Link>
      </div>
    </footer>
  );
}
