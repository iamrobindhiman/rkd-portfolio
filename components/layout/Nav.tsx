import Link from "next/link";
import { Robin } from "@/components/sea/Robin";
import NavLinks from "./NavLinks";
import ThemeToggle from "@/components/ThemeToggle";
import SearchTrigger from "@/components/search/SearchTrigger";

export default function Nav() {
  return (
    <header className="top">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="rkd, Robin Dhiman, home">
          <Robin className="brand-mark" />
          rkd
        </Link>
        <NavLinks />
        <div className="tools">
          <SearchTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
