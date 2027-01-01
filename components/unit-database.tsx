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
type TechTierFilter = "All" | "T1" | "T2" | "T3" | "Supreme";
type SpecialtyFilter =
  | "All"
  | "Anti-Infantry"
  | "Anti-Armor"
  | "Siege"
  | "Support";

type UnitEntry = {
  name: string;
  faction: Exclude<FactionFilter, "All">;
  role: Exclude<RoleFilter, "All">;
  techTier: Exclude<TechTierFilter, "All">;
  specialty: Exclude<SpecialtyFilter, "All">;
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
    techTier: "T1",
    specialty: "Support",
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
    techTier: "T1",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#b21f2d",
    strengths: "Versatile core line infantry benefiting heavily from Armour of Contempt and mid-battle wargear swaps.",
    counters: "Needs anti-armor support against heavy walkers and late-game tanks.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Assault Intercessor Squad",
    faction: "Space Marines",
    role: "Infantry",
    techTier: "T1",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#b21f2d",
    strengths: "Locks down enemy ranged squads and disrupts heavy weapons teams in close combat.",
    counters: "Take heavy fire if charging across open ground without suppression cover.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Bladeguard Veterans",
    faction: "Space Marines",
    role: "Heavy",
    techTier: "T2",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#b21f2d",
    strengths: "Shielded melee elites that anchor mid-game choke points and shred infantry pushes.",
    counters: "Kite with ranged anti-heavy firepower or suppress with artillery.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Invictor Tactical Warsuit",
    faction: "Space Marines",
    role: "Vehicle",
    techTier: "T2",
    specialty: "Anti-Armor",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Fast mid-game walker power spike featured in cited aggressive build orders.",
    counters: "Focus down with early anti-tank lances, Skitarii Arquebuses, or Doomstalkers.",
    guideHref: "/blog/dawn-of-war-4-build-orders-all-factions",
  },
  {
    name: "Terminator Squad",
    faction: "Space Marines",
    role: "Heavy",
    techTier: "T3",
    specialty: "Siege",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Elite infantry rated S-Tier in this archive's Patch 1.0-baseline synthesis for its armor, melee punch, and heavy shooting.",
    counters: "High cost; focus down with dedicated anti-armor plasma, lances, or Doomstalkers.",
    guideHref: "/blog/dawn-of-war-4-space-marines-faction-guide",
  },
  {
    name: "Repulsor Executioner",
    faction: "Space Marines",
    role: "Vehicle",
    techTier: "T3",
    specialty: "Anti-Armor",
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
    techTier: "Supreme",
    specialty: "Siege",
    tier: "S",
    accent: "#b21f2d",
    strengths: "Supreme Commander with a game-turning frontline presence (exact health values unpublished by KING Art).",
    counters: "Avoid isolating him without support against concentrated anti-heavy focus fire.",
    guideHref: "/blog/space-marines-dark-angels-sub-faction-differences",
  },
  {
    name: "Gretchin Squad",
    faction: "Orks",
    role: "Infantry",
    techTier: "T1",
    specialty: "Support",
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
    techTier: "T1",
    specialty: "Anti-Infantry",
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
    techTier: "T1",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Flamethrower infantry that melts entrenched cover squads and early garrisoned nodes.",
    counters: "Outranged by long-range Skitarii Rangers and armored vehicles.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Lootas",
    faction: "Orks",
    role: "Infantry",
    techTier: "T2",
    specialty: "Anti-Armor",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "High-volume heavy ranged firepower that shreds light vehicles and exposed squads.",
    counters: "Disrupt with Drop Pods, Assault Intercessors, or melee flankers.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Deff Dread",
    faction: "Orks",
    role: "Vehicle",
    techTier: "T2",
    specialty: "Siege",
    tier: "A",
    accent: "#8c9b3d",
    strengths: "Mid-game ramshackle walker that smashes through defensive turrets and frontline cover.",
    counters: "Slow moving; kite with long-range anti-armor vehicles.",
    guideHref: "/blog/dawn-of-war-4-orks-faction-guide",
  },
  {
    name: "Meganobz",
    faction: "Orks",
    role: "Heavy",
    techTier: "T3",
    specialty: "Siege",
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
    techTier: "Supreme",
    specialty: "Siege",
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
    techTier: "T2",
    specialty: "Anti-Infantry",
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
    techTier: "T1",
    specialty: "Support",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Fast early unit used in cited guides for scouting, point harassment, and buying Power Matrix time.",
    counters: "Low durability in sustained gunfights; use for harassment rather than frontline brawls.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Necron Warriors",
    faction: "Necrons",
    role: "Infantry",
    techTier: "T1",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Relentless core line infantry backed by Reanimation protocols and Resurrection Galleries.",
    counters: "Slow mobility—rely on Power Matrix teleportation to respond to flanks.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Skorpekh Destroyers",
    faction: "Necrons",
    role: "Heavy",
    techTier: "T2",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#69c7a0",
    strengths: "Brutal mid-game melee blenders that punish overextended infantry and heavy weapon teams.",
    counters: "Focus with ranged anti-heavy weapons before they close the gap.",
    guideHref: "/blog/dawn-of-war-4-necrons-faction-guide",
  },
  {
    name: "Necron Immortals",
    faction: "Necrons",
    role: "Heavy",
    techTier: "T2",
    specialty: "Anti-Armor",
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
    techTier: "T3",
    specialty: "Anti-Armor",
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
    techTier: "Supreme",
    specialty: "Siege",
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
    techTier: "T2",
    specialty: "Support",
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
    techTier: "T1",
    specialty: "Anti-Infantry",
    tier: "A",
    accent: "#d45a42",
    strengths: "Long-range firepower (Transuranic Arquebus upgrades) boosted by Noosphere network buffs.",
    counters: "Fragile if caught outside Noosphere aura or jumped by melee shock units.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
  {
    name: "Kataphron Breachers",
    faction: "Adeptus Mechanicus",
    role: "Heavy",
    techTier: "T2",
    specialty: "Anti-Armor",
    tier: "A",
    accent: "#d45a42",
    strengths: "Durable tracked heavy infantry that hold choke points and punch through enemy armor.",
    counters: "Slow repositioning—plan Noosphere relay coverage ahead of pushes.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
  {
    name: "Kastelan Robots",
    faction: "Adeptus Mechanicus",
    role: "Heavy",
    techTier: "T3",
    specialty: "Siege",
    tier: "A",
    accent: "#d45a42",
    strengths: "Heavy mechanical shock constructs backed by Datasmith protocols and Noosphere overcharges.",
    counters: "Vulnerable if enemy breaks nearby Noosphere nodes or isolates them with anti-tank.",
    guideHref: "/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide",
  },
  {
    name: "Onager Dunecrawler",
    faction: "Adeptus Mechanicus",
    role: "Vehicle",
    techTier: "T3",
    specialty: "Anti-Armor",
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
    techTier: "T1",
    specialty: "Support",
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
const TECH_TIERS: TechTierFilter[] = ["All", "T1", "T2", "T3", "Supreme"];
const SPECIALTIES: SpecialtyFilter[] = [
  "All",
  "Anti-Infantry",
  "Anti-Armor",
  "Siege",
  "Support",
];

export function UnitDatabase() {
  const [faction, setFaction] = useState<FactionFilter>("All");
  const [role, setRole] = useState<RoleFilter>("All");
  const [techTier, setTechTier] = useState<TechTierFilter>("All");
  const [specialty, setSpecialty] = useState<SpecialtyFilter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNITS.filter((u) => {
      if (faction !== "All" && u.faction !== faction) return false;
      if (role !== "All" && u.role !== role) return false;
      if (techTier !== "All" && u.techTier !== techTier) return false;
      if (specialty !== "All" && u.specialty !== specialty) return false;
      if (
        q &&
        !`${u.name} ${u.faction} ${u.role} ${u.techTier} ${u.specialty} ${u.strengths} ${u.counters}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [faction, role, techTier, specialty, query]);

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <p style={{ color: "var(--ink-muted)", fontSize: "14px", margin: 0 }}>
        <strong style={{ color: "var(--accent-gold)" }}>Synthesis, not testing:</strong>{" "}
        S/A/B tier labels, strengths, and counters below are this archive&apos;s
        editorial synthesis from official unit descriptions and cited reporting
        on a Patch 1.0 baseline. The author has not played the game, and
        Patch 2 (December 17, 2026) rebalanced Ork and Walker units, so those
        placements are provisional.
      </p>
      <div className="record-block" style={{ display: "grid", gap: "16px" }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search units, counters, or mechanics (e.g. Terminator, Gorkanaut, Warsuit, Anti-Armor)..."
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
          <span className="kicker" style={{ marginRight: "6px" }}>Tech:</span>
          {TECH_TIERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTechTier(t)}
              className={techTier === t ? "button button-primary" : "button button-quiet"}
              style={{ padding: "6px 12px", fontSize: "12px" }}
            >
              {t}
            </button>
          ))}
          <span className="kicker" style={{ marginLeft: "12px", marginRight: "6px" }}>Counter Role:</span>
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpecialty(s)}
              className={specialty === s ? "button button-primary" : "button button-quiet"}
              style={{ padding: "6px 12px", fontSize: "12px" }}
            >
              {s}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <span className="kicker" style={{ marginRight: "6px" }}>Class:</span>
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
            Showing <strong>{filtered.length}</strong> / {UNITS.length} units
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span className="card-index">{unit.faction} · {unit.techTier} {unit.role}</span>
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
                {unit.tier}-TIER · {unit.specialty}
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
