import React from "react";

type VisualConfig = {
  kicker: string;
  caption: string;
  ariaLabel: string;
  svg: React.ReactNode;
};

const VISUALS: Record<string, VisualConfig> = {
  "dawn-of-war-4-system-requirements-speculations": {
    kicker: "HARDWARE BENCHMARK DIAGRAM // OFFICIAL STEAM SPECS",
    caption:
      "Official Steam PC requirements: Minimum vs. Recommended tiers and the 125 GB storage requirement. Chart drawn by Kronus Archive from the Steam listing; no official storage breakdown has been published.",
    ariaLabel:
      "Visual chart comparing Dawn of War 4 official minimum and recommended PC system requirements including 16 GB vs 32 GB RAM and 125 GB storage.",
    svg: (
      <svg viewBox="0 0 820 330" width="100%" height="auto" role="img">
        <rect width="820" height="330" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="42" fill="#f5c039" fontSize="13" fontWeight="700" letterSpacing="1.5">
          OFFICIAL STEAM PC TIERS · WINDOWS 11 (64-BIT) · SHADER MODEL 6.0
        </text>
        {/* Minimum Card */}
        <rect x="32" y="64" width="364" height="170" rx="6" fill="#121723" stroke="#334155" />
        <text x="52" y="94" fill="#94a3b8" fontSize="12" fontWeight="700">MINIMUM TIER (OFFICIAL STEAM LISTING)</text>
        <text x="52" y="124" fill="#f8fafc" fontSize="15" fontWeight="700">CPU: i5-10600K / Ryzen 5 2600X</text>
        <text x="52" y="152" fill="#f8fafc" fontSize="15" fontWeight="700">GPU: GTX 1660 / RX 5700</text>
        <text x="52" y="180" fill="#f5c039" fontSize="15" fontWeight="700">RAM: 16 GB</text>
        <rect x="52" y="196" width="160" height="14" rx="3" fill="#f5c039" />
        <rect x="212" y="196" width="160" height="14" rx="3" fill="#1e293b" />
        {/* Recommended Card */}
        <rect x="424" y="64" width="364" height="170" rx="6" fill="#121723" stroke="#69c7a0" />
        <text x="444" y="94" fill="#69c7a0" fontSize="12" fontWeight="700">RECOMMENDED TIER (OFFICIAL STEAM LISTING)</text>
        <text x="444" y="124" fill="#f8fafc" fontSize="15" fontWeight="700">CPU: i7-12700 / Ryzen 5 7600X</text>
        <text x="444" y="152" fill="#f8fafc" fontSize="15" fontWeight="700">GPU: RTX 3060 Ti / RX 9060 (8GB)</text>
        <text x="444" y="180" fill="#69c7a0" fontSize="15" fontWeight="700">RAM: 32 GB</text>
        <rect x="444" y="196" width="320" height="14" rx="3" fill="#69c7a0" />
        {/* Storage Bar */}
        <text x="32" y="268" fill="#cbd5e1" fontSize="13" fontWeight="700">
          STORAGE FOOTPRINT: 125 GB REQUIRED (OFFICIAL STEAM LISTING)
        </text>
        <rect x="32" y="280" width="752" height="22" rx="4" fill="#b21f2d" />
        <text x="44" y="295" fill="#ffffff" fontSize="12" fontWeight="700">125 GB available space (no official breakdown published)</text>
      </svg>
    ),
  },

  "dawn-of-war-4-best-pc-settings-fps-stutter-fix": {
    kicker: "PERFORMANCE SYNTHESIS CHART // REPORTED IMPACT BY SETTING (NOT BENCHMARKED)",
    caption:
      "Illustrative synthesis of cited reporting on which settings most affect FPS and frame pacing. Bar lengths are editorial estimates, not measurements — the author has not run the game.",
    ariaLabel:
      "Illustrative synthesis chart (not benchmarked) ranking the reported FPS impact of Shadows, Effects and Particles, Environment Clutter, Post-Processing, and Textures in Dawn of War 4.",
    svg: (
      <svg viewBox="0 0 820 320" width="100%" height="auto" role="img">
        <rect width="820" height="320" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="42" fill="#f5c039" fontSize="13" fontWeight="700" letterSpacing="1.5">
          REPORTED IMPACT ORDER (SYNTHESIS, NOT MEASURED)
        </text>
        {[
          { label: "Shadow Quality (Extreme → Medium)", pct: 86, tag: "HIGHEST GAIN", color: "#69c7a0" },
          { label: "Effects & Particles (High → Medium)", pct: 74, tag: "STOPS BATTLE SPIKES", color: "#69c7a0" },
          { label: "External FPS Cap (Uncapped → Locked)", pct: 68, tag: "FIXES PAN STUTTER", color: "#f5c039" },
          { label: "Environment Clutter (High → Medium)", pct: 48, tag: "MODERATE GAIN", color: "#f5c039" },
          { label: "Post-Processing (High → Low)", pct: 34, tag: "CLEANER VISUALS", color: "#94a3b8" },
          { label: "Texture Quality (Keep High on 8GB+)", pct: 12, tag: "VRAM ONLY · KEEP HIGH", color: "#475569" },
        ].map((row, idx) => {
          const y = 76 + idx * 38;
          return (
            <g key={row.label}>
              <text x="32" y={y + 15} fill="#e2e8f0" fontSize="13" fontWeight="600">
                {row.label}
              </text>
              <rect x="330" y={y} width="330" height="20" rx="4" fill="#161c2a" />
              <rect x="330" y={y} width={Math.round(3.3 * row.pct)} height="20" rx="4" fill={row.color} />
              <text x="674" y={y + 14} fill={row.color} fontSize="11" fontWeight="700">
                {row.tag}
              </text>
            </g>
          );
        })}
      </svg>
    ),
  },

  "dawn-of-war-4-factions-compared": {
    kicker: "DOCTRINE COMPARISON MATRIX // 4 LAUNCH ARMIES (EDITORIAL SYNTHESIS)",
    caption:
      "Editorial synthesis of the confirmed faction doctrines — bar lengths are this archive's interpretation, not measured stats or hands-on findings.",
    ariaLabel:
      "Visual comparison chart of Dawn of War 4 launch factions comparing Beginner Friendliness, Early Aggression, Late-Game Power, and Base Complexity.",
    svg: (
      <svg viewBox="0 0 820 340" width="100%" height="auto" role="img">
        <rect width="820" height="340" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="40" fill="#f5c039" fontSize="13" fontWeight="700" letterSpacing="1.5">
          4 LAUNCH FACTIONS · PLAYSTYLE SYNTHESIS (NOT MEASURED)
        </text>
        {[
          { name: "Space Marines", color: "#b21f2d", role: "Beginner Friendly · Elite Squads", bars: [92, 68, 76] },
          { name: "Orks", color: "#8c9b3d", role: "Early Aggression · Waaagh! Momentum", bars: [72, 95, 65] },
          { name: "Necrons", color: "#69c7a0", role: "Late-Game Attrition · Reanimation", bars: [55, 48, 96] },
          { name: "Adeptus Mechanicus", color: "#d45a42", role: "Noosphere Network · High Skill Ceiling", bars: [42, 62, 88] },
        ].map((f, idx) => {
          const x = 32 + idx * 194;
          return (
            <g key={f.name}>
              <rect x={x} y="62" width="178" height="248" rx="6" fill="#121723" stroke={f.color} />
              <text x={x + 14} y="90" fill="#ffffff" fontSize="15" fontWeight="700">{f.name}</text>
              <text x={x + 14} y="109" fill="#94a3b8" fontSize="10">{f.role}</text>

              <text x={x + 14} y="142" fill="#cbd5e1" fontSize="11">Beginner Ease</text>
              <rect x={x + 14} y="149" width="150" height="10" rx="3" fill="#1e293b" />
              <rect x={x + 14} y="149" width={Math.round(1.5 * f.bars[0])} height="10" rx="3" fill={f.color} />

              <text x={x + 14} y="192" fill="#cbd5e1" fontSize="11">Early Aggression</text>
              <rect x={x + 14} y="199" width="150" height="10" rx="3" fill="#1e293b" />
              <rect x={x + 14} y="199" width={Math.round(1.5 * f.bars[1])} height="10" rx="3" fill={f.color} />

              <text x={x + 14} y="242" fill="#cbd5e1" fontSize="11">Late-Game Ceiling</text>
              <rect x={x + 14} y="249" width="150" height="10" rx="3" fill="#1e293b" />
              <rect x={x + 14} y="249" width={Math.round(1.5 * f.bars[2])} height="10" rx="3" fill={f.color} />
            </g>
          );
        })}
      </svg>
    ),
  },

  "dawn-of-war-4-adeptus-mechanicus-faction-guide": {
    kicker: "ILLUSTRATIVE SCHEMATIC // EDITORIAL SYNTHESIS, NOT IN-GAME UI",
    caption:
      "Illustrative diagram (archive synthesis, generic node labels — not official structure names or in-game UI): linked Adeptus Mechanicus structures form a Noosphere grid that official material says can reduce production costs and strengthen turrets.",
    ariaLabel:
      "Schematic diagram of the Adeptus Mechanicus Noosphere Network connecting a central Power Node to linked Manufactorums and overcharged perimeter turrets.",
    svg: (
      <svg viewBox="0 0 820 310" width="100%" height="auto" role="img">
        <rect width="820" height="310" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="40" fill="#d45a42" fontSize="13" fontWeight="700" letterSpacing="1.5">
          ADEPTUS MECHANICUS · NOOSPHERE LINKED INFRASTRUCTURE MODEL
        </text>
        {/* Connection lines */}
        <line x1="210" y1="165" x2="410" y2="165" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" />
        <line x1="410" y1="165" x2="620" y2="108" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" />
        <line x1="410" y1="165" x2="620" y2="225" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 4" />
        {/* Aura circle */}
        <circle cx="410" cy="165" r="88" fill="rgba(56,189,248,0.06)" stroke="#38bdf8" strokeOpacity="0.35" />
        {/* Left Node */}
        <rect x="44" y="122" width="170" height="86" rx="6" fill="#121723" stroke="#d45a42" />
        <text x="60" y="152" fill="#f5c039" fontSize="11" fontWeight="700">01 // POWER CORE</text>
        <text x="60" y="175" fill="#ffffff" fontSize="15" fontWeight="700">Power Structure</text>
        <text x="60" y="195" fill="#94a3b8" fontSize="11">Initializes Noosphere Aura</text>
        {/* Center Node */}
        <rect x="325" y="122" width="170" height="86" rx="6" fill="#121723" stroke="#38bdf8" />
        <text x="341" y="152" fill="#38bdf8" fontSize="11" fontWeight="700">02 // LINKED HUB</text>
        <text x="341" y="175" fill="#ffffff" fontSize="15" fontWeight="700">Manufactorum</text>
        <text x="341" y="195" fill="#69c7a0" fontSize="11">Lower Unit Production Cost</text>
        {/* Right Top Node */}
        <rect x="590" y="68" width="194" height="78" rx="6" fill="#121723" stroke="#69c7a0" />
        <text x="606" y="96" fill="#69c7a0" fontSize="11" fontWeight="700">03 // DEFENSE NODE</text>
        <text x="606" y="118" fill="#ffffff" fontSize="14" fontWeight="700">Overcharged Turrets</text>
        <text x="606" y="135" fill="#94a3b8" fontSize="11">Stronger Choke-Point Fire</text>
        {/* Right Bottom Node */}
        <rect x="590" y="186" width="194" height="78" rx="6" fill="#121723" stroke="#f5c039" />
        <text x="606" y="214" fill="#f5c039" fontSize="11" fontWeight="700">04 // EXPANSION NODE</text>
        <text x="606" y="236" fill="#ffffff" fontSize="14" fontWeight="700">Forward Linked Structure</text>
        <text x="606" y="253" fill="#94a3b8" fontSize="11">Extends Grid to Map Nodes</text>
      </svg>
    ),
  },

  "dawn-of-war-4-release-date-editions-early-access": {
    kicker: "EDITION COMPARISON VISUAL // STANDARD VS. COMMANDER",
    caption:
      "Side-by-side breakdown of what is included in the $59.99 Standard Edition versus the $89.99 Commander Edition.",
    ariaLabel:
      "Comparison graphic showing Standard Edition at $59.99 with base game and 4 launch factions versus Commander Edition at $89.99 adding Blood Ravens Story Prologue, Aftermath expansion, and soundtrack.",
    svg: (
      <svg viewBox="0 0 820 300" width="100%" height="auto" role="img">
        <rect width="820" height="300" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="40" fill="#f5c039" fontSize="13" fontWeight="700" letterSpacing="1.5">
          STANDARD ($59.99) VS. COMMANDER EDITION ($89.99) · CONTENT MAP
        </text>
        <rect x="32" y="64" width="364" height="206" rx="6" fill="#121723" stroke="#475569" />
        <text x="52" y="96" fill="#ffffff" fontSize="18" fontWeight="700">Standard Edition — $59.99</text>
        <text x="52" y="130" fill="#69c7a0" fontSize="13">✓ Full Base Game (70+ Missions, Solo &amp; Co-op)</text>
        <text x="52" y="158" fill="#69c7a0" fontSize="13">✓ All 4 Launch Factions + Skirmish + MP + Last Stand</text>
        <text x="52" y="186" fill="#69c7a0" fontSize="13">✓ Free 2027 Operations &amp; Crusade Mode</text>
        <text x="52" y="218" fill="#64748b" fontSize="13">✕ Blood Ravens Story Prologue / Aftermath DLC</text>
        <text x="52" y="246" fill="#94a3b8" fontSize="12" fontWeight="700">BEST FOR: Most players starting on launch day</text>

        <rect x="424" y="64" width="364" height="206" rx="6" fill="#121723" stroke="#f5c039" />
        <text x="444" y="96" fill="#f5c039" fontSize="18" fontWeight="700">Commander Edition — $89.99</text>
        <text x="444" y="130" fill="#69c7a0" fontSize="13">✓ Everything in Standard Edition</text>
        <text x="444" y="158" fill="#f5c039" fontSize="13">★ Blood Ravens Story Prologue</text>
        <text x="444" y="186" fill="#f5c039" fontSize="13">★ 2027 Aftermath Campaign Expansion + New Faction</text>
        <text x="444" y="214" fill="#f5c039" fontSize="13">★ Digital Soundtrack + Year One Bundle</text>
        <text x="444" y="246" fill="#cbd5e1" fontSize="12" fontWeight="700">BEST FOR: Fans planning to buy both 2027 DLCs</text>
      </svg>
    ),
  },

  "dawn-of-war-4-patch-notes-hotfix-1-0-3": {
    kicker: "LAUNCH PATCH TIMELINE // DEC 1 → DEC 3 STEAM UPDATES",
    caption:
      "Summary timeline of Hotfix 1.0.3 (Dec 1) and the official Day 1 Patch (Dec 3) deployed on Steam.",
    ariaLabel:
      "Timeline graphic showing Hotfix 1.0.3 on December 1 enabling Steam Cloud Saves and stability fixes followed by the December 3 Day 1 Patch adding Army Painter pause, 32:9 ultrawide support, and Last Stand loadout fixes.",
    svg: (
      <svg viewBox="0 0 820 290" width="100%" height="auto" role="img">
        <rect width="820" height="290" rx="8" fill="#0b0e15" stroke="#262c3a" />
        <text x="32" y="40" fill="#f5c039" fontSize="13" fontWeight="700" letterSpacing="1.5">
          OFFICIAL LAUNCH PATCH TIMELINE · STEAM BUILD HISTORY
        </text>
        <line x1="396" y1="160" x2="424" y2="160" stroke="#f5c039" strokeWidth="3" />
        {/* Hotfix 1.0.3 */}
        <rect x="32" y="64" width="364" height="196" rx="6" fill="#121723" stroke="#38bdf8" />
        <text x="52" y="92" fill="#38bdf8" fontSize="12" fontWeight="700">DEC 1, 2026 // HOTFIX 1.0.3</text>
        <text x="52" y="122" fill="#ffffff" fontSize="15" fontWeight="700">Cloud Saves &amp; Online Stability</text>
        <text x="52" y="152" fill="#cbd5e1" fontSize="13">• Steam Cloud Saves enabled</text>
        <text x="52" y="178" fill="#cbd5e1" fontSize="13">• Last Stand stability &amp; connection fixes</text>
        <text x="52" y="204" fill="#cbd5e1" fontSize="13">• Multiplayer lobby performance upgrade</text>
        <text x="52" y="230" fill="#cbd5e1" fontSize="13">• General backend server stability</text>
        {/* Day 1 Patch */}
        <rect x="424" y="64" width="364" height="196" rx="6" fill="#121723" stroke="#69c7a0" />
        <text x="444" y="92" fill="#69c7a0" fontSize="12" fontWeight="700">DEC 3, 2026 // OFFICIAL DAY 1 PATCH</text>
        <text x="444" y="122" fill="#ffffff" fontSize="15" fontWeight="700">QOL, Ultrawide &amp; Combat Fixes</text>
        <text x="444" y="152" fill="#cbd5e1" fontSize="13">• Army Painter idle animation pause toggle</text>
        <text x="444" y="178" fill="#cbd5e1" fontSize="13">• Experimental 32:9 ultrawide + 100%+ volume</text>
        <text x="444" y="204" fill="#cbd5e1" fontSize="13">• Last Stand loadout &amp; Space Marine deploy fix</text>
        <text x="444" y="230" fill="#cbd5e1" fontSize="13">• Terminator/Meganobz 0 HP &amp; offline UI fixes</text>
      </svg>
    ),
  },
};

