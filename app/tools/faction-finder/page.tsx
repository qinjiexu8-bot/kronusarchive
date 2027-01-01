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

  const faqs = [
    {
      question: "Which Dawn of War 4 faction is best for beginners?",
      answer:
        "In this archive's synthesis from the confirmed faction identities, Space Marines are the most beginner-friendly launch army: durable elite squads and a doctrine built on preserving them rather than replacing cheap units. The author has not played the game, so this is a decision aid, not a hands-on verdict.",
    },
    {
      question: "Which faction is strongest in Dawn of War 4 Patch 2?",
      answer:
        "This archive does not publish a measured Patch 2 power ranking — the author has not played the game and no official win-rate data has been released. Our labeled synthesis rates Space Marines strongest for fast 1v1 openings, Orks and Adeptus Mechanicus close behind, and Necrons best suited to late-game team matches; treat that as interpretation of the confirmed doctrines, not results data.",
    },
    {
      question: "Which faction is hardest to learn in Dawn of War 4?",
      answer:
        "In this archive's synthesis, Adeptus Mechanicus has the highest base-planning skill ceiling because its confirmed Noosphere mechanic rewards keeping production buildings linked for unit cost discounts and stronger defensive turrets.",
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
          <article className="record-block blog-post-content" style={{ marginTop: "36px" }}>
            <p className="kicker">Quick Answers</p>
            <h2>Choosing Your First Dawn of War 4 Faction</h2>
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
