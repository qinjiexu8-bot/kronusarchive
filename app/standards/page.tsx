import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { sources } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description:
    "How Kronus Archive sources, verifies, corrects, and labels Dawn of War IV information.",
  alternates: {
    canonical: "/standards",
  },
};

export default function StandardsPage() {
  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero">
          <div className="shell">
            <div className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Archive Index</Link>
              <span>/</span>
              <span>Editorial Standards</span>
            </div>
            <div className="subpage-hero-grid">
              <div>
                <p className="kicker">
                  Protocol Integrity <span aria-hidden="true">{"//"}</span> Public Standard
                </p>
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "56px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                  Trust Is a Battlefield Asset.
                </h1>
                <p style={{ color: "var(--ink-muted)", fontSize: "18px", maxWidth: "680px" }}>
                  Publisher-confirmed facts, reported observations from cited press coverage, and labeled editorial synthesis are kept separate. The author, Jerry Thomas, has not played the game, so nothing here is presented as first-hand testing.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="dossier-body shell">
          <aside className="dossier-summary">
            <p className="kicker">Archive Status</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "28px", margin: "8px 0 16px" }}>Current Edition</h2>
            <p style={{ color: "var(--ink-muted)", fontSize: "14px" }}>
              The current archive combines first-party records with labeled synthesis based on official patch direction, series precedent, and cited reporting. It contains no first-hand gameplay testing.
            </p>
          </aside>

          <div>
            <article className="record-block">
              <p className="kicker">01 // Source Hierarchy</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                Primary Sources First.
              </h2>
              <p style={{ color: "var(--ink-muted)", marginBottom: "20px" }}>
                Official developer (KING Art Games), publisher (Deep Silver), Warhammer Community, and Steam store records take priority. Reputable reporting provides context, but never overrides a primary announcement.
              </p>
              <ul className="record-list">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noreferrer" style={{ color: "var(--accent-gold)", fontWeight: 700 }}>
                      {source.label} — {source.publisher} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <article className="record-block">
              <p className="kicker">02 // Editorial Accountability</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                Version-Checked Reviews &amp; Corrections.
              </h2>
              <p style={{ color: "var(--ink-muted)" }}>
                Every published guide is checked against official patch notes, the Steam store record, and cited reporting. Because the author has not played the game, no guide claims verification against a live build. Learn more on the <Link href="/about" style={{ color: "var(--accent-gold)" }}>About page</Link>, or report a discrepancy through <Link href="/contact" style={{ color: "var(--accent-gold)" }}>Contact &amp; Corrections</Link>.
              </p>
            </article>

            <article className="record-block">
              <p className="kicker">03 // Evidence Labels</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                Confirmed, Observed, Estimated, or Tested.
              </h2>
              <p style={{ color: "var(--ink-muted)" }}>
                <strong>“Confirmed”</strong> means a primary source explicitly supports the claim.
                <strong>“Observed”</strong> means a mechanic is visible in official gameplay footage but lacks published rules.
                <strong>“Estimated”</strong> means we provide a useful range or likely answer derived from comparable games, series precedent, or several credible reports; the page must name the basis and confidence level.
                <strong>“Tested”</strong> requires a live game version, repeatable method, and verification date — a label this archive does not currently use, since the author has not played the game.
              </p>
            </article>

            <article className="record-block">
              <p className="kicker">04 // Strategy Claims</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                No Fabricated Data.
              </h2>
              <p style={{ color: "var(--ink-muted)" }}>
                Estimates are never presented as official facts. Where a defensible comparison exists, the archive may publish labeled ranges, hardware planning bands, and provisional recommendations with their basis stated. Exact damage values, win rates, and optimal build orders are not published without a primary source or cited, repeatable evidence.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
