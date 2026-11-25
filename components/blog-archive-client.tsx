"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPost } from "@/lib/blog-data";

type BlogArchiveItem = Pick<
  BlogPost,
  "slug" | "title" | "excerpt" | "category" | "readTime" | "dateModified"
>;

const CATEGORIES = [
  "All",
  "Pre-order & Editions",
  "System Specs",
  "Faction Mechanics",
  "Campaign & Co-op",
] as const;

export function BlogArchiveClient({ posts }: { posts: BlogArchiveItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter guides by category"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "32px",
        }}
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? posts.length
              : posts.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={isActive ? "button button-primary" : "button button-quiet"}
              style={{ padding: "10px 16px", fontSize: "13px" }}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      <div className="faction-grid">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="faction-card"
            style={{ "--faction": "var(--accent-gold)" } as React.CSSProperties}
          >
            <span className="card-index">{post.category}</span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "28px",
                margin: "16px 0 10px",
                lineHeight: 1.2,
              }}
            >
              <Link href={`/blog/${post.slug}`} style={{ color: "var(--ink)" }}>
                {post.title}
              </Link>
            </h2>
            <p
              style={{
                color: "var(--ink-muted)",
                fontSize: "14px",
                textTransform: "none",
                letterSpacing: "normal",
                fontWeight: 400,
                marginBottom: "20px",
              }}
            >
              {post.excerpt}
            </p>
            <div
              style={{
                marginTop: "auto",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "20px",
                borderTop: "1px dashed var(--border-dim)",
              }}
            >
              <small style={{ color: "var(--ink-subtle)", fontSize: "12px" }}>
                {post.readTime} · Updated {post.dateModified}
              </small>
              <Link
                href={`/blog/${post.slug}`}
                className="open-record"
                style={{ paddingTop: 0 }}
              >
                Read Briefing ↗
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
