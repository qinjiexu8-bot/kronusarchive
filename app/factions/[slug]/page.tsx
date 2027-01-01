import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { editorial, factions, getFaction, site } from "@/lib/site-data";

type FactionPageProps = {
  params: Promise<{ slug: string }>;
};

const factionGuideRoutes: Record<string, string> = {
  "space-marines": "/blog/dawn-of-war-4-space-marines-faction-guide",
  orks: "/blog/dawn-of-war-4-orks-faction-guide",
  necrons: "/blog/dawn-of-war-4-necrons-faction-guide",
  "adeptus-mechanicus": "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
};

export function generateStaticParams() {
  return factions.map((faction) => ({ slug: faction.slug }));
}

export async function generateMetadata({
  params,
}: FactionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const faction = getFaction(slug);

  if (!faction) {
    return {};
  }

  return {
    title: `Dawn of War 4 ${faction.name} Faction Guide`,
    description: `Dawn of War IV ${faction.name} record: confirmed mechanics and campaign details from official sources, plus this archive's labeled who-should-pick synthesis.`,
    alternates: {
      canonical: `/factions/${faction.slug}`,
    },
  };
}

export default async function FactionPage({ params }: FactionPageProps) {
  const { slug } = await params;
  const faction = getFaction(slug);

  if (!faction) {
    notFound();
  }

  const currentIndex = factions.findIndex((f) => f.slug === slug);
  const prevFaction = factions[(currentIndex - 1 + factions.length) % factions.length];
  const nextFaction = factions[(currentIndex + 1) % factions.length];

  const initials = faction.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Factions",
        item: `${site.url}/#factions`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: faction.name,
        item: `${site.url}/factions/${faction.slug}`,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `Dawn of War 4 ${faction.name} Faction Guide`,
    description: faction.summary,
    datePublished: editorial.published,
    dateModified: editorial.modified,
    author: {
      "@type": "Person",
      name: editorial.name,
      url: `${site.url}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Kronus Archive",
    },
    mainEntityOfPage: `${site.url}/factions/${faction.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <SiteHeader />
      <main
        className="subpage"
        style={{ "--faction": faction.accent } as React.CSSProperties}
      >
        <section className="subpage-hero">
          <div className="shell">
            <div className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Archive</Link>
              <span>/</span>
              <Link href="/#factions">Factions</Link>
              <span>/</span>
              <span>{faction.name}</span>
            </div>
            <div className="subpage-hero-grid">
              <div>
                <p className="kicker">
                  {faction.designation} <span aria-hidden="true">{"//"}</span> faction
                  record
                </p>
                <h1>
                  {faction.name} <span>faction guide</span>
                </h1>
                <p>
                  This Dawn of War IV {faction.name} guide covers the faction’s
                  confirmed identity, campaign role and mechanics. {faction.summary}
                </p>
              </div>
              <div className="dossier-mark" aria-hidden="true">
                <span>{initials}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="dossier-body shell">
          <aside className="dossier-summary">
            <p className="kicker">Doctrine assessment</p>
            <h2>{faction.motto}</h2>
            <p>{faction.doctrine}</p>
            <div className="status-row">
              <span>Record status</span>
              <span>Source-checked · research archive</span>
            </div>
            <div className="status-row">
              <span>Last reviewed</span>
              <span>1 Jan 2027</span>
            </div>
          </aside>

          <div>
            <article className="record-block">
              <p className="kicker">Confirmed intelligence</p>
              <h2>What is known.</h2>
              <ol className="record-list">
                {faction.confirmed.map((item, index) => (
                  <li key={item}>
                    <span>0{index + 1}</span>
                    <strong>{item}</strong>
                  </li>
                ))}
              </ol>
            </article>

            <article className="record-block">
              <p className="kicker">Editorial synthesis</p>
              <h2>Who should pick {faction.name}?</h2>
              <p>
                The summary below is this archive&apos;s synthesis from the
                confirmed facts above — the author has not played the game,
                so it is a decision aid, not a hands-on verdict.
              </p>
              <p>{faction.whoShouldPick}</p>
              <p>{faction.considerInstead}</p>
            </article>

            <article className="record-block">
              <p className="kicker">Open questions</p>
              <h2>What remains unpublished.</h2>
              <p>
                The publisher has not released rules or numbers for the
                topics below, so this archive does not publish figures for
                them. They are tracked in official patch notes and updated
                here only when a primary source states them.
              </p>
              <div className="pending-list">
                {faction.unpublished.map((item) => (
                  <div key={item}>
                    ▧ Unpublished <span aria-hidden="true">{"//"}</span> {item}
                  </div>
                ))}
              </div>
            </article>

            <article className="record-block">
              <p className="kicker">Primary briefing</p>
              <h2>Continue the record.</h2>
              <p>
                Continue to the complete source-checked faction guide for
                mechanics, units, labeled strategic synthesis, FAQs, and the
                open questions still tracked in official notes.
              </p>
              <div className="hero-actions">
                <Link
                  className="button button-primary"
                  href={factionGuideRoutes[faction.slug]}
                >
                  Read Complete Guide ↗
                </Link>
                <Link className="button button-quiet" href="/standards">
                  Editorial standards
                </Link>
              </div>
            </article>

            <article className="record-block faction-navigation-block">
              <p className="kicker">Cross-reference intel</p>
              <h2>Explore adjacent factions.</h2>
              <div className="faction-nav-grid">
                <Link
                  className="faction-nav-card"
                  href={`/factions/${prevFaction.slug}`}
                  style={{ "--faction": prevFaction.accent } as React.CSSProperties}
                >
                  <small>← Previous Record</small>
                  <strong>{prevFaction.name}</strong>
                  <span>{prevFaction.motto}</span>
                </Link>
                <Link
                  className="faction-nav-card"
                  href={`/factions/${nextFaction.slug}`}
                  style={{ "--faction": nextFaction.accent } as React.CSSProperties}
                >
                  <small>Next Record →</small>
                  <strong>{nextFaction.name}</strong>
                  <span>{nextFaction.motto}</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
