"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type FactionFilter =
  | "All"
  | "Space Marines"
  | "Orks"
  | "Necrons"
  | "Adeptus Mechanicus";

type RoleFilter = "All" | "Infantry" | "Vehicle" | "Heavy" | "Commander";

type UnitEntry = {
  name: string;
  faction: Exclude<FactionFilter, "All">;
  role: Exclude<RoleFilter, "All">;
  tier: "S" | "A" | "B";
  accent: string;
  strengths: string;
  counters: string;
  guideHref: string;
};

const UNITS: UnitEntry[] = [
  {
    name: "Infiltrator Squad",
    faction: "Space Marines",
    role: "Infantry",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Fast early map capping, scouting, and Double Infiltrator opener pressure.",
    counters: "Vulnerable to dedicated melee rush squads (Ork Sluggas/Burnas) if caught out of cover.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Intercessor Squad",
    faction: "Space Marines",
    role: "Infantry",
    tier: "A",
    accent: "#b21f2d",
    strengths: "Versatile core line infantry benefiting heavily from Armour of Contempt and wargear swaps.",
    counters: "Needs anti-armor support against heavy walkers and late-game tanks.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Assault Intercessor Squad",
    faction: "Space Marines",
    role: "Infantry",
    tier: "A",
    accent: "#b21f2d",
    strengths: "Locks down enemy ranged squads and disrupts heavy weapons teams in close combat.",
    counters: "Take heavy fire if charging across open ground without suppression cover.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Terminator Squad",
    faction: "Space Marines",
    role: "Heavy",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Top-tier Patch 1.0 elite infantry with massive armor, melee punch, and heavy shooting.",
    counters: "High cost; focus down with dedicated anti-armor plasma, lances, or Doomstalkers.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Repulsor Executioner",
    faction: "Space Marines",
    role: "Vehicle",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Dominant late-game anti-armor main battle tank that wins direct vehicle duels.",
    counters: "Keep escorted against flanking anti-tank infantry and heavy walkers.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Lion El'Jonson (Primarch)",
    faction: "Space Marines",
    role: "Commander",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Supreme Commander featuring a massive 17,500 HP pool and game-turning frontline presence.",
    counters: "Avoid isolating him without support against concentrated anti-heavy focus fire.",
    guideHref: "/blog/space-marines-dark-angels-sub-faction-differences",
  },
  {
    name: "Gretchin Squad",
    faction: "Orks",
    role: "Infantry",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Essential early worker unit enabling rapid Waaagh! Tower sprawl and node capture.",
    counters: "Fragile in direct combat—keep behind frontline Boyz.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Slugga / Boyz Mob",
    faction: "Orks",
    role: "Infantry",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Cheap mass melee pressure that scales rapidly with Waaagh! thresholds and fast veterancy.",
    counters: "Weak to heavy suppression and AoE flamer/artillery fire in tight chokes.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Burna Boyz",
    faction: "Orks",
    role: "Infantry",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Flamethrower infantry that melts entrenched cover squads and early garrisoned nodes.",
    counters: "Outranged by long-range Skitarii Rangers and armored vehicles.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Meganobz",
    faction: "Orks",
    role: "Heavy",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Heavily armored shock infantry built to smash fortified lines and rival elites.",
    counters: "Slow movement speed; vulnerable to kiting and dedicated anti-heavy fire.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Gorkanaut",
    faction: "Orks",
    role: "Vehicle",
    tier: "S",
    accent: "#8c9b3d",
    strengths: "Standout Ork super-heavy walker combining huge durability with devastating assault firepower.",
    counters: "High investment; support with Boyz so anti-tank squads cannot swarm it uncontested.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Warboss Gorgutz / Beastboss Guzcutta",
    faction: "Orks",
    role: "Commander",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Frontline bruisers that anchor Waaagh! pushes and shred enemy infantry lines.",
    counters: "Don't over-commit ahead of your mob support against focus fire.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Canoptek Scarabs",
    faction: "Necrons",
    role: "Infantry",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Fast 0:20 opener unit for early scouting, point harassment, and buying Power Matrix time.",
    counters: "Low durability in sustained gunfights; use for harassment rather than frontline brawls.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Necron Warriors",
    faction: "Necrons",
    role: "Infantry",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Relentless core line infantry backed by Reanimation protocols and Resurrection Galleries.",
    counters: "Slow mobility—rely on Power Matrix teleportation to respond to flanks.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Necron Immortals",
    faction: "Necrons",
    role: "Heavy",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Upgraded mid-game firepower core that punches through armored infantry and light vehicles.",
    counters: "Requires stable Dominion/Power economy to mass effectively.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Canoptek Doomstalker",
    faction: "Necrons",
    role: "Vehicle",
    tier: "S",
    accent: "#69c7a0",
    strengths: "Standout long-range anti-armor walker that punishes enemy tanks and heavy elites from afar.",
    counters: "Protect from fast melee flankers and drop-pod disruptions.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Monolith",
    faction: "Necrons",
    role: "Heavy",
    tier: "S",
    accent: "#69c7a0",
    strengths: "Floating late-game fortress anchoring Necron pushes with teleportation and heavy firepower.",
    counters: "Slow moving; vulnerable to concentrated Repulsor or Dunecrawler anti-armor focus.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Chronomancer Thothmek / Skorpekh Lord",
    faction: "Necrons",
    role: "Commander",
    tier: "A",
    accent: "#69c7a0",
    strengths: "High-impact utility and melee disruption commanders supporting slow Necron advances.",
    counters: "Keep within Dominion/Matrix support range for maximum sustain.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Skitarii Rangers / Vanguard",
    faction: "Adeptus Mechanicus",
    role: "Infantry",
    tier: "A",
    accent: "#d45a42",
    strengths: "Long-range firepower (Transuranic Arquebus upgrades) boosted by +15% Noosphere buffs.",
    counters: "Fragile if caught outside Noosphere aura or jumped by melee shock units.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
  {
    name: "Onager Dunecrawler",
    faction: "Adeptus Mechanicus",
    role: "Vehicle",
    tier: "S",
    accent: "#d45a42",
    strengths: "Premier AdMech vehicle/artillery platform anchoring Noosphere firing lines.",
    counters: "Needs frontline Skitarii screen and unbroken Noosphere relays to peak.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
  {
    name: "Cybernetica Datasmith / Tech-Priest",
    faction: "Adeptus Mechanicus",
    role: "Commander",
    tier: "A",
    accent: "#d45a42",
    strengths: "Core opening anchor that initializes Noosphere Terminals and sustains mechanical lines.",
    counters: "Keep protected—losing early network momentum delays AdMech tech spikes.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
];

const FACTIONS: FactionFilter[] = [
  "All",
  "Space Marines",
  "Orks",
  "Necrons",
  "Adeptus Mechanicus",
];

const ROLES: RoleFilter[] = ["All", "Infantry", "Vehicle", "Heavy", "Commander"];

export function UnitDatabase() {
  const [faction, setFaction] = useState<FactionFilter>("All");
  const [role, setRole] = useState<RoleFilter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNITS.filter((u) => {
      if (faction !== "All" && u.faction !== faction) return false;
      if (role !== "All" && u.role !== role) return false;
      if (
        q &&
        !`${u.name} ${u.faction} ${u.role} ${u.strengths} ${u.counters}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [faction, role, query]);

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div className="record-block" style={{ display: "grid", gap: "18px" }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search units, counters, or mechanics (e.g. Terminator, Gorkanaut, Doomstalker, anti-armor)..."
          aria-label="Search Dawn of War 4 units"
          style={{
            width: "100%",
            padding: "14px 16px",
            background: "rgba(10, 12, 18, 0.9)",
            border: "1px solid var(--border-bright)",
            color: "var(--ink)",
            borderRadius: "4px",
            fontSize: "15px",
          }}
        />

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {FACTIONS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFaction(f)}
              className={faction === f ? "button button-primary" : "button button-quiet"}
              style={{ padding: "8px 14px", fontSize: "13px" }}
            >
              {f}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <span className="kicker" style={{ marginRight: "8px" }}>Role:</span>
          {ROLES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={role === r ? "button button-primary" : "button button-quiet"}
              style={{ padding: "6px 12px", fontSize: "12px" }}
            >
              {r}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontSize: "13px", color: "var(--ink-muted)" }}>
            Showing <strong>{filtered.length}</strong> units
          </span>
        </div>
      </div>

      <div
        className="faction-grid"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))" }}
      >
        {filtered.map((unit) => (
          <article
            key={`${unit.faction}-${unit.name}`}
            className="faction-card"
            style={{ "--faction": unit.accent } as React.CSSProperties}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <span className="card-index">{unit.faction} · {unit.role}</span>
              <span
                style={{
                  padding: "2px 8px",
                  fontSize: "11px",
                  fontWeight: 800,
                  borderRadius: "3px",
                  background: unit.tier === "S" ? "rgba(245, 192, 57, 0.2)" : "rgba(255,255,255,0.08)",
                  color: unit.tier === "S" ? "var(--accent-gold)" : "var(--ink)",
                  border: "1px solid var(--border-dim)",
                }}
              >
                {unit.tier}-TIER
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                margin: "14px 0 10px",
                lineHeight: 1.2,
              }}
            >
              {unit.name}
            </h2>
            <p style={{ fontSize: "13px", color: "var(--ink)", textTransform: "none", letterSpacing: "normal", fontWeight: 400, marginBottom: "10px" }}>
              <strong style={{ color: "#69c7a0" }}>Strength:</strong> {unit.strengths}
            </p>
            <p style={{ fontSize: "13px", color: "var(--ink-muted)", textTransform: "none", letterSpacing: "normal", fontWeight: 400, marginBottom: "16px" }}>
              <strong style={{ color: "var(--accent-red)" }}>Counter / Watch out:</strong> {unit.counters}
            </p>
            <Link href={unit.guideHref} className="open-record" style={{ marginTop: "auto" }}>
              Full {unit.faction} Guide ↗
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