type ScreenshotConfig = {
  src: string;
  alt: string;
  caption: string;
};

export const ARTICLE_SCREENSHOTS: Record<string, ScreenshotConfig> = {
  "dawn-of-war-4-space-marines-faction-guide": {
    src: "/images/dow4/screen-1.jpg",
    alt: "Blood Ravens Space Marines advancing with an Invictor Tactical Warsuit and Repulsor Executioner tanks in Dawn of War IV",
    caption: "Blood Ravens Intercessors, Invictor Tactical Warsuit, and Repulsor Executioner armor advancing on Kronus. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-orks-faction-guide": {
    src: "/images/dow4/screen-2.jpg",
    alt: "Ork Gorkanaut super-heavy walker, Deff Dread, and Boyz charging in Dawn of War IV",
    caption: "Ork Gorkanaut, Deff Dread, and Boyz pushing out of a fortified Ork outpost. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-build-orders-all-factions": {
    src: "/images/dow4/screen-3.jpg",
    alt: "Top-down RTS battlefield in Dawn of War IV showing Space Marines Repulsors engaging Necron Canoptek Doomstalkers and Power Matrix structures",
    caption: "Official screenshot of a top-down RTS clash: Space Marine Repulsors and Dreadnought pressing Necron Doomstalkers and Power Matrix pylons. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-necrons-faction-guide": {
    src: "/images/dow4/screen-4.jpg",
    alt: "Necron Chronomancer Thothmek, Lychguard, Power Matrix pylon, and Monolith in Dawn of War IV",
    caption: "Chronomancer Thothmek, Necron Lychguard, Power Matrix pylon, and towering Monolith on Kronus. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-beginners-guide-campaign-combat-tips": {
    src: "/images/dow4/screen-5.jpg",
    alt: "Dawn of War IV in-game Army Painter interface customizing a Space Marine Bladeguard Veteran",
    caption: "In-game Army Painter interface displaying Campaign, Crusade, Skirmish, Last Stand, Multiplayer, and custom Bladeguard Veteran heraldry. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-base-building-guide": {
    src: "/images/dow4/screen-6.jpg",
    alt: "Space Marine Drop Pods deploying Blood Ravens into melee combat against Ork Boyz in Dawn of War IV",
    caption: "Blood Ravens Drop Pods reinforcing frontline squads against charging Ork Boyz and Squig riders. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-tier-list-factions-units": {
    src: "/images/dow4/screen-1.jpg",
    alt: "Official Dawn of War IV screenshot of Space Marines with an Invictor Warsuit and Repulsor Executioner tanks",
    caption: "Invictor Warsuit and Repulsor Executioner tanks backed by Intercessors — units this archive's synthesis rates S-Tier on a Patch 1.0 baseline (Patch 2, December 17, rebalanced Ork and Walker units). Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-multiplayer-modes-guide": {
    src: "/images/dow4/screen-3.jpg",
    alt: "Large-scale Dawn of War IV multiplayer skirmish between Space Marines and Necrons",
    caption: "Large-scale multiplayer engagement on Kronus featuring armored vehicles, walkers, and line infantry. Image credit: KING Art Games / Deep Silver (Steam).",
  },
  "dawn-of-war-4-campaign-order-missions-guide": {
    src: "/images/dow4/screen-6.jpg",
    alt: "Dawn of War IV Kronus campaign battle between Blood Ravens and Orks",
    caption: "Blood Ravens clashing with Ork warbands during the Kronus planetary campaign. Image credit: KING Art Games / Deep Silver (Steam).",
  },
};

export function BlogVisual({ slug }: { slug: string }) {
  const visual = VISUALS[slug];
  const screenshot = ARTICLE_SCREENSHOTS[slug];
  if (!visual && !screenshot) {
    return null;
  }

  return (
    <>
      {screenshot && (
        <figure
          className="record-block"
          style={{ margin: "0 0 28px", padding: "18px" }}
        >
          <img
            src={screenshot.src}
            alt={screenshot.alt}
            width={1920}
            height={1080}
            loading="eager"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "6px",
              display: "block",
              border: "1px solid var(--border-dim)",
            }}
          />
          <figcaption
            style={{
              marginTop: "10px",
              fontSize: "13px",
              color: "var(--ink-muted)",
              lineHeight: 1.5,
            }}
          >
            {screenshot.caption}
          </figcaption>
        </figure>
      )}
      {visual && (
        <figure
          className="record-block"
          aria-label={visual.ariaLabel}
          style={{ margin: "0 0 28px", padding: "24px" }}
        >
          <p className="kicker" style={{ marginBottom: "14px" }}>
            {visual.kicker}
          </p>
          <div style={{ width: "100%", overflowX: "auto" }}>{visual.svg}</div>
          <figcaption
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: "var(--ink-muted)",
              lineHeight: 1.5,
            }}
          >
            {visual.caption}
          </figcaption>
        </figure>
      )}
    </>
  );
}
