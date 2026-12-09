import type { Metadata } from "next";
import Link from "next/link";
import { BlogArchiveClient } from "@/components/blog-archive-client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Dawn of War 4 Intel Briefings & Guides",
  description:
    "Explore in-depth Dawn of War IV field guides, PC system requirements, mechanics breakdowns, and strategic analysis.",
  alternates: {
    canonical: "/blog",
  },
};

const priorityOrder = new Map([
  ["dawn-of-war-4-build-orders-all-factions", 0],
  ["dawn-of-war-4-patch-notes-hotfix-1-0-3", 1],
  ["dawn-of-war-4-best-pc-settings-fps-stutter-fix", 2],
  ["dawn-of-war-4-system-requirements-speculations", 3],
  ["dawn-of-war-4-orks-faction-guide", 4],
  ["dawn-of-war-4-necrons-faction-guide", 5],
  ["dawn-of-war-4-beginners-guide-campaign-combat-tips", 6],
  ["dawn-of-war-4-multiplayer-modes-guide", 7],
]);

export default function BlogIndexPage() {
  const publishedPosts = blogPosts
    .filter((post) => post.indexable !== false)
    .toSorted((a, b) =>
      b.dateModified.localeCompare(a.dateModified) ||
      (priorityOrder.get(a.slug) ?? 99) - (priorityOrder.get(b.slug) ?? 99) ||
      b.datePublished.localeCompare(a.datePublished),
    );

  return (
    <>
      <SiteHeader />
      <main className="subpage">
        <section className="subpage-hero">
          <div className="shell">
            <div className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Archive Index</Link>
              <span>/</span>
              <span>Intel Briefings</span>
            </div>
            <div className="subpage-hero-grid">
              <div>
                <p className="kicker">
                  Field Analysis <span aria-hidden="true">{"//"}</span> Strategic Insights
                </p>
                <h1 style={{ fontFamily: "var(--font-display)", fontSize: "56px", textTransform: "uppercase", margin: "8px 0 16px" }}>
                  Intel Briefings Archive.
                </h1>
                <p style={{ color: "var(--ink-muted)", fontSize: "18px", maxWidth: "680px" }}>
                  Source-checked guides covering official PC system requirements, global launch and preload schedules, four faction playbooks, and multiplayer modes for Warhammer 40,000: Dawn of War IV.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="shell" style={{ paddingBlock: "60px 100px" }}>
          <BlogArchiveClient
            posts={publishedPosts.map((post) => ({
              slug: post.slug,
              title: post.title,
              excerpt: post.excerpt,
              category: post.category,
              readTime: post.readTime,
              dateModified: post.dateModified,
            }))}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
