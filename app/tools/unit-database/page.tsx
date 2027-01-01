import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UnitDatabase } from "@/components/unit-database";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Dawn of War 4 Unit & Counter Database (All 4 Factions)",
  description:
    "Search and filter Dawn of War IV units across Space Marines, Orks, Necrons, and Adeptus Mechanicus—see labeled synthesis tiers (Patch 1.0 baseline), strengths, and counters.",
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
      "Searchable unit roster with labeled synthesis tier ratings (Patch 1.0 baseline) and counter lookup for all four launch factions in Warhammer 40,000: Dawn of War IV.",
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

  const faqs = [
    {
      question: "Which Dawn of War 4 units does this archive rate S-Tier?",
      answer:
        "In this archive's labeled synthesis (Patch 1.0 baseline, not hands-on testing), S-Tier units include the Space Marine Terminator Squad, Invictor Tactical Warsuit, Repulsor Executioner, Ork Gorkanaut, Adeptus Mechanicus Onager Dunecrawler, and Necron Canoptek Doomstalker and Monolith. Patch 2 (December 17, 2026) rebalanced Ork and Walker units, so treat those placements as provisional until official notes support a revision.",
    },
    {
      question: "What counters heavy vehicles and walkers in Dawn of War 4?",
      answer:
        "Use the Anti-Armor filter above: Space Marine Repulsor Executioners and Invictor Warsuits, Necron Canoptek Doomstalkers and Immortals, Adeptus Mechanicus Onager Dunecrawlers and Kataphron Breachers, and Ork Lootas are primary vehicle counters.",
    },
    {
      question: "What are the best early-game Ork units?",
      answer:
        "Cited launch guides commonly open with Gretchin for Waaagh! Tower expansion, followed by Slugga/Boyz Mobs and Burna Boyz against entrenched cover squads. This is reported synthesis, not a tested build order from this archive.",
    },
    {
      question: "Did Patch 2 rebalance Ork and Walker units?",
      answer:
        "Yes. Released December 17, 2026, Patch 2 specifically rebalanced Ork forces and armored Walkers across factions alongside stability improvements and new Space Marine Army Painter decals.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
              Interactive Utility <span aria-hidden="true">{"//"}</span> Roster &amp; Counters · Synthesis Tiers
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
              Filter key units across Space Marines, Orks, Necrons, and Adeptus Mechanicus by battlefield role. Tier labels are this archive’s labeled synthesis on a Patch 1.0 baseline — the author has not played the game, and Patch 2 (December 17) rebalanced Ork and Walker units.
            </p>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "48px 100px" }}>
          <UnitDatabase />
          <article className="record-block blog-post-content" style={{ marginTop: "36px" }}>
            <p className="kicker">Quick Answers</p>
            <h2>Dawn of War 4 Unit &amp; Counter FAQ</h2>
            {faqs.map((faq) => (
              <section key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </section>
            ))}
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
