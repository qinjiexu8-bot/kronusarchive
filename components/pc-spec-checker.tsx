"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type CpuTier = "below" | "min" | "mid" | "rec" | "high";
type GpuTier = "igpu" | "below" | "min" | "mid" | "rec" | "high";
type RamTier = "8" | "16" | "32";
type StorageTier = "hdd" | "sata" | "nvme";
type OsTier = "win11" | "win10" | "linux";
type ResTier = "1080p" | "1440p" | "ultrawide";

const CPU_SCORE: Record<CpuTier, number> = {
  below: 0,
  min: 1,
  mid: 2,
  rec: 3,
  high: 4,
};

const GPU_SCORE: Record<GpuTier, number> = {
  igpu: 0,
  below: 0,
  min: 1,
  mid: 2,
  rec: 3,
  high: 4,
};

export function PcSpecChecker() {
  const [cpu, setCpu] = useState<CpuTier>("mid");
  const [gpu, setGpu] = useState<GpuTier>("mid");
  const [ram, setRam] = useState<RamTier>("16");
  const [storage, setStorage] = useState<StorageTier>("nvme");
  const [os, setOs] = useState<OsTier>("win11");
  const [res, setRes] = useState<ResTier>("1080p");

  const result = useMemo(() => {
    const cpuScore = CPU_SCORE[cpu];
    const gpuScore = GPU_SCORE[gpu];
    const ramScore = ram === "32" ? 3 : ram === "16" ? 1 : 0;

    const warnings: string[] = [];
    if (ram === "8") {
      warnings.push(
        "8 GB RAM is below the official 16 GB minimum. Expect heavy paging stutters or crashes in large battles—upgrading to 16–32 GB is strongly advised."
      );
    } else if (ram === "16") {
      warnings.push(
        "16 GB RAM meets the official minimum (32 GB recommended). Close browsers and overlays during 3v3/4v4 skirmishes or late-game Last Stand waves."
      );
    }

    if (storage === "hdd") {
      warnings.push(
        "Mechanical HDD selected: Dawn of War IV needs 125 GB of storage. An SSD is the safer install target for loading times; this archive has not benchmarked HDD performance."
      );
    }

    if (os === "win10") {
      warnings.push(
        "Steam officially lists Windows 11 (64-bit) for both tiers. While Windows 10 compatibility is reported by players, keep GPU drivers current and verify DirectX 12 / Shader Model 6.0 support."
      );
    } else if (os === "linux") {
      warnings.push(
        "Valve lists Dawn of War IV as SteamOS Unsupported out of the box. Player reports describe Linux Proton working with minor shader-compilation hitches; this archive has not tested it."
      );
    }

    if (res === "ultrawide") {
      warnings.push(
        "Make sure the December 3 Day 1 Patch is installed—it added experimental 32:9 ultrawide monitor support."
      );
    }

    const minCore = Math.min(cpuScore, gpuScore, ram === "8" ? 0 : 2);
    let tier: "optimal" | "playable" | "minimum" | "upgrade";
    let headline: string;
    let badgeColor: string;
    let expectedFps: string;

    if (minCore === 0 || gpu === "igpu") {
      tier = "upgrade";
      headline = "Below Official Minimum — Upgrade or Heavy Tweaks Required";
      badgeColor = "var(--accent-red)";
      expectedFps = "Sub-30 FPS / unstable in large fights";
    } else if (
      cpuScore >= 3 &&
      gpuScore >= 3 &&
      ram === "32" &&
      storage !== "hdd" &&
      (res === "1080p" || (res === "1440p" && gpuScore >= 3) || (res === "ultrawide" && gpuScore === 4))
    ) {
      tier = "optimal";
      headline = "Recommended Tier — Smooth High-Detail Performance";
      badgeColor = "#69c7a0";
      expectedFps = res === "1080p" ? "90–144 FPS (High/Custom)" : "60–100 FPS (High/Custom)";
    } else if (cpuScore >= 2 && gpuScore >= 2 && ramScore >= 1) {
      tier = "playable";
      headline = "Solid Playable Tier — Use Balanced Custom Settings";
      badgeColor = "var(--accent-gold)";
      expectedFps = res === "1080p" ? "60–90 FPS (Medium-High)" : "45–70 FPS (Medium)";
    } else {
      tier = "minimum";
      headline = "Official Minimum Tier — Stick to 1080p Low-Medium";
      badgeColor = "#f59e0b";
      expectedFps = "35–55 FPS (1080p Low-Medium)";
    }

    const settings = {
      displayMode: "Exclusive Fullscreen",
      preset: tier === "optimal" ? "High (Custom)" : tier === "playable" ? "Medium-High (Custom)" : "Low-Medium (Custom)",
      shadows: tier === "optimal" ? "High" : tier === "playable" ? "Medium" : "Low",
      particles: tier === "optimal" ? "Medium-High" : "Medium",
      textures: gpuScore >= 2 ? "High" : "Medium",
      postProcessing: "Low (Cleaner tactical visibility)",
      fpsCap: tier === "optimal" ? "Cap at Monitor Refresh (120/144 FPS)" : "Cap at 60 FPS in GPU Driver",
    };

    return { tier, headline, badgeColor, expectedFps, warnings, settings };
  }, [cpu, gpu, ram, storage, os, res]);

  return (
    <div style={{ display: "grid", gap: "28px" }}>
      <div
        className="record-block"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">Processor (CPU)</span>
          <select
            value={cpu}
            onChange={(e) => setCpu(e.target.value as CpuTier)}
            style={selectStyle}
          >
            <option value="below">Older 4-Core / Below i5-10600K or R5 2600X</option>
            <option value="min">Minimum: Intel i5-10600K / AMD Ryzen 5 2600X</option>
            <option value="mid">Mid-Range: Intel i5-12400 / AMD Ryzen 5 5600X</option>
            <option value="rec">Recommended: Intel i7-12700 / AMD Ryzen 5 7600X</option>
            <option value="high">High-End: Ryzen 7 7800X3D / 9800X3D / Intel i7-14700K+</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">Graphics Card (GPU)</span>
          <select
            value={gpu}
            onChange={(e) => setGpu(e.target.value as GpuTier)}
            style={selectStyle}
          >
            <option value="igpu">Integrated Graphics (Intel Iris / Radeon iGPU)</option>
            <option value="below">Below Min: GTX 1060 / RX 580 or older</option>
            <option value="min">Minimum: GTX 1660 / AMD RX 5700</option>
            <option value="mid">Mid-Range: RTX 2060 / RTX 3060 / RX 6600 XT</option>
            <option value="rec">Recommended: RTX 3060 Ti / RX 9060 (8GB) / RTX 4060 Ti</option>
            <option value="high">High-End: RTX 4070+ / RTX 5070+ / RX 7800 XT+</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">System Memory (RAM)</span>
          <select
            value={ram}
            onChange={(e) => setRam(e.target.value as RamTier)}
            style={selectStyle}
          >
            <option value="8">8 GB RAM (Below Official Min)</option>
            <option value="16">16 GB RAM (Official Minimum)</option>
            <option value="32">32 GB+ RAM (Official Recommended)</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">Storage Drive (125 GB Needed)</span>
          <select
            value={storage}
            onChange={(e) => setStorage(e.target.value as StorageTier)}
            style={selectStyle}
          >
            <option value="nvme">NVMe M.2 SSD (Best for 125 GB streaming)</option>
            <option value="sata">SATA SSD</option>
            <option value="hdd">Mechanical HDD</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">Operating System</span>
          <select
            value={os}
            onChange={(e) => setOs(e.target.value as OsTier)}
            style={selectStyle}
          >
            <option value="win11">Windows 11 (64-bit — Official Target)</option>
            <option value="win10">Windows 10 (64-bit)</option>
            <option value="linux">Linux / SteamOS (Proton)</option>
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span className="kicker">Target Resolution</span>
          <select
            value={res}
            onChange={(e) => setRes(e.target.value as ResTier)}
            style={selectStyle}
          >
            <option value="1080p">1080p (1920×1080)</option>
            <option value="1440p">1440p (2560×1440)</option>
            <option value="ultrawide">4K / 32:9 Ultrawide (Day 1 Patch)</option>
          </select>
        </label>
      </div>

      <article
        className="record-block"
        style={{ borderLeft: `4px solid ${result.badgeColor}` }}
      >
        <p className="kicker" style={{ color: result.badgeColor }}>
          DIAGNOSTIC RESULT // OFFICIAL STEAM SPEC CHECK
        </p>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "30px",
            textTransform: "uppercase",
            margin: "8px 0 12px",
          }}
        >
          {result.headline}
        </h2>
        <p style={{ color: "var(--ink-muted)", fontSize: "16px", marginBottom: "20px" }}>
          Estimated planning band (synthesis from the official spec tiers, not a measured benchmark — the author has not run the game): <strong style={{ color: "var(--ink)" }}>{result.expectedFps}</strong>
        </p>

        {result.warnings.length > 0 && (
          <div className="official-notice-box" style={{ marginBottom: "24px" }}>
            <strong>Key Hardware Notes for Your Rig:</strong>
            <ul style={{ margin: "10px 0 0", paddingLeft: "20px" }}>
              {result.warnings.map((w) => (
                <li key={w} style={{ marginBottom: "6px" }}>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        )}

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "22px",
            textTransform: "uppercase",
            color: "var(--accent-gold)",
            marginBottom: "12px",
          }}
        >
          Suggested Starting Graphics Settings (Synthesis)
        </h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Setting</th>
              <th>Suggested starting point</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Display Mode</strong></td>
              <td>{result.settings.displayMode}</td>
            </tr>
            <tr>
              <td><strong>Overall Preset</strong></td>
              <td>{result.settings.preset}</td>
            </tr>
            <tr>
              <td><strong>Shadow Quality</strong></td>
              <td>{result.settings.shadows}</td>
            </tr>
            <tr>
              <td><strong>Effects / Particles</strong></td>
              <td>{result.settings.particles}</td>
            </tr>
            <tr>
              <td><strong>Texture Quality</strong></td>
              <td>{result.settings.textures}</td>
            </tr>
            <tr>
              <td><strong>Post-Processing</strong></td>
              <td>{result.settings.postProcessing}</td>
            </tr>
            <tr>
              <td><strong>Frame Rate Cap</strong></td>
              <td>{result.settings.fpsCap}</td>
            </tr>
          </tbody>
        </table>

        <div className="hero-actions" style={{ marginTop: "24px" }}>
          <Link
            href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix"
            className="button button-primary"
          >
            Full Stutter &amp; FPS Fix Guide ↗
          </Link>
          <Link
            href="/blog/dawn-of-war-4-system-requirements-speculations"
            className="button button-quiet"
          >
            Official 125 GB Spec Table
          </Link>
        </div>
      </article>
    </div>
  );
}

const selectStyle: React.CSSProperties = {
  background: "rgba(10, 12, 18, 0.9)",
  color: "var(--ink)",
  border: "1px solid var(--border-bright)",
  padding: "12px 14px",
  fontSize: "14px",
  borderRadius: "4px",
  width: "100%",
};
