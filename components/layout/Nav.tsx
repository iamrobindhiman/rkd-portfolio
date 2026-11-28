import Link from "next/link";
import { RobinMark } from "./RobinMark";
import ThemeToggle from "@/components/ThemeToggle";
import SearchTrigger from "@/components/search/SearchTrigger";

export default function Nav() {
  return (
    <header className="rd-nav">
      <div className="rd-nav-inner">
        <Link href="/" className="rd-brand" aria-label="devrob.in — Robin Dhiman">
          <RobinMark />
          <span className="rd-brand-wordmark">
            devrob.in<small>Magento · e-commerce · AI</small>
          </span>
        </Link>
        <nav className="rd-nav-right" aria-label="Primary">
          <Link className="rd-navlink" href="/blog">Writing</Link>
          <Link className="rd-navlink" href="/work">Work</Link>
          <Link className="rd-navlink" href="/services">Services</Link>
          <Link className="rd-navlink" href="/about">About</Link>
          <SearchTrigger />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
