import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UnitDatabase } from "@/components/unit-database";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dawn of War 4 Unit & Counter Database (All 4 Factions)",
  description:
    "Search and filter Dawn of War IV units across Space Marines, Orks, Necrons, and Adeptus Mechanicus—see Patch 1.0 tiers, strengths, and hard counters.",
  alternates: { canonical: "/tools/unit-database" },
};

export default function UnitDatabasePage() {
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Dawn of War 4 Unit & Counter Database",
    url: `${site.url}/tools/unit-database`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    description:
      "Searchable unit roster, Patch 1.0 tier ratings, and counter lookup tool for all four launch factions in Warhammer 40,000: Dawn of War IV.",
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
        name: "Unit Database",
        item: `${site.url}/tools/unit-database`,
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
              <span>Unit Database</span>
            </div>
            <p className="kicker">
              Interactive Utility <span aria-hidden="true">{"//"}</span> Patch 1.0 Roster &amp; Counters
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
              Dawn of War 4 Unit &amp; Counter Database.
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: "18px", maxWidth: "760px" }}>
              Filter key units across Space Marines, Orks, Necrons, and Adeptus Mechanicus by battlefield role to check Patch 1.0 meta tiers, strengths, and counterplay.
            </p>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "48px 100px" }}>
          <UnitDatabase />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
