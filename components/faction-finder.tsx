"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type FactionKey = "space-marines" | "orks" | "necrons" | "adeptus-mechanicus";

type Question = {
  id: string;
  prompt: string;
  options: {
    label: string;
    detail: string;
    weights: Record<FactionKey, number>;
  }[];
};

const QUESTIONS: Question[] = [
  {
    id: "pace",
    prompt: "1. What combat pace feels most natural to you?",
    options: [
      {
        label: "Controlled, elite tactical strikes",
        detail: "Keep a small number of durable squads alive and use abilities at the right moment.",
        weights: { "space-marines": 3, orks: 0, necrons: 1, "adeptus-mechanicus": 1 },
      },
      {
        label: "Non-stop early aggression & momentum",
        detail: "Swarm map nodes fast and snowball brawls before opponents finish teching.",
        weights: { "space-marines": 1, orks: 3, necrons: 0, "adeptus-mechanicus": 0 },
      },
      {
        label: "Slow, unstoppable late-game juggernaut",
        detail: "Outlast enemy pushes through attrition and win with towering endgame units.",
        weights: { "space-marines": 1, orks: 0, necrons: 3, "adeptus-mechanicus": 1 },
      },
      {
        label: "Calculated defensive grids & ranged firepower",
        detail: "Build efficient base networks and crush enemies in overlapping fire zones.",
        weights: { "space-marines": 1, orks: 0, necrons: 1, "adeptus-mechanicus": 3 },
      },
    ],
  },
  {
    id: "base",
    prompt: "2. How much do you enjoy intricate base layout & economy planning?",
    options: [
      {
        label: "Keep base building straightforward",
        detail: "I want to spend most of my attention on frontline squad combat.",
        weights: { "space-marines": 3, orks: 1, necrons: 1, "adeptus-mechanicus": 0 },
      },
      {
        label: "Cheap forward expansion everywhere",
        detail: "Expand forward and push territory aggressively across the map.",
        weights: { "space-marines": 0, orks: 3, necrons: 1, "adeptus-mechanicus": 1 },
      },
      {
        label: "Methodical power & territorial scaling",
        detail: "Anchor my advance with self-repairing structures and monoliths.",
        weights: { "space-marines": 0, orks: 0, necrons: 3, "adeptus-mechanicus": 1 },
      },
      {
        label: "I love adjacency bonuses & linked networks",
        detail: "Optimizing Noosphere connections for cheaper units and stronger turrets sounds awesome.",
        weights: { "space-marines": 0, orks: 0, necrons: 1, "adeptus-mechanicus": 3 },
      },
    ],
  },
  {
    id: "experience",
    prompt: "3. What is your RTS / Dawn of War experience level?",
    options: [
      {
        label: "New to RTS or returning after years away",
        detail: "I want a forgiving army where one mistake won't collapse my economy.",
        weights: { "space-marines": 3, orks: 2, necrons: 1, "adeptus-mechanicus": 0 },
      },
      {
        label: "Comfortable managing multiple aggressive control groups",
        detail: "I enjoy constant map pressure and flanking.",
        weights: { "space-marines": 1, orks: 3, necrons: 1, "adeptus-mechanicus": 1 },
      },
      {
        label: "Experienced macro & timing player",
        detail: "I enjoy complex tech trees, power curves, and specialized counters.",
        weights: { "space-marines": 1, orks: 1, necrons: 3, "adeptus-mechanicus": 3 },
      },
    ],
  },
  {
    id: "losses",
    prompt: "4. How do you react when a squad gets caught out of position?",
    options: [
      {
        label: "Retreat immediately and reinforce veterans",
        detail: "Every squad matters; I hate throwing units away.",
        weights: { "space-marines": 3, orks: 0, necrons: 1, "adeptus-mechanicus": 2 },
      },
      {
        label: "Send two more mobs to finish the fight",
        detail: "Casualties are just fuel for a bigger Waaagh!",
        weights: { "space-marines": 0, orks: 3, necrons: 0, "adeptus-mechanicus": 0 },
      },
      {
        label: "Let them rise back up and keep marching",
        detail: "Reanimation and attrition will break the enemy first.",
        weights: { "space-marines": 0, orks: 0, necrons: 3, "adeptus-mechanicus": 1 },
      },
    ],
  },
];

const FACTION_META: Record<
  FactionKey,
  {
    name: string;
    subtitle: string;
    accent: string;
    guideHref: string;
    why: string;
  }
