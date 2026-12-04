import type { Metadata } from "next";
import Link from "next/link";
import { FactionFinder } from "@/components/faction-finder";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dawn of War 4 Faction Finder Quiz: Pick Your Army",
  description:
    "Answer 4 quick RTS strategy questions to find your best Dawn of War IV launch faction—Space Marines, Orks, Necrons, or Adeptus Mechanicus.",
  alternates: { canonical: "/tools/faction-finder" },
};

export default function FactionFinderPage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dawn of War 4 Faction Finder Quiz",
    url: `${site.url}/tools/faction-finder`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    description:
      "Interactive faction matching tool helping players choose between Space Marines, Orks, Necrons, and Adeptus Mechanicus in Dawn of War IV.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Faction Finder",
        item: `${site.url}/tools/faction-finder`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero">
          <div className="shell">
            <div className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Archive Index</Link>
              <span>/</span>
              <span>Tools</span>
              <span>/</span>
              <span>Faction Finder</span>
            </div>
            <p className="kicker">
              Interactive Utility <span aria-hidden="true">{"//"}</span> 4 Launch Armies
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(34px, 5vw, 58px)",
                textTransform: "uppercase",
                margin: "8px 0 16px",
                lineHeight: 1.05,
              }}
            >
              Dawn of War 4 Faction Finder.
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: "18px", maxWidth: "740px" }}>
              Not sure whether to start with Space Marines, Orks, Necrons, or the debuting Adeptus Mechanicus? Pick your tactical preferences below for an instant doctrine match.
            </p>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "48px 100px" }}>
          <FactionFinder />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
