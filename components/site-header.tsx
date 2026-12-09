import Link from "next/link";
import { site } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={`${site.name} home`}>
        <span className="brand-mark" aria-hidden="true">
          IV
        </span>
        <span>
          <strong>{site.name}</strong>
          <small>Command Intelligence Matrix</small>
        </span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/#overview">Overview</Link>
        <Link href="/blog">Guides</Link>
        <Link href="/tools/unit-database">Units DB</Link>
        <Link href="/tools/pc-spec-checker">PC Checker</Link>
        <Link href="/tools/faction-finder">Faction Quiz</Link>
        <Link href="/standards">Standards</Link>
      </nav>
      <a
        className="header-action"
        href={site.steamUrl}
        target="_blank"
        rel="noreferrer"
      >
        Steam Dossier ↗
      </a>
    </header>
  );
}