> = {
  "space-marines": {
    name: "Space Marines",
    subtitle: "Adeptus Astartes · Blood Ravens & Dark Angels",
    accent: "#b21f2d",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
    why: "Best match for disciplined squad preservation, straightforward base building, and forgiving high-durability elites.",
  },
  orks: {
    name: "Orks",
    subtitle: "Da Green Tide · Waaagh! Aggression",
    accent: "#8c9b3d",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
    why: "Best match for relentless early pressure, cheap expansion, armed buildings, and snowballing melee/mob brawls.",
  },
  necrons: {
    name: "Necrons",
    subtitle: "The Infinite Empire · Reanimation & Late-Game",
    accent: "#69c7a0",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
    why: "Best match for methodical players who love attrition, fallen-unit revival, and crushing late-game war engines.",
  },
  "adeptus-mechanicus": {
    name: "Adeptus Mechanicus",
    subtitle: "Priesthood of Mars · Noosphere Network",
    accent: "#d45a42",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
    why: "Best match for strategic planners who love linked base infrastructure, turret overcharges, and high-tech firepower.",
  },
};

export function FactionFinder() {
  const [answers, setAnswers] = useState<Record<string, number>>({
    pace: 0,
    base: 0,
    experience: 0,
    losses: 0,
  });

  const ranking = useMemo(() => {
    const totals: Record<FactionKey, number> = {
      "space-marines": 0,
      orks: 0,
      necrons: 0,
      "adeptus-mechanicus": 0,
    };

    for (const q of QUESTIONS) {
      const idx = answers[q.id] ?? 0;
      const opt = q.options[idx];
      if (!opt) continue;
      (Object.keys(totals) as FactionKey[]).forEach((key) => {
        totals[key] += opt.weights[key];
      });
    }

    const maxPossible = 12;
    return (Object.keys(totals) as FactionKey[])
      .map((key) => ({
        key,
        score: totals[key],
        percent: Math.min(99, Math.max(18, Math.round((totals[key] / maxPossible) * 100))),
        ...FACTION_META[key],
      }))
      .sort((a, b) => b.score - a.score);
  }, [answers]);

  const top = ranking[0];

  return (
    <div style={{ display: "grid", gap: "28px" }}>
      {QUESTIONS.map((q) => (
        <article key={q.id} className="record-block">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "24px",
              textTransform: "uppercase",
              margin: "0 0 16px",
            }}
          >
            {q.prompt}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  style={{
                    textAlign: "left",
                    padding: "16px",
                    background: selected
                      ? "rgba(245, 192, 57, 0.12)"
                      : "rgba(255, 255, 255, 0.02)",
                    border: selected
                      ? "1px solid var(--accent-gold)"
                      : "1px solid var(--border-dim)",
                    borderRadius: "4px",
                    cursor: "pointer",
                    color: "var(--ink)",
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      fontSize: "15px",
                      marginBottom: "6px",
                      color: selected ? "var(--accent-gold)" : "var(--ink)",
                    }}
                  >
                    {opt.label}
                  </strong>
                  <span style={{ fontSize: "13px", color: "var(--ink-muted)", lineHeight: 1.5 }}>
                    {opt.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </article>
      ))}

      <article
        className="record-block"
        style={{ borderLeft: `4px solid ${top.accent}` }}
      >
        <p className="kicker" style={{ color: top.accent }}>
          RECOMMENDED LAUNCH DOCTRINE // TOP MATCH
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "34px",
            textTransform: "uppercase",
            margin: "8px 0 6px",
          }}
        >
          {top.name} ({top.percent}% Match)
        </h2>
        <p style={{ color: "var(--accent-gold)", fontSize: "14px", marginBottom: "14px" }}>
          {top.subtitle}
        </p>
        <p style={{ color: "var(--ink-muted)", fontSize: "16px", marginBottom: "24px" }}>
          {top.why}
        </p>

        <div style={{ display: "grid", gap: "12px", marginBottom: "24px" }}>
          {ranking.map((item) => (
            <div key={item.key}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  marginBottom: "4px",
                }}
              >
                <strong>{item.name}</strong>
                <span style={{ color: "var(--ink-muted)" }}>{item.percent}%</span>
              </div>
              <div
                style={{
                  height: "8px",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${item.percent}%`,
                    height: "100%",
                    background: item.accent,
                    transition: "width 220ms ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p style={{ color: "var(--ink-muted)", fontSize: "13px", marginBottom: "20px" }}>
          Match percentages are this quiz&apos;s own scoring of your answers
          against the confirmed faction doctrines — editorial synthesis, not
          win rates or hands-on testing.
        </p>
        <div className="hero-actions">
          <Link href={top.guideHref} className="button button-primary">
            Read {top.name} Playbook ↗
          </Link>
          <Link href="/blog/dawn-of-war-4-beginners-guide-campaign-combat-tips" className="button button-quiet">
            12 Beginner Launch Tips
          </Link>
        </div>
      </article>
    </div>
  );
}
