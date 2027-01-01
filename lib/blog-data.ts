export type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  shortTitle: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  author: string;
  category: "System Specs" | "Faction Mechanics" | "Campaign & Co-op" | "Pre-order & Editions";
  readTime: string;
  keywords: string[];
  officialStatus?: string;
  indexable?: boolean;
  sources?: { label: string; publisher: string; href: string }[];
  faqs?: { question: string; answer: string }[];
  contentHtml: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "dawn-of-war-4-system-requirements-speculations",
    title: "Dawn of War 4 System Requirements: Official PC Specs & 125 GB Storage",
    seoTitle: "Dawn of War 4 PC Specs: 125 GB Size, Min & Recommended",
    shortTitle: "Dawn of War 4 Official PC System Requirements",
    excerpt: "Official Dawn of War 4 PC system requirements & 125 GB file size: Windows 11 64-bit, 16 GB min / 32 GB recommended RAM, GTX 1660 to RTX 3060 Ti + free PC Spec Checker.",
    datePublished: "2026-08-01",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "System Specs",
    readTime: "8 min read",
    keywords: [
      "Dawn of War 4 system requirements",
      "Dawn of War IV official PC specs",
      "Dawn of War 4 download size 125GB",
      "Dawn of War 4 32GB RAM",
    ],
    officialStatus: "Publisher Confirmed: Official Steam PC Specs Live",
    sources: [
      { label: "Dawn of War IV Steam listing (Official PC Requirements)", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
      { label: "Dawn of War IV official FAQ", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Release date update and optimization note", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/release-date-update" },
    ],
    faqs: [
      { question: "What are the official Dawn of War 4 minimum PC requirements?", answer: "The official Steam minimum requirements are Windows 11 (64-bit), an Intel Core i5-10600K or AMD Ryzen 5 2600X, 16 GB RAM, an NVIDIA GeForce GTX 1660 or AMD Radeon RX 5700, Shader Model 6.0 support, and 125 GB of available storage space." },
      { question: "What are the official Dawn of War 4 recommended PC specs?", answer: "The official recommended specs are Windows 11 (64-bit), an Intel Core i7-12700 or AMD Ryzen 5 7600X, 32 GB RAM, an NVIDIA GeForce RTX 3060 Ti or AMD Radeon RX 9060 (8GB), and 125 GB of available storage." },
      { question: "Why does Dawn of War 4 need 125 GB of storage?", answer: "The 125 GB requirement covers roughly 100 GB for the base game installation plus headroom for high-resolution cinematics across all four faction campaigns, patches, and upcoming updates." },
      { question: "Does Dawn of War 4 really require 32 GB of RAM?", answer: "Minimum RAM is 16 GB, which is sufficient to run the game. The 32 GB recommended specification provides headroom for large late-game RTS battles, 4v4 multiplayer matches, and background applications." },
      { question: "Will Dawn of War 4 work on Windows 10?", answer: "Steam officially lists Windows 11 (64-bit) for both minimum and recommended tiers. While players have noted Windows 10 compatibility, Windows 11 is the officially supported target OS for troubleshooting and patches." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Official PC Specs &amp; 125 GB File Size (Updated Jan 1, 2027):</strong> <em>Dawn of War IV</em> is out now on Steam. It targets <strong>Windows 11 (64-bit)</strong>, requires <strong>125 GB of storage</strong>, starts at <strong>16 GB RAM / GTX 1660</strong>, and recommends <strong>32 GB RAM / RTX 3060 Ti</strong>. Want an instant verdict for your rig? Use our <a href="/tools/pc-spec-checker">interactive Dawn of War 4 PC Spec Checker →</a></div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#official-specs">official specs table</a> · <a href="#key-takeaways">what stands out</a> · <a href="#upgrade-advice">can your PC run it</a> · <a href="#storage-size">125 GB storage &amp; download</a> · <a href="#pc-checklist">install checklist</a></nav>

<h2 id="official-specs">Official Dawn of War 4 PC System Requirements</h2>
<p>The table below reflects the official specifications listed on the <a href="https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/">Dawn of War IV Steam store page</a> first published ahead of the December 3, 2026 launch and still current as of January 1, 2027. If you bookmarked this page when it carried pre-launch editorial estimates, those placeholder rows were replaced with the publisher-confirmed hardware tiers.</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Hardware Component</th>
      <th>Official Minimum</th>
      <th>Official Recommended</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Operating System</strong></td>
      <td>Windows 11 (64-bit)</td>
      <td>Windows 11 (64-bit)</td>
    </tr>
    <tr>
      <td><strong>Processor (CPU)</strong></td>
      <td>Intel Core i5-10600K / AMD Ryzen 5 2600X</td>
      <td>Intel Core i7-12700 / AMD Ryzen 5 7600X</td>
    </tr>
    <tr>
      <td><strong>Memory (RAM)</strong></td>
      <td>16 GB RAM</td>
      <td>32 GB RAM</td>
    </tr>
    <tr>
      <td><strong>Graphics Card (GPU)</strong></td>
      <td>NVIDIA GeForce GTX 1660 / AMD Radeon RX 5700</td>
      <td>NVIDIA GeForce RTX 3060 Ti / AMD Radeon RX 9060 (8GB)</td>
    </tr>
    <tr>
      <td><strong>DirectX / Shader Model</strong></td>
      <td>Shader Model 6.0 (DirectX 12)</td>
      <td>Shader Model 6.0 (DirectX 12)</td>
    </tr>
    <tr>
      <td><strong>Storage</strong></td>
      <td>125 GB available space</td>
      <td>125 GB available space (SSD recommended)</td>
    </tr>
  </tbody>
</table>

<h2 id="key-takeaways">Three Big Takeaways From the Official Specs</h2>
<p>Compared to our earlier October benchmark estimates (which assumed 8–16 GB RAM and 60–80 GB of disk space), the final Steam listing is noticeably heavier on memory, storage, and CPU threading:</p>
<ul>
  <li><strong>125 GB Storage Footprint:</strong> This is significantly larger than older RTS titles. The allocation accounts for four distinct faction campaigns (70+ missions), high-resolution cinematics, Sync Kill animation assets, and patch headroom.</li>
  <li><strong>32 GB Recommended RAM:</strong> While 16 GB meets the minimum floor, large-scale engagements featuring <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks hordes</a>, <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons late-game armies</a>, and multi-player skirmishes benefit heavily from 32 GB to prevent paging stutter.</li>
  <li><strong>Windows 11 Official Target:</strong> Both minimum and recommended rows specify Windows 11 (64-bit). Although players have reported Windows 10 compatibility, official support and driver optimization focus on Windows 11.</li>
</ul>

<h2 id="upgrade-advice">Can Your PC Run Dawn of War 4?</h2>
<p>Keep in mind that laptop GPUs carry lower power limits than desktop cards with matching model numbers, and large RTS battles often hit CPU limits before GPU limits.</p>
<ul>
  <li><strong>GTX 1660 / RX 5700 with 16 GB RAM:</strong> Meets the official minimum floor. Plan for 1080p at Low-to-Medium settings, dialing back shadows and physics effects during large 3v3 or 4v4 battles.</li>
  <li><strong>RTX 2060 / RTX 3060 with 16 GB RAM:</strong> Comfortably above minimum on the GPU side, though heavy late-game skirmishes may be memory- or CPU-bound if your processor is older than an i5-10600K.</li>
  <li><strong>RTX 3060 Ti / RX 9060 (8GB) with 32 GB RAM &amp; i7-12700 / Ryzen 5 7600X:</strong> Matches the official recommended tier for smooth high-detail 1080p/1440p play across both campaign and multiplayer.</li>
  <li><strong>Older 8 GB RAM or GTX 1060 Rigs:</strong> Below the official minimum specification. Upgrading system RAM to 16–32 GB and ensuring an SSD install are the highest-impact upgrade steps.</li>
  <li><strong>Steam Deck / Handheld PCs:</strong> No official Steam Deck Verified badge had been announced as of January 1, 2027; the 125 GB footprint and CPU-heavy RTS simulation keep desktop PC the primary target.</li>
</ul>

<h2 id="storage-size">125 GB Storage &amp; Download Preparation</h2>
<p><em>Dawn of War IV</em> launched on December 3, 2026 (Commander Edition advance access began November 30, after Steam preload opened on November 27), so new buyers now download the current patched build directly. Leave at least <strong>135–150 GB free on an SSD</strong> so Steam has temporary unpacking headroom during installation and future patches.</p>
<p>For the launch timeline and edition differences, check our <a href="/blog/dawn-of-war-4-release-date-editions-early-access">Dawn of War 4 editions &amp; release history guide</a>. If you are still deciding which army to play first, see our <a href="/blog/dawn-of-war-4-tier-list-factions-units">four launch factions comparison</a>.</p>

<h2 id="pc-checklist">PC Install Checklist</h2>
<ol>
  <li><strong>Clear 135+ GB on your fastest SSD:</strong> Avoid installing a 125 GB modern RTS on a mechanical HDD, which will severely slow campaign and multiplayer map loads.</li>
  <li><strong>Update GPU drivers:</strong> Install the latest NVIDIA Game Ready or AMD Adrenalin drivers before your first session.</li>
  <li><strong>Verify RAM speed &amp; capacity:</strong> If you are on 16 GB RAM, close browsers and background overlays during 4v4 multiplayer or late-game Last Stand waves.</li>
  <li><strong>Confirm DirectX 12 / Shader Model 6.0 support:</strong> Ensure Windows updates are current so required runtime libraries are already in place before installation.</li>
</ol>
`,
  },
  {
    slug: "dawn-of-war-4-release-date-editions-early-access",
    title: "Dawn of War 4 Editions Compared: Standard vs. Commander",
    seoTitle: "Dawn of War 4 Editions: Standard ($59.99) vs Commander",
    shortTitle: "Standard vs. Commander Edition Guide",
    excerpt: "Dawn of War 4 is out now on Steam. Compare Standard ($59.99) vs Commander Edition ($89.99), Blood Ravens Story Prologue, 2027 Aftermath DLC, and which to buy.",
    datePublished: "2026-08-01",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Pre-order & Editions",
    readTime: "9 min read",
    keywords: [
      "Dawn of War 4 release date",
      "Dawn of War 4 Standard vs Commander Edition",
      "Dawn of War 4 Commander Edition worth it",
      "Dawn of War 4 Commander Edition",
    ],
    officialStatus: "Out Now Globally (Dec 3) · Editions Compared (Jan 1, 2027)",
    sources: [
      { label: "Release date update", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/release-date-update" },
      { label: "Editions and DLC plans", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-s-release-date-pre-order-dlc-plans-confirmed" },
      { label: "Dawn of War IV Steam listing", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "When did Dawn of War 4 release globally?", answer: "Warhammer 40,000: Dawn of War IV unlocked globally on Steam on December 3, 2026 at 16:00 GMT (8:00 AM PT / 11:00 AM ET / 17:00 CET / 00:00 CST on December 4). It is out now." },
      { question: "How much storage do I need to install Dawn of War 4 now?", answer: "Steam requires 125 GB of available space; leave 135–150 GB free on an SSD for unpacking and patches. (Preload originally opened on November 27, 2026, ahead of launch.)" },
      { question: "Is Commander Edition early access still a reason to buy it?", answer: "No. Commander Edition buyers received 3 days of advance access starting November 30, 2026, ahead of the December 3 global release; that window has passed. The edition's remaining value is its included content, such as the Blood Ravens Story Prologue and the Aftermath expansion." },
      { question: "What is included in the Commander Edition?", answer: "It includes the base game, the Blood Ravens Story Prologue, the Aftermath campaign expansion with a new faction, digital soundtrack, and announced Year One expansion content. Its 3-day advance access ran from November 30, 2026 and no longer applies." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Out now (Updated Jan 1, 2027):</strong> <em>Dawn of War IV</em> launched worldwide on <strong>December 3, 2026 at 16:00 GMT</strong>, following Steam preload on November 27 and Commander Edition advance access from November 30. Both editions are available now; the choice between them is now about included content, not access timing.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#global-release-times">launch times (historical)</a> · <a href="#preload-guide">launch milestone history</a> · <a href="#edition-comparison">edition comparison</a> · <a href="#buying-advice">buying advice</a></nav>

<h2 id="global-release-times">1. Global Launch Times by Time Zone (December 3, 2026)</h2>
<p>
  Publisher Deep Silver and KING Art Games rolled out <em>Warhammer 40,000: Dawn of War IV</em> simultaneously worldwide on Steam on <strong>December 3, 2026 at 16:00 GMT</strong>. Because it was a simultaneous global unlock rather than a rolling midnight launch, local launch times were:
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Region / Time Zone</th>
      <th>Launch Time (Dec 3, 2026)</th>
      <th>Local Date</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>US West Coast (PST · UTC-8)</strong></td>
      <td>8:00 AM PST</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>US Mountain (MST · UTC-7)</strong></td>
      <td>9:00 AM MST</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>US Central (CST · UTC-6)</strong></td>
      <td>10:00 AM CST</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>US East Coast (EST · UTC-5)</strong></td>
      <td>11:00 AM EST</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>United Kingdom (GMT · UTC+0)</strong></td>
      <td>4:00 PM GMT (16:00)</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>Central Europe (CET · UTC+1)</strong></td>
      <td>5:00 PM CET (17:00)</td>
      <td>Thursday, Dec 3, 2026</td>
    </tr>
    <tr>
      <td><strong>China / HK / Singapore (UTC+8)</strong></td>
      <td>12:00 AM Midnight (00:00)</td>
      <td>Friday, Dec 4, 2026</td>
    </tr>
    <tr>
      <td><strong>Japan / Korea (JST / KST · UTC+9)</strong></td>
      <td>1:00 AM JST</td>
      <td>Friday, Dec 4, 2026</td>
    </tr>
    <tr>
      <td><strong>Australia East (AEDT · UTC+11)</strong></td>
      <td>3:00 AM AEDT</td>
      <td>Friday, Dec 4, 2026</td>
    </tr>
  </tbody>
</table>

<h2 id="preload-guide">2. Launch Milestone History (Preload, Advance Access, Release)</h2>
<p>
  For the record, the launch sequence ran as follows. New buyers no longer need any of these steps—both editions install the current patched build directly (125 GB of available space; ideally 135–150 GB free on an SSD).
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Milestone Date</th>
      <th>Who Gets Access</th>
      <th>What Happens</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>27 NOV 2026</strong></td>
      <td>All Steam pre-orders</td>
      <td><strong>Steam Preload Opened</strong> (125–150 GB free on SSD recommended)</td>
    </tr>
    <tr>
      <td><strong>30 NOV 2026</strong></td>
      <td>Commander Edition ($89.99 US list)</td>
      <td><strong>3-Day Advance Access</strong> opened for the full release build</td>
    </tr>
    <tr>
      <td><strong>03 DEC 2026 (16:00 GMT)</strong></td>
      <td>Standard Edition ($59.99 US list)</td>
      <td><strong>Global Windows PC Release</strong> on Steam</td>
    </tr>
    <tr>
      <td><strong>2027 · DATES TBA</strong></td>
      <td>All Game Owners / DLC Holders</td>
      <td>Year One roadmap: free operations, Crusade mode &amp; <em>Aftermath</em> expansion</td>
    </tr>
  </tbody>
</table>

<p><em>Note on the earlier schedule:</em> Dawn of War IV was originally targeted for September 17, 2026 before Deep Silver moved the launch by eleven weeks to December 3 for additional polish and optimization. The game ultimately launched on that final December 3 schedule.</p>

<h2 id="edition-comparison">3. Standard vs. Commander Edition Feature Comparison</h2>
<p>
  Both editions include the exact same base game: four launch factions (<a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a>, <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks</a>, <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons</a>, and <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus</a>), 70+ campaign missions (solo or 2-player co-op), Skirmish, competitive multiplayer, and Last Stand. US list prices below are subject to regional pricing and store discounts.
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Included Feature / Content</th>
      <th>Standard Edition ($59.99)</th>
      <th>Commander Edition ($89.99)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Full Base Game (70+ Missions)</td>
      <td>✅ Included</td>
      <td>✅ Included</td>
    </tr>
    <tr>
      <td>4 Launch Factions (Marines, Orks, Necrons, AdMech)</td>
      <td>✅ Included</td>
      <td>✅ Included</td>
    </tr>
    <tr>
      <td>Steam Preload (Nov 27, 2026 — historical)</td>
      <td>✅ Was included</td>
      <td>✅ Was included</td>
    </tr>
    <tr>
      <td>3-Day Advance Access (from Nov 30, 2026 — historical)</td>
      <td>❌ Unlocked Dec 3 (16:00 GMT)</td>
      <td>✅ Was included (from Nov 30)</td>
    </tr>
    <tr>
      <td>Blood Ravens Story Prologue</td>
      <td>❌ Not included</td>
      <td>✅ Included</td>
    </tr>
    <tr>
      <td>Aftermath campaign expansion + new faction</td>
      <td>❌ Separate premium DLC</td>
      <td><strong>✅ Included</strong></td>
    </tr>
  </tbody>
</table>

<h2 id="buying-advice">4. Buyer Recommendation</h2>
<div class="recommendation-box">
  <h3>Which Edition Should You Buy?</h3>
  <ul>
    <li><strong>Buy Standard Edition ($59.99) if:</strong> You want the full base game now and prefer to decide on 2027 DLC separately, once its dates and content are firmer.</li>
    <li><strong>Buy Commander Edition ($89.99 US list price) if:</strong> You already plan to play both the <em>Blood Ravens Story Prologue</em> and the 2027 <em>Aftermath</em> expansion—included content, not early access, is now the case for the $30 difference.</li>
  </ul>
</div>
<p>Before downloading the 125 GB Steam install, verify your hardware against the <a href="/blog/dawn-of-war-4-system-requirements-speculations">official Dawn of War 4 PC system requirements</a> (16 GB min / 32 GB recommended RAM, Windows 11 64-bit) and apply our <a href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix">best PC settings &amp; stutter fix guide</a>. You can also review our <a href="/blog/dawn-of-war-4-tier-list-factions-units">four launch factions guide</a> and <a href="/blog/dawn-of-war-4-year-one-roadmap-dlc">Year One roadmap tracker</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-factions-compared",
    title: "Dawn of War 4 Factions: Which Army Should You Pick?",
    seoTitle: "Dawn of War 4 Factions Compared",
    shortTitle: "Dawn of War 4 Factions & Army Comparison Guide",
    excerpt: "Compare all four confirmed Dawn of War 4 factions—Space Marines, Orks, Necrons, and Adeptus Mechanicus—and find the army that fits your RTS style.",
    datePublished: "2026-08-01",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "12 min read",
    keywords: ["Dawn of War 4 factions comparison", "Dawn of War 4 best faction", "Dawn of War 4 army pick guide"],
    officialStatus: "Developer Confirmed Faction Roster",
    sources: [
      { label: "Dawn of War IV official overview and FAQ", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
    ],
    faqs: [
      { question: "What factions are in Dawn of War 4?", answer: "The four confirmed launch factions are Space Marines, Orks, Necrons, and Adeptus Mechanicus. Each has its own campaign and distinct mechanics." },
      { question: "Which Dawn of War 4 faction is best for beginners?", answer: "The publisher has not issued an official difficulty ranking. Because the developers describe Space Marine structures as the most straightforward, Space Marines are the clearest starting point to watch." },
      { question: "Is there a confirmed best faction?", answer: "No official best faction exists. The game launched on December 3, 2026 and balance has already moved through several updates (most recently Patch 2 on December 17, focused on Ork and Walker rebalancing); see the patch tracker and tier synthesis for the current picture." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Space Marines are the clearest beginner choice; Orks suit aggressive expansion; Necrons reward slow territorial snowballing; and Adeptus Mechanicus offer the deepest network-based base planning. This is a playstyle recommendation, not a competitive tier list.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#faction-matrix">comparison matrix</a> · <a href="#space-marines-choice">Space Marines</a> · <a href="#orks-choice">Orks</a> · <a href="#necrons-choice">Necrons</a> · <a href="#admech-choice">Adeptus Mechanicus</a> · <a href="#faction-verdict">recommendation</a></nav>
<h2 id="faction-matrix">1. Four Launch Armies: Side-by-Side Comparison</h2>
<p><strong>Editorial comparison (first published October 19, 2026; framing updated January 1, 2027):</strong> use the decision table below to choose what to practice. These recommendations interpret the publisher's faction descriptions; they are not measured difficulty ratings or a competitive tier list. Balance has since moved through launch and Patch 2 (December 17, 2026; Ork and Walker rebalancing)—for current rankings see our <a href="/blog/dawn-of-war-4-tier-list-factions-units">Patch 2 tier synthesis</a> and <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">patch tracker</a>.</p>
<table class="data-table">
<caption>Four factions: what you manage and what can go wrong</caption>
<thead><tr><th scope="col">Faction</th><th scope="col">Main decision</th><th scope="col">Mobility and territory</th><th scope="col">Practice first</th></tr></thead>
<tbody>
<tr><th scope="row">Space Marines</th><td>How much to invest in each expensive squad</td><td>Orbital reserves and Thunderhawk transport help a small force respond</td><td>Retreat before losing upgraded squads; protect Power</td></tr>
<tr><th scope="row">Orks</th><td>When to commit numbers and maintain pressure</td><td>Forward infrastructure supports aggression</td><td>Expand without leaving fragile buildings exposed</td></tr>
<tr><th scope="row">Necrons</th><td>Where to extend the Power Matrix</td><td>Slow advance, with later translocation options</td><td>Fight within your network while watching distant objectives</td></tr>
<tr><th scope="row">Adeptus Mechanicus</th><td>How to expand and protect the Noosphere</td><td>Connected infrastructure supports a prepared firing line</td><td>Protect relays and keep melee threats away from ranged units</td></tr>
</tbody></table>
<p>Source: <a href="https://www.deepsilver.com/games/dawn-of-war-iv">official faction advice</a>. For the newly detailed Marine transport mechanics, see our <a href="/blog/dawn-of-war-4-space-marines-faction-guide">updated Space Marines guide</a>. Treat these as practice priorities, not guaranteed winning strategies.</p>
<p>
  Selecting a faction changes buildings, economy, commanders, units, and battlefield mechanics. The roster and faction identities below are developer-confirmed; difficulty and mobility labels are editorial guidance based on official descriptions, not measured balance data.
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Faction Name</th>
      <th>Difficulty Rating</th>
      <th>Mobility Score</th>
      <th>Core Faction Identity</th>
      <th>Best Fit Player Profile</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="/blog/dawn-of-war-4-space-marines-faction-guide"><strong>Space Marines</strong></a></td>
      <td>⭐ Low (Beginner Friendly)</td>
      <td>⭐⭐ Mid (Drop-Pod Support)</td>
      <td>Elite durable squads, flexible commanders</td>
      <td>Players who prefer disciplined, low-attrition tactical play</td>
    </tr>
    <tr>
      <td><a href="/blog/dawn-of-war-4-orks-faction-guide"><strong>Orks</strong></a></td>
      <td>⭐⭐ Mid (Horde Management)</td>
      <td>⭐⭐⭐ High (Waaagh! Charges)</td>
      <td>Mass numbers, ramshackle tech, aggressive rushes</td>
      <td>Players who enjoy swarm tactics, constant pressure &amp; aggression</td>
    </tr>
    <tr>
      <td><a href="/blog/dawn-of-war-4-necrons-faction-guide"><strong>Necrons</strong></a></td>
      <td>⭐⭐⭐ High (Macro Tech Tree)</td>
      <td>⭐ Low (Methodical Push)</td>
      <td>Reanimation protocols, immortal war engines</td>
      <td>Players who favor defensive scaling &amp; crushing late-game war engines</td>
    </tr>
    <tr>
      <td><a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide"><strong>Adeptus Mechanicus</strong></a></td>
      <td>⭐⭐⭐ High (Network Micro)</td>
      <td>⭐⭐ Mid (Linked Nodes)</td>
      <td>Noosphere building links, turret overcharges</td>
      <td>Players who love base building synergy &amp; defensive choke-points</td>
    </tr>
  </tbody>
</table>

<p>The difficulty and mobility labels are editorial assessments with medium confidence. They are derived from the official faction previews and multiplayer AMA, not from this archive's own play—the author has not played the game. Exact balance, economy efficiency, and matchup strength shift with patches; Patch 2 (December 17, 2026) is the latest balance reference point.</p>

<h2 id="space-marines-choice">Choose Space Marines for elite squad preservation</h2>
<p>Space Marines field expensive, powerful squads and are expected to win many equal early engagements. Their structures can deploy from orbit anywhere within vision, with longer deployment times farther from headquarters and a visible warning for opponents. Fortifications, Reserves, and the Thunderhawk Relay help compensate for an elite army that cannot occupy every part of a large map.</p>
<p>They are our best beginner recommendation because KING Art Games calls their building progression the most straightforward. Beginner-friendly does not mean mechanically shallow: upgrades, veterancy, retreat timing, on-field reinforcement, and the choice between Blood Ravens and Dark Angels create meaningful decisions. Read the full <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines faction guide</a>.</p>

<h2 id="orks-choice">Choose Orks for numbers and forward pressure</h2>
<p>Orks combine relatively inexpensive units and buildings with a Waaagh! meter charged by fielding more Orks and killing enemies. Almost any Ork infantry can construct structures; those structures are armed and can bring production closer to contested ground. Orks can also construct their own cover.</p>
<p>This makes them attractive to players who prefer initiative over perfect efficiency. The main risk is overextension: forward infrastructure is relatively easy to destroy, and replacing models can consume the same economy needed for technology. Our <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks guide</a> explains the confirmed units, Gorgutz, Guzcutta, and Waaagh! framework.</p>

<h2 id="necrons-choice">Choose Necrons for resilience and territorial snowballing</h2>
<p>Necrons expand a Power Matrix from their Tomb Citadel. Many structures require this field, a larger Matrix produces Dominion, and friendly units on it heal faster and become tougher. Resurrection Galleries can return a selected fallen unit type for free, although cooldowns and limitations remain unpublished.</p>
<p>The faction is deliberately slow, but Tomb Pylons, Translocation Science, and the Monolith provide later mobility. Choose Necrons if you enjoy establishing favorable territory and forcing opponents to dismantle a growing system. See the updated <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons guide</a> for confirmed teleportation and unit roles.</p>

<h2 id="admech-choice">Choose Adeptus Mechanicus for connected infrastructure</h2>
<p>The Adeptus Mechanicus link buildings to headquarters through a Noosphere Network. Adding connected structures increases network level, unlocks stronger technology, and benefits production and units within its influence. Auger Vision provides imperfect intelligence under fog of war, while the Void Shield changes ranged firing lines without preventing enemies from walking through it.</p>
<p>This is the strongest fit for players who enjoy base topology, information tools, ranged combined arms, and protecting critical connections. The same dependencies create a higher expected learning curve. The <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus guide</a> separates confirmed mechanics from unsupported build orders.</p>

<h2>How to choose without relying on a tier list</h2>
<ol>
  <li><strong>Choose the economy you want to manage:</strong> elite preservation, aggressive expansion, Matrix snowball, or connected Noosphere.</li>
  <li><strong>Choose the map-control style:</strong> selective rapid response, forward pressure, fortified territory, or network reach.</li>
  <li><strong>Choose the acceptable complexity:</strong> Space Marines appear clearest to start, while AdMech adds more infrastructure dependencies.</li>
  <li><strong>Ignore “best faction” claims without a version and method:</strong> rankings from launch week may already be stale after Patch 2.</li>
  <li><strong>Reassess after each patch:</strong> maps, mode, Commander selection, and balance changes may matter more than a general ranking.</li>
</ol>

<h2 id="faction-verdict">2. Summary & Army Recommendation Verdict</h2>
<div class="recommendation-box">
  <h3>Which Army Should You Pick First?</h3>
  <ul>
    <li><strong>Pick Space Marines if:</strong> You are new to RTS games or want strong, durable units that are easy to manage.</li>
    <li><strong>Pick Orks if:</strong> You love non-stop aggression and swarming enemy resource points from minute one.</li>
    <li><strong>Pick Necrons if:</strong> You enjoy slow, unstoppable late-game technological pushes.</li>
    <li><strong>Pick Adeptus Mechanicus if:</strong> You enjoy intricate base building and networked defense systems.</li>
  </ul>
</div>
<p><strong>Final recommendation:</strong> start with Space Marines if you are uncertain, choose Orks for relentless initiative, choose Necrons for methodical scaling, and choose Adeptus Mechanicus when base-network planning is the main appeal. These recommendations describe learning style and faction fantasy, not expected win rate.</p>
`,
  },
  {
    slug: "space-marines-dark-angels-sub-faction-differences",
    title: "Blood Ravens vs Dark Angels in Dawn of War 4",
    seoTitle: "Dawn of War 4: Blood Ravens vs Dark Angels",
    shortTitle: "Blood Ravens vs Dark Angels",
    excerpt: "Compare Dawn of War 4's Blood Ravens and Dark Angels, including their campaign roles, commanders, Deathwing, Ravenwing, and confirmed differences.",
    datePublished: "2026-08-01",
    dateModified: "2026-08-12",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "9 min read",
    keywords: ["Dawn of War 4 Dark Angels", "Blood Ravens vs Dark Angels Dawn of War IV", "Space Marines sub-factions"],
    officialStatus: "Based on official story and faction material",
    sources: [
      { label: "Dawn of War IV official faction overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "Meet the new faces from the Story Trailer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/meet-the-new-faces-from-our-epic-story-trailer" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
    ],
    faqs: [
      { question: "Are Blood Ravens and Dark Angels both playable in Dawn of War 4?", answer: "Yes. Official material says both Chapters appear in the Space Marines campaign, while the Dark Angels are also a playable sub-faction." },
      { question: "What is the confirmed difference between Blood Ravens and Dark Angels?", answer: "The Blood Ravens are described as flexible strategic fighters. The Dark Angels emphasize shock-and-awe, with Deathwing and Ravenwing elite units supporting different battlefield roles." },
      { question: "Do Blood Ravens and Dark Angels have different commanders?", answer: "Yes. Developers identify Commander choice as the largest sub-faction difference, but complete commander rosters, abilities, and balance values have not yet been published." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> The Blood Ravens and Dark Angels share the Space Marines faction foundation, but official material gives them distinct identities. Blood Ravens favor flexible strategic combat; Dark Angels bring shock-and-awe through Deathwing and Ravenwing formations. Commander selection is the clearest confirmed gameplay difference.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#shared-foundation">shared units</a> · <a href="#chapter-differences">confirmed differences</a> · <a href="#dark-angels-units">Deathwing and Ravenwing</a> · <a href="#chapter-choice">which Chapter fits you</a></nav>
<h2 id="shared-foundation">What Blood Ravens and Dark Angels share</h2>
<p>Both Chapters belong to the <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a>, an elite army built around strong individual squads, upgrades, preservation, fortifications, and rapid redeployment. The official campaign includes both Chapters, so this is more than a cosmetic paint choice. However, the publisher has not released a complete side-by-side roster or balance sheet.</p>
<p>For faction-wide systems—including orbital structures, Reserves, the Thunderhawk Relay, and on-field reinforcement—see our <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines faction guide</a>.</p>
<h2 id="chapter-differences">Confirmed Chapter differences</h2>
<table class="data-table">
  <thead><tr><th>Area</th><th>Blood Ravens</th><th>Dark Angels</th></tr></thead>
  <tbody>
    <tr><td><strong>Official identity</strong></td><td>Flexible strategic combat</td><td>Shock-and-awe warfare</td></tr>
    <tr><td><strong>Named characters</strong></td><td>Cyrus and Jonah Orion return in the story</td><td>Company Master Astoran, Chaplain Ezrael, and the Lion appear in the official cast</td></tr>
    <tr><td><strong>Named elite formations</strong></td><td>Complete Chapter-specific roster remains TBA</td><td>Deathwing and Ravenwing</td></tr>
    <tr><td><strong>Commander selection</strong></td><td>Distinct commander options are confirmed</td><td>Distinct commander options are confirmed</td></tr>
  </tbody>
</table>
<h2 id="dark-angels-units">How Deathwing and Ravenwing shape the Dark Angels</h2>
<p>Deep Silver describes the Deathwing as slow and punishing, while the Ravenwing uses hit-and-run tactics. Together, those formations suggest a choice between heavy battlefield presence and mobile pressure. That is a useful strategic frame, but it is not yet a verified build order: unit costs, tech requirements, availability, and exact counters remain unpublished.</p>
<p>Deathwing should appeal to players who want an elite unit to anchor an engagement or punish enemies that commit into its reach. Ravenwing offers the opposite battlefield idea: reach a vulnerable location, apply pressure, and reposition. This interpretation follows the publisher's role descriptions, but exact speed, durability, weapons, and production tiers still require testing.</p>
<p>The important distinction is that Dark Angels do not appear to be a wholly separate fifth launch faction. They are a playable Space Marine sub-faction and campaign Chapter, sharing many units with the Blood Ravens while gaining distinctive elite access and Commanders.</p>
<h2>Why commanders matter</h2>
<p>In the multiplayer developer AMA, KING Art Games says commanders are selected before a match and produced from headquarters. The developers also call commanders the biggest difference between sub-factions. That means Chapter selection should affect more than appearance, although the full set of abilities and matchups is still TBA.</p>
<p>Campaign names should not automatically be converted into a multiplayer roster. The official cast confirms story characters, while the AMA says multiplayer generally uses generic faction Commander units outside campaigns. Our <a href="/blog/dawn-of-war-4-commanders-guide">Commander guide</a> maintains that evidence boundary.</p>

<h2>Campaign role and story context</h2>
<p>The Blood Ravens travel to Kronus under Cyrus and Chief Librarian Jonah Orion to recruit aspirants and rebuild their Chapter. An Ork ambush disrupts that mission and leaves the Imperial forces under pressure. The Dark Angels answer a call for aid and make a critical intervention, allowing the Space Marines campaign to place both Chapters under player control.</p>
<p>Deep Silver also lists Alistair Petrie as the Lion in the English voice cast. That confirms the character's presence but not mission count, playable status, or the extent of his involvement. See the <a href="/blog/dawn-of-war-4-voice-cast-characters">voice cast and character guide</a> for the complete announced ensemble.</p>

<h2 id="chapter-choice">Which Chapter should you follow?</h2>
<div class="recommendation-box"><ul><li><strong>Follow Blood Ravens</strong> if you care most about the returning Dawn of War cast and a flexible Chapter identity.</li><li><strong>Follow Dark Angels</strong> if Deathwing resilience, Ravenwing mobility, and a more specialized shock-assault theme appeal to you.</li><li><strong>Check the patch direction</strong> before choosing based on competitive strength; our <a href="/blog/dawn-of-war-4-tier-list-factions-units">tier synthesis</a> explains its methodology and limits.</li></ul></div>
<h2>Evidence-based verdict</h2>
<p>Blood Ravens are the safer recommendation for players who want the main returning narrative and a broadly flexible identity. Dark Angels are the more distinctive choice for players already attracted to Deathwing, Ravenwing, and shock assaults. Confidence is medium because the high-level identities are official, while exact multiplayer rosters and balance remain unpublished.</p>
<h2>What remains unconfirmed</h2>
<ul><li>Complete Chapter-specific unit and Commander rosters.</li><li>Unit prices, statistics, production times, and tech requirements.</li><li>Whether every faction-wide unit is shared by both Chapters.</li><li>Matchup-specific strengths, counters, and competitive tier placement.</li></ul>
`,
  },
  {
    slug: "dawn-of-war-4-space-marines-faction-guide",
    title: "Dawn of War 4 Space Marines Guide: Build Order, Units & Strategy",
    seoTitle: "Dawn of War 4 Space Marines: Build Order, Units & Guide",
    shortTitle: "Space Marines Faction Guide",
    excerpt: "Complete Dawn of War 4 Space Marines guide: Chapel Barracks opening build order, four commanders, orbital reserves, Thunderhawk transport, and elite squad tips.",
    datePublished: "2026-08-02",
    dateModified: "2026-12-25",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "10 min read",
    keywords: ["Dawn of War 4 Space Marines guide", "how to play Space Marines Dawn of War 4", "Dawn of War 4 Space Marine build order", "Dawn of War 4 Space Marine units"],
    officialStatus: "Live Launch Playbook · Build Order & Units (Dec 9)",
    sources: [
      { label: "Faction Deep Dive — Space Marines", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/faction-deep-dive-space-marines" },
      { label: "Dawn of War IV official faction overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Meet the new faces from the Story Trailer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/meet-the-new-faces-from-our-epic-story-trailer" },
    ],
    faqs: [
      { question: "How do Space Marines play in Dawn of War 4?", answer: "Space Marines are an elite, expensive army built around favorable individual engagements, squad preservation, fortifications, on-field reinforcement, and rapid redeployment through Reserves and the Thunderhawk Relay." },
      { question: "Can Space Marine buildings deploy from orbit?", answer: "Yes. Developers say their structures can deploy anywhere within vision. Deployment takes longer farther from headquarters, and opponents can see the intended landing location." },
      { question: "Are Blood Ravens and Dark Angels both playable?", answer: "Yes. Both Chapters appear in the Space Marines campaign. Dark Angels are also described as a playable sub-faction with Deathwing and Ravenwing elite units." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Space Marines are elite fighters whose individual squads are powerful but expensive. Their confirmed toolkit emphasizes early harassment, upgrades, preservation, fortifications, orbital structure deployment, and rapid movement through Reserves and the Thunderhawk Relay.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#marine-playstyle">playstyle</a> · <a href="#orbital-buildings">orbital buildings</a> · <a href="#marine-economy">economy</a> · <a href="#marine-match-plan">match plan</a> · <a href="#marine-chapters">Chapters</a></nav>
<p>This guide is for players deciding whether Space Marines fit their first Dawn of War IV army. It uses Deep Silver's faction overview, story material, and KING Art Games' multiplayer AMA. Strategic recommendations are interpretations of confirmed systems, not claims from a review build.</p>
<h2 id="how-to-play-space-marines">How to Play Space Marines in Dawn of War 4 (Step-by-Step)</h2>
<ol>
  <li><strong>Early Game (0:00–3:00):</strong> Drop a <strong>Chapel Barracks</strong> immediately, send <strong>Infiltrators / Intercessors</strong> to cap your first Requisition point, build an <strong>Auspex Shrine</strong>, and grab a <strong>Power Node</strong> early so upgrades never stall.</li>
  <li><strong>Mid Game (3:00–8:00):</strong> Build <strong>Armour of Contempt</strong> through steady skirmishes without losing full squads—always retreat damaged veterans to reinforce. Tech into your <strong>Commander + Strategium</strong> and <strong>Invictor Tactical Warsuits</strong> or <strong>Bladeguard Veterans</strong>.</li>
  <li><strong>Late Game (8:00+):</strong> Anchor pushes with <strong>Terminator Squads</strong> and <strong>Repulsor Executioners</strong>, using orbital Drop Pods and Thunderhawk Relays to reinforce choke points faster than slower armies can rotate.</li>
</ol>
<h2 id="marine-playstyle">Space Marines playstyle at a glance</h2>
<p>The official faction overview says Space Marines will usually win equal one-on-one engagements, especially early. That strength is balanced by cost and limited map coverage: opponents are encouraged to stretch them across several fights and deny Power. Space Marine players therefore need to trade efficiently and keep experienced units alive.</p>
<table class="data-table">
  <thead><tr><th>Confirmed system</th><th>Purpose</th><th>Risk</th></tr></thead>
  <tbody>
    <tr><td><strong>Elite squads</strong></td><td>Win efficient local engagements</td><td>Losses are costly to replace</td></tr>
    <tr><td><strong>On-field reinforcement</strong></td><td>Preserve squads and veterancy</td><td>Continuous replacement drains resources</td></tr>
    <tr><td><strong>Orbital structures</strong></td><td>Build anywhere within vision</td><td>Longer distant deployment and visible warning</td></tr>
    <tr><td><strong>Fortifications</strong></td><td>Secure points the main army cannot hold</td><td>Static defenses cannot answer every attack</td></tr>
    <tr><td><strong>Reserves and Thunderhawk Relay</strong></td><td>Deploy orbital reserves or transport existing troops</td><td>Costs, cooldowns and capacity still need verification</td></tr>
  </tbody>
</table>
<h2 id="orbital-buildings">Orbital construction and map presence</h2>
<h3>October update: reserves and transport explained</h3>
<p>The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/faction-deep-dive-space-marines">official Space Marines deep dive</a>, checked October 19, distinguishes two tools: reserves wait in orbit for Drop Pod deployment; existing units enter a Thunderhawk Relay building to be transported elsewhere. These are different ways to reinforce a position, not interchangeable names for orbital construction.</p>
<p><strong>Planning implication:</strong> decide whether a threatened objective needs fresh reserves or troops pulled away from another front. Moving an existing force may solve one problem while exposing its previous position. This is our interpretation, not a tested build order.</p>
<p>Space Marine structures can drop from orbit anywhere the player has vision. Distance from headquarters increases deployment time, and enemies can see where a structure will arrive. This produces a clear trade-off: orbital placement can establish a forward position, but an ambitious landing gives the opponent time and information to react.</p>
<p>The official overview also names fortifications, Reserves, and the Thunderhawk Relay as tools for covering a wide map. Until costs and cooldowns are published, these should be treated as confirmed capabilities rather than a finished build order.</p>
<h3>How to evaluate an orbital deployment</h3>
<ol><li><strong>Confirm vision:</strong> a legal forward landing requires current sight of the location.</li><li><strong>Account for warning:</strong> opponents can see the intended landing point.</li><li><strong>Account for distance:</strong> farther structures take longer to arrive.</li><li><strong>Define the payoff:</strong> the building should secure production, research, reinforcement, or a valuable point.</li><li><strong>Plan a fallback:</strong> a visible landing may attract a counterattack before completion.</li></ol>

<h2 id="marine-economy">Squad preservation and Power economy</h2>
<p>Space Marines are encouraged to upgrade units, reinforce in the field, and retreat when necessary. Their expensive roster also depends heavily on Power. A good opponent can trade cheaper units, attack Resource Points, and force the elite army to respond in several places. Read the <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">preservation mechanics guide</a> for confirmed retreat and reinforcement rules.</p>
<p>On-field reinforcement can keep an upgraded squad in fighting condition, but the multiplayer developers warn that auto-reinforcing many units drains resources quickly. Space Marines therefore face a repeated choice between saving the current army and funding the next upgrade, structure, Commander, or territory expansion.</p>
<p>Veterancy raises the value of preservation. KING Art Games says faction units benefit from experience in different ways, including statistical improvements or new abilities. Exact thresholds remain unknown, but the strategic conclusion is strong: losing an upgraded veteran squad costs more than its replacement price alone.</p>

<h2 id="marine-match-plan">A source-led Space Marine match plan</h2>
<p>This is a decision framework rather than a timed build order. Starting resources, prices, production times, and maps are not public.</p>
<ol><li><strong>Seek favorable local fights:</strong> use elite early strength to harass without exposing an expensive squad to isolation.</li><li><strong>Protect Power access:</strong> official counter-advice specifically tells opponents to deny Space Marine Power.</li><li><strong>Upgrade units you can preserve:</strong> retreat and reinforcement protect previous investment.</li><li><strong>Fortify selective locations:</strong> static defenses cover points while the smaller army operates elsewhere.</li><li><strong>Use mobility to answer pressure:</strong> Reserves and the Thunderhawk Relay are designed to move troops where needed.</li><li><strong>Avoid fighting everywhere:</strong> the faction's elite cost makes simultaneous coverage a structural weakness.</li></ol>

<h2>How opponents are expected to fight Space Marines</h2>
<p>The publisher advises opponents to deny Resource Points—especially Power—stretch the elite force across several locations, and punish costly losses. Ork buildings can chip away at map control, Necrons can make territorial fights increasingly difficult, and Adeptus Mechanicus can use networked information and ranged tools. These are faction-level pressures, not guaranteed counters.</p>

<h2 id="marine-chapters">Blood Ravens and Dark Angels</h2>
<table class="data-table">
<caption>Four commanders identified in the October faction deep dive</caption>
<thead><tr><th scope="col">Chapter</th><th scope="col">Commander</th><th scope="col">Announced emphasis</th></tr></thead>
<tbody>
<tr><th scope="row">Blood Ravens</th><td>Cyrus</td><td>Ranged combat and stealth</td></tr>
<tr><th scope="row">Blood Ravens</th><td>Jonah</td><td>Psychic abilities</td></tr>
<tr><th scope="row">Dark Angels</th><td>Ezrael</td><td>Bike-mounted mobility</td></tr>
<tr><th scope="row">Dark Angels</th><td>Astoran</td><td>Slower, durable Terminator armour</td></tr>
</tbody></table>
<p>The same announcement confirms a Painter with preset Chapters and shareable custom colour schemes for use outside the campaign. Cosmetic choice should not be confused with a separate playable faction.</p>
<p>The Space Marines campaign includes both Blood Ravens and Dark Angels. Official story material describes Blood Ravens as flexible strategic fighters, while Dark Angels favor shock-and-awe through Deathwing and Ravenwing elite units. The <a href="/blog/space-marines-dark-angels-sub-faction-differences">Chapter comparison</a> records only confirmed differences.</p>
<h2>What remains TBA</h2>
<ul><li>Opening production sequence and starting resources.</li><li>Unit prices, build times, and tech tiers.</li><li>Reserves and Thunderhawk costs, cooldowns, and capacity.</li><li>Complete multiplayer roster and numerical Commander ability values.</li><li>Map-specific fortification and orbital deployment strategy.</li></ul>
<div class="recommendation-box"><h3>Who should choose Space Marines?</h3><ul><li>Players who prefer fewer, stronger squads.</li><li>Players who enjoy upgrades and unit preservation.</li><li>Players comfortable defending several locations with mobility and fortifications.</li></ul></div>
<p><strong>Launch Verdict (Patch 1.0):</strong> Space Marines currently sit at <strong>S-Tier in 1v1</strong> thanks to fast Double Infiltrator openings, <strong>Armour of Contempt</strong> durability, and late-game Terminator + Repulsor Executioner scaling. See our step-by-step <a href="/blog/dawn-of-war-4-build-orders-all-factions">Space Marines Build Order</a> or filter every unit counter in our <a href="/tools/unit-database">Unit &amp; Counter Database</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-necrons-faction-guide",
    title: "Dawn of War 4 Necrons Guide: Build Order, Units & Power Matrix",
    seoTitle: "Dawn of War 4 Necrons Guide: Build Order & Power Matrix",
    shortTitle: "Necrons Build Order & Strategy Guide",
    excerpt: "Complete Dawn of War 4 Necrons guide: Canoptek Scarab opening build order, Power Matrix & Dominion economy, Resurrection Galleries, and late-game units.",
    datePublished: "2026-08-02",
    dateModified: "2026-12-25",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "10 min read",
    keywords: ["Dawn of War 4 Necrons guide", "how to play Necrons Dawn of War 4", "Dawn of War 4 Necron build order", "Necron Power Matrix Dawn of War 4"],
    officialStatus: "Live Launch Playbook · Power Matrix & Build Order (Dec 9)",
    sources: [
      { label: "Dawn of War IV official faction overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "Necron CGI trailer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/necron-cgi-trailer" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Battlefield Report: Necrons vs Adeptus Mechanicus", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/battlefield-report-1v1-multiplayer-necrons-vs-adeptus-mechanicus" },
      { label: "Faction Deep Dive — Necrons", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-necrons" },
    ],
    faqs: [
      { question: "How do Necrons play in Dawn of War 4?", answer: "Necrons expand slowly and snowball through a Tomb Citadel and Power Matrix. Matrix territory generates Dominion and improves the durability and healing of friendly units, while teleportation tools offset the army's low speed." },
      { question: "What is the Necron Power Matrix?", answer: "The Power Matrix is a field spread by Necron buildings. Many structures must be placed on it, its size increases Dominion income, and friendly units standing within it become tougher and heal faster." },
      { question: "Do Necrons use cover in Dawn of War 4?", answer: "No. The official faction overview says Necrons do not use cover, making positioning, reinforcement, and Power Matrix control especially important." },
      { question: "Can Necrons revive destroyed units?", answer: "Yes. Resurrection Galleries can be assigned a preferred unit type and return a fallen unit of that type for free. The publisher has not yet disclosed cooldowns, limits, or construction costs." },
      { question: "Who are the Necron Commanders?", answer: "Deep Silver identifies Chronomancer Thothmek and Ahmnok as the two playable Necron Commanders. Their complete abilities, costs, and multiplayer balance values remain unpublished." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Dawn of War IV Necrons are a slow, resilient snowball faction. Their upgradeable Tomb Citadel produces units, buildings spread a Power Matrix that generates Dominion, Matrix territory improves healing and toughness, and Resurrection Galleries can return selected fallen units for free. Tomb Pylons, Translocation Science, and the Monolith give this otherwise slow army late-game mobility.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#necron-core">core economy</a> · <a href="#necron-survival">healing and resurrection</a> · <a href="#necron-units">confirmed units</a> · <a href="#necron-mobility">teleportation</a> · <a href="#necron-commanders">Commanders</a> · <a href="#necron-tba">what remains unknown</a></nav>
<h2 id="how-to-play-necrons">How to Play Necrons in Dawn of War 4 (Step-by-Step)</h2>
<ol>
  <li><strong>Early Game (0:00–3:00):</strong> Spawn <strong>Canoptek Scarabs (~0:20)</strong> to scout and harass enemy cappers while expanding your first <strong>Power Matrix Node</strong> to grow Dominion income.</li>
  <li><strong>Mid Game (3:00–8:00):</strong> Fight inside your <strong>Power Matrix</strong> aura for bonus toughness and healing (remember Necrons do not use cover). Stabilize with <strong>Necron Warriors</strong>, add a <strong>Resurrection Gallery</strong>, and transition into <strong>Immortals</strong> or <strong>Skorpekh Destroyers</strong>.</li>
  <li><strong>Late Game (8:00+):</strong> Use Matrix/Pylon teleportation to solve low movement speed, punish enemy tanks with <strong>Canoptek Doomstalkers</strong>, and close out matches with a floating <strong>Monolith</strong>.</li>
</ol>
<h2>Necrons playstyle at a glance</h2>
<p>The Necron game plan centers on steady territorial expansion that snowballs into an unstoppable late-game juggernaut. Base reach, Dominion/Power generation, territorial durability, resurrection, and teleportation are connected parts of one system. Start every match with <strong>Canoptek Scarabs (~0:20)</strong> to scout while expanding your Power Matrix—see our <a href="/blog/dawn-of-war-4-build-orders-all-factions">Necron Opening Build Order</a> and <a href="/tools/unit-database">Unit &amp; Counter Database</a>.</p>
<p>This guide is for players comparing factions before the revised December 3 launch. It explains confirmed rules and the decisions they create, but it does not pretend that final costs, cooldowns, build times, or competitive openings are public.</p>
<table class="data-table">
  <thead><tr><th>Confirmed system</th><th>Battlefield role</th><th>Evidence boundary</th></tr></thead>
  <tbody>
    <tr><td><strong>Tomb Citadel</strong></td><td>Upgradeable centre of operations and unit-production engine</td><td>Upgrade costs and production timings remain unpublished</td></tr>
    <tr><td><strong>Power Matrix</strong></td><td>Enables many buildings, generates Dominion, and buffs friendly units</td><td>Exact income and combat values remain unpublished</td></tr>
    <tr><td><strong>Resurrection Galleries</strong></td><td>Return a selected type of fallen unit for free</td><td>Cooldowns, capacity, and exclusions remain unpublished</td></tr>
    <tr><td><strong>Translocation Science</strong></td><td>Teleports up to five units between visible battlefield locations</td><td>Unlock cost and cooldown remain unpublished</td></tr>
    <tr><td><strong>Monolith</strong></td><td>Uses its Eternity Gate as an exit for Tomb Citadel reserves</td><td>Tech tier, cost, and reserve rules remain unpublished</td></tr>
  </tbody>
</table>
<h2 id="necron-core">Tomb Citadel, Power Matrix, and Dominion</h2>
<p>The Tomb Citadel is the strategic centre of the Necron base and the production engine for units. As the base expands, Necron buildings spread the Power Matrix. Many buildings can only be constructed on this field, and each new building can extend it farther. This makes construction placement an economic and territorial decision rather than a purely defensive one.</p>
<p>A larger Matrix generates more Dominion for the war effort. The official preview does not publish a Dominion-per-area formula, so the safe conclusion is qualitative: extending the Matrix supports the economy, but the final game will determine whether every extension is worth its cost and exposure.</p>
<p>The Matrix also affects combat. Friendly units standing on it heal faster, become tougher, and are more difficult to kill. Necron units already receive out-of-combat healing, so fighting on connected territory layers a positional advantage onto their inherent durability. Opponents have a reason to force battles away from the Matrix or attack the structures spreading it.</p>

<h2 id="necron-survival">Healing, cover, and Resurrection Galleries</h2>
<p>Necrons do not use conventional cover. Their survival model instead revolves around formation, healing, Matrix territory, and bringing back losses. The publisher confirms that Resurrection Galleries allow the player to select a preferred unit type; when a unit of that type falls, the Gallery can return it for free.</p>
<p>“Free” describes the returning unit, not the complete system. Building the Gallery may still require resources, and official material has not disclosed its cooldown, capacity, whether several Galleries can target the same type, or which units are excluded. Those details will decide how aggressively players can trade valuable units.</p>
<p>For opponents, Deep Silver's advice is to focus fire and kill Necron units outright. Damaging several targets without securing a kill gives healing systems more opportunity to erase that damage. For the Necron player, the inverse principle applies: keep the formation connected and withdraw a vulnerable unit before concentrated fire finishes it.</p>

<h2 id="necron-units">Confirmed Necron units and battlefield roles</h2>
<table class="data-table">
  <thead><tr><th>Unit</th><th>Confirmed role</th><th>Practical use to verify at launch</th></tr></thead>
  <tbody>
    <tr><td><strong>Scarabs</strong></td><td>Cheap, small, relatively fast swarms that can tie up ranged units in melee</td><td>Which ranged squads they can suppress cost-effectively</td></tr>
    <tr><td><strong>Deathmarks</strong></td><td>Snipers capable of outranging and eliminating Commanders and elite infantry</td><td>Range, detection, accuracy, and target breakpoints</td></tr>
    <tr><td><strong>Doomstalkers</strong></td><td>Large constructs armed with Doomsday Blasters</td><td>Damage profile, setup behavior, and counters</td></tr>
    <tr><td><strong>Canoptek Spyders</strong></td><td>Construct Tomb Pylons anywhere on the map</td><td>Build restrictions, vulnerability, and expansion timing</td></tr>
    <tr><td><strong>Monolith</strong></td><td>Heavy machine and reserve exit point through its Eternity Gate</td><td>Tech timing and whether teleporting it creates viable flanks</td></tr>
  </tbody>
</table>
<p>Scarabs are especially important to the faction's tempo. They give a mostly slow roster a low-cost, faster unit that can engage enemy ranged forces in melee, preventing those targets from using their strongest weapons while heavier Necrons close the distance. That role is confirmed; a universal Scarab opening is not.</p>

<h2 id="necron-mobility">Three confirmed teleportation tools</h2>
<p>The Necrons' low movement speed has deliberate counterplay, but it does not leave them immobile in the late game. Deep Silver has now confirmed three distinct movement systems:</p>
<ol>
  <li><strong>Tomb Pylons:</strong> Canoptek Spyders build them anywhere on the map. Each creates a new patch of Power Matrix and becomes a translocation target for units entering the Tomb Citadel.</li>
  <li><strong>Translocation Science:</strong> this unlockable Stratagem teleports up to <strong>five units</strong> from anywhere on the battlefield to any other visible location.</li>
  <li><strong>Monolith Eternity Gate:</strong> units placed in reserve at the Tomb Citadel can exit through a deployed Monolith, even after the vehicle moves behind enemy lines.</li>
</ol>
<p>These systems solve different problems. A Tomb Pylon establishes infrastructure, Translocation Science provides a limited group relocation, and the Monolith creates a mobile reserve exit. Their costs and cooldowns will determine whether they are emergency responses, planned attacks, or both.</p>

<h2 id="necron-commanders">Thothmek and Ahmnok</h2>
<p>The deep dive confirms two playable Necron Commanders. Chronomancer Thothmek uses chronomantic powers to manipulate time, empower his legions, and disrupt enemies. Ahmnok is positioned as the more direct alternative, favoring close violence over Thothmek's remote battlefield manipulation.</p>
<p>The contrast establishes two playstyle identities, but it does not reveal complete ability trees, Wargear, prices, or competitive roles. Our <a href="/blog/dawn-of-war-4-commanders-guide">Dawn of War 4 Commanders guide</a> explains how pre-match selection and headquarters production work across factions.</p>

<h2>Campaign premise</h2>
<p>Kronus is a dormant tomb world, and the Necrons return after receiving a mysterious signal from the planet. Thothmek wants to claim the source of that power for his dynasty's wider war effort. This story sits inside one of four faction campaigns that feed into Dawn of War IV's overarching narrative.</p>

<h2 id="necron-tba">Key Late-Game Priorities &amp; Patch Tracking</h2>
<ul><li>The complete unit, structure, research, and multiplayer Commander rosters.</li><li>Tomb Citadel upgrade costs, production times, and technology tiers.</li><li>Dominion income rates and exact Matrix healing or toughness bonuses.</li><li>Resurrection Gallery cooldowns, limits, targeting rules, and exclusions.</li><li>Teleportation costs, cooldowns, visibility rules, and counterplay.</li><li>Verified openings, matchups, counters, and late-game compositions.</li></ul>
<div class="recommendation-box"><h3>Who should choose Necrons?</h3><ul><li>Players who enjoy methodical pressure rather than constant early mobility.</li><li>Players who want territory and economy to reinforce battlefield strength.</li><li>Players comfortable protecting a formation while it advances.</li></ul></div>
<p>For a side-by-side view of every army, read the <a href="/blog/dawn-of-war-4-tier-list-factions-units">four-faction comparison</a>. For shared preservation rules, see the <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover, retreat, and reinforcement guide</a>.</p>
`,
  },
  {
    slug: "adeptus-mechanicus-build-orders-noosphere-patterns",
    title: "Adeptus Mechanicus Noosphere Layout Principles",
    shortTitle: "Adeptus Mechanicus Noosphere Layout Guide",
    excerpt: "Synthesis of official Adeptus Mechanicus Noosphere mechanics into layout principles: compact cores, chained expansion, and protected relays. No invented percentages or timings.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "3 min read",
    keywords: ["Adeptus Mechanicus build order Dawn of War 4", "AdMech Noosphere layout", "Noosphere network patterns"],
    officialStatus: "Research-archive synthesis of official Noosphere mechanics; exact bonuses unpublished",
    indexable: false,
    sources: [
      { label: "Introducing Dawn of War IV’s Adeptus Mechanicus", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/introducing-warhammer-40-000-dawn-of-war-iv-s-adeptus-mechanicus" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "October 23 preview scope and closed-beta restrictions", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/game-overview-trailer-previews-closed-beta" },
    ],
    faqs: [
      { question: "What are the exact Noosphere bonuses in Dawn of War 4?", answer: "KING Art Games has not published exact percentages. Official material says connected structures raise the network level, unlock stronger technology, and benefit units and production inside its influence; any specific percentage you see elsewhere should be treated as unverified unless it cites official notes or a stated measurement method." },
      { question: "Is there an optimal Noosphere layout?", answer: "No verified optimum is established here. This page offers layout principles synthesized from official mechanics—protect the links your production depends on, expand in branches you can defend, and avoid a single fragile chain—rather than a tested best layout. The author has not played the game." },
      { question: "Where should I find a step-by-step Adeptus Mechanicus opening?", answer: "See the main Adeptus Mechanicus faction guide and the four-faction build orders guide on this site, and treat their sequences as planning frameworks to check against current patch notes, not as measured timings from this archive's own play." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>How to read this page:</strong> this is a research-archive <strong>synthesis</strong> of the officially described <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus Noosphere</a> mechanics into layout principles. It is not a tested build order, and it deliberately contains no invented percentages or timings: KING Art Games has not published the exact network bonuses. The author has not played the game.</div>

<h2>1. What official material actually establishes</h2>
<p>Deep Silver's faction material says Adeptus Mechanicus structures link back to headquarters to form a Noosphere Network; adding connected structures raises its level, unlocks stronger technology, and benefits units and production within its sphere of influence. The developers also frame disconnecting the network as an enemy objective. Those three facts—connection, level, and vulnerability—are the entire basis for the principles below.</p>

<h2>2. Layout principles (synthesis, not measured optima)</h2>
<table class="data-table">
  <thead>
    <tr><th>Layout principle</th><th>What it means in practice</th><th>Trade-off to watch</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Compact core first</strong></td>
      <td>Keep early production and research inside one easily defended connected area before extending outward.</td>
      <td>A compact base surrenders map reach and resource points while it consolidates.</td>
    </tr>
    <tr>
      <td><strong>Branch, don't single-chain</strong></td>
      <td>Expand toward new territory in branches, so losing one link does not isolate everything beyond it; where the rules allow, add redundant connections.</td>
      <td>Redundancy costs resources and building time that could fund units or technology.</td>
    </tr>
    <tr>
      <td><strong>Protect the payoff structures</strong></td>
      <td>Place defenses and shields where they guard production, research, and the links that maintain network level—not just the map edge.</td>
      <td>Static protection cannot answer attacks on a different branch.</td>
    </tr>
    <tr>
      <td><strong>Expand on information</strong></td>
      <td>Use scouting and Auger Vision before extending expensive technology toward contested ground.</td>
      <td>Waiting for information can concede territory to a faster-expanding opponent.</td>
    </tr>
  </tbody>
</table>
<p>Earlier versions of this page presented specific percentage bonuses and minute-by-minute timings as fact; those figures were unsupported and have been removed. Treat any layout named "optimal" elsewhere with the same skepticism unless it states a game version and a measurement method.</p>

<h2>3. Opening sequence as a decision order</h2>
<p>Rather than clock timings, use a decision order derived from the mechanics: establish the network root, add connected production, confirm which links are critical, then extend a branch only as far as you can defend it. For the fuller faction picture—units, Void Shield, Commanders, and the reported October preview observations—see the <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">main Adeptus Mechanicus guide</a>; for cross-faction openings, see the <a href="/blog/dawn-of-war-4-build-orders-all-factions">four-faction build orders guide</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-last-stand-mode-guide",
    title: "Dawn of War 4 Last Stand Guide: 3-Player Co-op, Heroes & Tips",
    seoTitle: "Dawn of War 4 Last Stand Guide: Heroes & Co-op Tips",
    shortTitle: "Last Stand Mode Guide",
    excerpt: "Master Dawn of War 4 Last Stand: 3-player co-op arena waves, 5 playable heroes, loadout & stability fixes from Day 1 Patch / Hotfix 1.0.3, and survival tips.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "7 min read",
    keywords: ["Dawn of War 4 Last Stand", "Dawn of War 4 Last Stand mode", "Dawn of War 4 co-op"],
    officialStatus: "Live Launch Guide · Day 1 Patch & 1.0.3 Verified (Dec 9)",
    sources: [
      { label: "October game overview: Last Stand player count", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer" },
      { label: "October 21 overview: heroes and companion units", publisher: "PLAION", href: "https://press.plaion.com/en-EN/NEW-TRAILER-DAWN-OF-WAR-IV-DEPLOYS-MASSIVE-GAME-OVERVIEW" },
      { label: "What we're building with Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/what-we-re-building-with-warhammer-40-000-dawn-of-war-iv" },
      { label: "Release date, pre-order and DLC plans", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-s-release-date-pre-order-dlc-plans-confirmed" },
      { label: "Dawn of War II: The Last Stand reference", publisher: "Dawn of War Wiki", href: "https://dawnofwar2.wiki.gg/wiki/The_Last_Stand" },
    ],
    faqs: [
      { question: "Is Last Stand returning in Dawn of War 4?", answer: "Yes. Deep Silver has officially confirmed that Last Stand returns as a horde-like mode built around increasingly deadly waves." },
      { question: "How many players are in Dawn of War 4 Last Stand?", answer: "Three players. Deep Silver's October overview confirms a player can team up with two allies." },
      { question: "How many heroes can you choose in Last Stand?", answer: "PLAION's October 21 announcement lists five hero choices and companion units. Five is the hero selection count, not the party size." },
      { question: "Does Last Stand have progression?", answer: "Yes. Players can level up characters and unlock skills and equipment. Exact progression trees, unlock rates, and launch equipment remain TBA." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Last Stand is a <strong>three-player co-op survival mode</strong>. Its escalating waves, character progression, skills and equipment distinguish it from the story campaign.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#last-stand-basics">confirmed format</a> · <a href="#last-stand-progression">progression</a> · <a href="#last-stand-party">player count</a> · <a href="#last-stand-prep">how to prepare</a></nav>
<p><strong>October 22 correction:</strong> our previous trio estimate is now confirmed by the <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer">official overview</a>. This guide helps groups choose a mode; it does not present untested hero builds.</p>
<h2 id="last-stand-basics">What is Last Stand?</h2>
<p>Last Stand is a survival-focused alternative to the game's army-scale campaign and competitive multiplayer. The official description centers on enduring waves that become progressively more dangerous. Rather than inventing a fixed wave count or boss schedule, this guide tracks the structure that Deep Silver and KING Art Games have actually announced; the author has not played the mode.</p>
<table class="data-table">
  <thead><tr><th>Feature</th><th>Official status</th><th>What remains TBA</th></tr></thead>
  <tbody>
    <tr><td><strong>Escalating waves</strong></td><td>Confirmed</td><td>Total waves, enemy tables, and boss timing</td></tr>
    <tr><td><strong>Co-op support</strong></td><td>Three players confirmed</td><td>Solo/duo fill options and matchmaking rules</td></tr>
    <tr><td><strong>Character levels</strong></td><td>Confirmed</td><td>Level cap and experience requirements</td></tr>
    <tr><td><strong>Skills and equipment</strong></td><td>Confirmed</td><td>Complete unlock lists, statistics, and builds</td></tr>
    <tr><td><strong>Post-launch scenarios</strong></td><td>Confirmed on the Year One roadmap</td><td>Scenario dates and objectives</td></tr>
  </tbody>
</table>
<h2 id="last-stand-progression">Progression between runs</h2>
<p>Official material says players level up characters and unlock skills and equipment. That creates a persistent progression layer, but the publisher has not yet shown enough data for a trustworthy leveling route or equipment tier list. Claims about optimal loadouts need a stated game version and documented evidence; this archive does not present loadout rankings of its own.</p>
<h2 id="last-stand-party">How many players and heroes are there?</h2>
<p>Plan for a trio. The <a href="https://press.plaion.com/en-EN/NEW-TRAILER-DAWN-OF-WAR-IV-DEPLOYS-MASSIVE-GAME-OVERVIEW">October 21 publisher announcement</a> separately identifies five selectable heroes and a Strikeforce of companion units. Do not confuse hero options with human player slots.</p>
<p>If your regular group has two people, the <a href="/blog/dawn-of-war-4-co-op-campaign-guide">campaign co-op guide</a> is the better starting point. For Last Stand, check matchmaking and fill rules before assuming that a missing third player will be replaced automatically. We have not verified those lobby details.</p>
<h2>How Dawn of War IV may differ from the original mode</h2>
<p>The Dawn of War II version used three heroes against 20 escalating waves. That history does not establish a 20-wave limit for the sequel. Dawn of War IV can change arenas, objectives, enemy composition, revive rules and progression while retaining the Last Stand name.</p>
<p>Deep Silver's Year One roadmap promises additional Commander scenarios, abilities, loadouts, and playstyles. This indicates that the mode is intended as an evolving character-based activity rather than a one-off side mission. It does not prove that every campaign Commander will be playable in Last Stand.</p>
<h2 id="last-stand-prep">How players can prepare without invented builds</h2>
<ol><li><strong>Discuss complementary roles:</strong> compare damage, control and survival tools when actual loadouts become available, rather than assuming three identical choices are best.</li><li><strong>Expect progression to matter:</strong> skills and equipment are confirmed, so early runs may focus on learning and unlocking options.</li><li><strong>Separate wave clearing from boss damage:</strong> escalating modes usually punish a team that can solve only one target type; this is planning guidance, not a confirmed enemy table.</li><li><strong>Track official Commander reveals:</strong> role descriptions will be more useful than unsupported tier lists.</li><li><strong>Check the patch version:</strong> every recommended loadout needs a game version, difficulty, and a stated evidence basis.</li></ol>
<h2>How Last Stand fits the wider game</h2>
<p>The mode complements the story campaign, <a href="/blog/dawn-of-war-4-crusade-mode-guide">Crusade</a>, Skirmish, and competitive formats covered in our <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">modes guide</a>. Players who prefer small-team survival and character progression may find Last Stand more approachable than managing a full base and army.</p>
<h2>Year One support</h2>
<p>The official Year One roadmap includes free Commander scenarios for Last Stand and Crusade. This confirms planned post-launch support, but does not establish a fixed release month for every scenario. Our <a href="/blog/dawn-of-war-4-year-one-roadmap-dlc">roadmap tracker</a> will be updated when dates and scenario details are published.</p>
<h2>What a real survival guide still needs</h2>
<p>A dependable strategy guide requires documented hero rosters, wave composition, maps, equipment effects, progression speed, difficulty settings, and revive rules from official notes or cited reporting. Until those are available to this archive, this page sticks to confirmed structure rather than guesswork builds.</p>
<div class="recommendation-box">
  <h3>Who should watch Last Stand?</h3>
  <ul><li>Players who want co-op rather than competitive matches.</li><li>Players interested in character progression and equipment unlocks.</li><li>Returning Dawn of War II players curious about the revived mode.</li></ul>
</div>
<p><strong>Verdict:</strong> choose Last Stand for small-group survival and character progression. Use the confirmed format to plan your group, and treat any supposedly optimal build with skepticism unless it states its patch version and evidence.</p>
`,
  },
  {
    slug: "dawn-of-war-4-multiplayer-modes-guide",
    title: "Dawn of War 4 Multiplayer Modes: 1v1–4v4, Co-op & Last Stand",
    seoTitle: "Dawn of War 4 Multiplayer Modes: 1v1–4v4 & Last Stand",
    shortTitle: "Dawn of War 4 Multiplayer Modes Guide",
    excerpt: "Complete Dawn of War 4 multiplayer guide: Annihilation, Domination, Maelstrom, 2-player campaign co-op, Skirmish AI limits, and 3-player Last Stand.",
    datePublished: "2026-08-01",
    dateModified: "2026-12-09",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "10 min read",
    keywords: ["Dawn of War 4 multiplayer modes", "Dawn of War 4 Last Stand mode", "Dawn of War 4 co-op campaign"],
    officialStatus: "Live Launch Guide · Updated Dec 9, 2026",
    sources: [
      { label: "Official game overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer" },
      { label: "October 21 overview: Skirmish capacity", publisher: "PLAION", href: "https://press.plaion.com/en-EN/NEW-TRAILER-DAWN-OF-WAR-IV-DEPLOYS-MASSIVE-GAME-OVERVIEW" },
      { label: "Battlefield Report: 2v2 Team Domination", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-battlefield-report-2v2-team-domination" },
      { label: "Battlefield Report: 2v2 Team Skirmish Maelstrom PvE", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-battlefield-report-2v2-team-skirmish-maelstrom-pve" },
      { label: "October closed-beta announcement", publisher: "Deep Silver", href: "https://www.deepsilver.com/au/games/dawn-of-war-iv/news/closed-beta" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Dawn of War IV official overview and FAQ", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Dawn of War IV gameplay preview", publisher: "GamesRadar+", href: "https://www.gamesradar.com/games/real-time-strategy/dawn-of-war-4-has-its-sights-set-on-gameplay-that-feels-authentic-to-the-fantasy-of-each-faction-in-warhammer-40k-and-it-already-looks-like-my-most-wanted-rts-of-2026/" },
    ],
    faqs: [
      { question: "What multiplayer modes are confirmed for Dawn of War 4?", answer: "Quick Match supports Annihilation, Domination, and Maelstrom. The official site also confirms competitive multiplayer, Skirmish, Last Stand, and campaign co-op." },
      { question: "Does Dawn of War 4 have co-op?", answer: "Yes. The 70-plus-mission campaign supports solo or two-player co-op, and official material says several other modes support cooperative play." },
      { question: "Does Dawn of War 4 have 4v4 multiplayer?", answer: "4v4 has not been confirmed in the sources checked here. Official reports establish 2v2, while 3v3 remains a preview-based expectation. Neither the 1v1 beta nor the Skirmish AI limit defines the complete launch PvP queue list." },
      { question: "Is Dawn of War 4 multiplayer only 1v1?", answer: "No. The October closed beta is limited to 1v1, but Deep Silver has separately published a 2v2 Team Domination report. Beta access and the wider game have different scopes." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> campaign co-op supports two players; Last Stand supports three. Official reports demonstrate 2v2, while 3v3 remains preview-based and 4v4 unconfirmed. Quick Match includes Annihilation, Domination and Maelstrom. The October beta's 1v1 restriction is not a limit on the wider game.</div>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#mode-table">all modes</a> · <a href="#quick-match">Quick Match</a> · <a href="#team-sizes">player counts</a> · <a href="#coop-options">co-op choices</a> · <a href="#mode-choice">which mode to play</a></nav>
<h2 id="mode-table">1. Overview of Game Modes & Player Capacities</h2>
<h3 id="beta-access">October closed beta: what is actually available?</h3>
<p><strong>Checked October 22:</strong> the <a href="https://www.deepsilver.com/au/games/dawn-of-war-iv/news/closed-beta">official closed-beta announcement</a> schedules testing for October 21–26. AI Skirmish is available throughout, while human opponents are available during scheduled multiplayer sessions. Both are 1v1. Exact session times go to selected participants.</p>
<table class="data-table">
<caption>Beta access versus the wider game: player-count evidence</caption>
<thead><tr><th scope="col">Activity</th><th scope="col">Human players</th><th scope="col">Evidence and availability</th></tr></thead>
<tbody>
<tr><th scope="row">Beta AI Skirmish</th><td>1 human against 1 AI</td><td>Officially announced throughout the October test</td></tr>
<tr><th scope="row">Beta multiplayer</th><td>2 humans, opposing sides</td><td>Official 1v1 sessions; invitation schedule applies</td></tr>
<tr><th scope="row">Campaign co-op</th><td>2 cooperating players</td><td>Announced for the game; not listed in this beta</td></tr>
<tr><th scope="row">2v2 PvP</th><td>4 humans</td><td>Official Team Domination report; not this beta's format</td></tr>
<tr><th scope="row">3v3 PvP</th><td>6 humans if supported</td><td>Preview-based expectation; final queues still need confirmation</td></tr>
<tr><th scope="row">Last Stand</th><td>3 cooperating players</td><td>Official overview; not listed in this beta</td></tr>
</tbody></table>
<p>The newsletter deadline for new applicants was before October 18 and has passed. Existing applicants should check their email; applying does not guarantee selection. Discussion is permitted only under the test NDA. Recording, streaming, screenshots and sharing gameplay footage are prohibited. The announcement does not establish final launch team limits.</p>
<p>
  Use the table below to compare objectives. A format shown in a publisher demonstration is stronger evidence than a preview estimate, but it still does not tell us every launch matchmaking option.
</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Game Mode Name</th>
      <th>Player Capacity</th>
      <th>Primary Objective</th>
      <th>Target Player Base</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Authored Campaign</strong></td>
      <td>Solo or 2-player co-op</td>
      <td>70+ Mission planetary conquest of Kronus</td>
      <td>Narrative &amp; Co-op players</td>
    </tr>
    <tr>
      <td><strong>Annihilation Mode</strong></td>
      <td>1v1 established; complete team queue list pending</td>
      <td>Destroy all enemy headquarters &amp; production bases</td>
      <td>Hardcore RTS purists</td>
    </tr>
    <tr>
      <td><strong>Domination Mode</strong></td>
      <td>2v2 demonstrated in the official report</td>
      <td>Capture &amp; hold Strategic Victory Points for score</td>
      <td>Objective-focused multiplayer players</td>
    </tr>
    <tr><td><strong>Maelstrom</strong></td><td>2v2 PvE demonstrated; complete PvP queue list pending</td><td>Secure dynamically appearing objectives for Victory Points</td><td>Players who prefer shifting objectives</td></tr>
    <tr><td><strong>Last Stand</strong></td><td>3-player co-op confirmed</td><td>Survive escalating waves and progress characters</td><td>Co-op and hero-mode fans</td></tr>
    <tr>
      <td><strong>Skirmish Mode</strong></td>
      <td>Up to 5 AI opponents announced</td>
      <td>Customizable battles against AI</td>
      <td>Practice and custom-match players</td>
    </tr>
  </tbody>
</table>
<p><strong>October update:</strong> the <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer">official overview</a> confirms Last Stand's trio and advertises 30 multiplayer maps. Map count does not establish which maps or queues support each team size.</p>

<h2 id="quick-match">How the three Quick Match win conditions differ</h2>
<h3>Annihilation</h3>
<p>Annihilation is the default Quick Match selection. Victory requires destroying every enemy headquarters while protecting your own. Production, territory, and battles matter because they support the final base-destruction objective; they do not replace it.</p>
<h3>Domination</h3>
<p>Domination awards Victory Points to the side controlling more Strategic Positions than its opponent. The mode creates stable locations that both players can identify and contest. A force that wins fights but ignores the scoring condition can still lose.</p>
<h3>Maelstrom</h3>
<p>Maelstrom also uses Victory Points, but objectives appear dynamically around the map. The shifting target rewards mobility, scouting, and the ability to abandon one area for another. Read the dedicated <a href="/blog/dawn-of-war-4-maelstrom-mode-guide">Maelstrom guide</a> for the confirmed win condition and remaining unknowns.</p>

<h2 id="team-sizes">Does Dawn of War 4 support 1v1, 2v2, 3v3, or 4v4?</h2>
<p>The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-battlefield-report-2v2-team-domination">official Team Domination report</a> establishes 2v2 with four human participants. Separately, the <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-battlefield-report-2v2-team-skirmish-maelstrom-pve">Maelstrom PvE report</a> describes two developers teaming up against AI. Reputable previews support a medium-confidence expectation of 3v3, but we have not verified a complete official PvP lobby table. Do not assume 4v4 support.</p>
<p>The October test confirms 1v1 availability, not a complete launch queue list. Keep the beta's limited scope separate from expectations about team games.</p>

<h2>Custom match settings</h2>
<p>KING Art Games confirms that Commander rules can be changed in custom settings: Commanders may be produced normally, enabled as starting units, or disabled. The full per-setting limits still need verification.</p>
<p><strong>Beyond the beta:</strong> <a href="https://press.plaion.com/en-EN/NEW-TRAILER-DAWN-OF-WAR-IV-DEPLOYS-MASSIVE-GAME-OVERVIEW">PLAION's October 21 announcement</a> specifies four Skirmish game types and up to five AI opponents. This does not establish six-human PvP support or guarantee that every human/AI team combination is legal.</p>

<h2 id="coop-options">2. Campaign Co-op: What Is Confirmed</h2>
<p>
  The 70-plus-mission campaign can be played solo or with one friend. The publisher has not confirmed that partners can freely mix factions inside a campaign, nor has it documented shared Commander cooldowns, so those details remain open until a co-op showcase or launch documentation appears. Our dedicated <a href="/blog/dawn-of-war-4-co-op-campaign-guide">Dawn of War 4 co-op campaign guide</a> separates those confirmed facts from the most reasonable launch expectations.
</p>
<p>For character-based survival instead of story missions, see the <a href="/blog/dawn-of-war-4-last-stand-mode-guide">Last Stand guide</a>, including its confirmed party size and remaining lobby questions.</p>

<h2 id="mode-choice">Which Dawn of War 4 mode should you play?</h2>
<table class="data-table"><thead><tr><th>If you want…</th><th>Start with</th><th>Why</th></tr></thead><tbody><tr><td>A long story with a friend</td><td>Campaign co-op</td><td>70+ missions; two-player support confirmed</td></tr><tr><td>Classic base destruction</td><td>Annihilation</td><td>Default Quick Match condition</td></tr><tr><td>Predictable scoring locations</td><td>Domination</td><td>Control more Strategic Positions</td></tr><tr><td>Changing map objectives</td><td>Maelstrom</td><td>Dynamic objectives award Victory Points</td></tr><tr><td>AI practice and custom rules</td><td>Skirmish</td><td>Non-ranked environment; full settings pending</td></tr><tr><td>Character progression with teammates</td><td>Last Stand</td><td>Co-op waves, skills, and equipment</td></tr></tbody></table>
<p><strong>Bottom line:</strong> Dawn of War IV is not built around one multiplayer format. Quick Match serves competitive players through three objectives, campaign co-op serves narrative pairs, Skirmish supports practice, and Last Stand offers character-based survival. Player-count estimates will be replaced when Deep Silver publishes the final lobby table.</p>
`,
  },
  {
    slug: "dawn-of-war-4-co-op-campaign-guide",
    title: "Dawn of War 4 Co-op Campaign: 2-Player Rules & Tips",
    seoTitle: "Dawn of War 4 Co-op: 2-Player Campaign Guide",
    shortTitle: "Dawn of War 4 Co-op Campaign Guide",
    excerpt: "Dawn of War 4 supports 2-player online co-op across 70+ campaign missions. See confirmed co-op rules, army pairing tips, and Steam Cloud Save guidance.",
    datePublished: "2026-08-13",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "9 min read",
    keywords: ["Dawn of War 4 co-op campaign", "Dawn of War 4 co-op", "Dawn of War 4 campaign multiplayer"],
    officialStatus: "2-Player Co-op Live · Campaign Field Guide",
    sources: [
      { label: "October overview: Last Stand player count", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer" },
      { label: "Dawn of War IV official overview and FAQ", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "What we're building with Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/what-we-re-building-with-warhammer-40-000-dawn-of-war-iv" },
      { label: "How the four campaigns form one story", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/crafting-an-epic-dawn-of-war-iv-story-fit-for-the-warhammer-40-000-universe" },
      { label: "Iron Harvest campaign co-op reference", publisher: "Steam", href: "https://store.steampowered.com/app/826630/Iron_Harvest/" },
    ],
    faqs: [
      { question: "Does Dawn of War 4 have a co-op campaign?", answer: "Yes. Deep Silver confirms that the Dawn of War IV campaign supports both solo and cooperative play. The campaign contains more than 70 missions across four faction storylines." },
      { question: "How many players can play the Dawn of War 4 campaign together?", answer: "The best current answer is two players. Official material confirms campaign co-op, while the site's existing publisher-confirmed summary identifies it as two-player co-op. No four-player campaign has been announced." },
      { question: "Can both players choose different factions in campaign co-op?", answer: "That has not been confirmed. Each campaign belongs to a specific faction storyline, so we expect mission-controlled armies rather than unrestricted cross-faction selection, but the final lobby and army-sharing rules remain unannounced." },
      { question: "Does Dawn of War 4 have co-op outside the campaign?", answer: "Yes. Deep Silver says Skirmish and Last Stand support cooperative play. Competitive team multiplayer also lets players fight alongside teammates, but it is not the same as PvE co-op." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Dawn of War IV has an online co-op campaign and the best confirmed player-count answer is <strong>two players</strong>. More than 70 campaign missions are spread across four connected faction storylines. Deep Silver has not yet explained army sharing, host saves, mission voting, drop-in play, or whether both players control separate bases.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#confirmed">confirmed co-op facts</a> · <a href="#player-count">player count</a> · <a href="#likely-structure">how it may work</a> · <a href="#other-coop">other co-op modes</a> · <a href="#open-questions">unconfirmed details</a></nav>

<h2 id="confirmed">Is the Dawn of War 4 campaign co-op?</h2>
<p>Yes. Deep Silver's official Dawn of War IV FAQ states that Campaign mode supports solo or co-op play, and Steam classifies the game as Online Co-op. This is a launch feature, not a post-release promise. The campaign itself contains more than 70 missions and tells four faction stories—Space Marines, Orks, Necrons, and Adeptus Mechanicus—that contribute to one larger narrative on Kronus.</p>
<p>That confirmation answers the main search question, but not every practical question a pair of players will have. The publisher has not yet shown the campaign lobby or documented how two commanders divide units, structures, resources, story decisions, or progress. We therefore separate facts from expectations instead of turning familiar RTS conventions into invented features.</p>

<table class="data-table">
  <thead><tr><th>Co-op question</th><th>Best current answer</th><th>Evidence status</th></tr></thead>
  <tbody>
    <tr><td><strong>Is campaign co-op available?</strong></td><td>Yes, alongside solo play</td><td>Publisher confirmed</td></tr>
    <tr><td><strong>Campaign party size</strong></td><td>Two players</td><td>Confirmed in current campaign summaries; no larger party announced</td></tr>
    <tr><td><strong>Campaign length</strong></td><td>70+ missions across four storylines</td><td>Publisher confirmed</td></tr>
    <tr><td><strong>Connection type</strong></td><td>Online co-op</td><td>Steam feature listing</td></tr>
    <tr><td><strong>Cross-platform co-op</strong></td><td>Not applicable at present; only Windows PC is announced</td><td>Publisher confirmed platform</td></tr>
    <tr><td><strong>Drop-in/drop-out</strong></td><td>Not announced</td><td>Unknown</td></tr>
  </tbody>
</table>

<h2 id="player-count">How many players does campaign co-op support?</h2>
<p>Plan for a two-player campaign rather than a four-player story mode. The official material confirms co-op, and the published campaign summary identifies it as a two-player experience. Deep Silver has separately announced 1v1, 2v2, and 3v3 support for competitive multiplayer; those team sizes should not be applied to the story campaign.</p>
<p>The distinction also prevents a common misunderstanding. “2v2” means four people divided into opposing competitive teams. “Two-player campaign co-op” means two people working through authored missions together against the mission's AI and scripted objectives. A Steam Online Co-op tag confirms networked cooperation but does not, by itself, prove a particular lobby capacity.</p>

<h2 id="likely-structure">How is Dawn of War 4 co-op likely to work?</h2>
<p>The safest expectation is that both players enter the same authored mission and cooperate with forces permitted by that mission. Dawn of War IV has four distinct faction campaigns rather than a free-form cooperative sandbox, so unrestricted faction mixing would be surprising unless a specific mission supports it. This is an inference from the announced campaign structure, not a confirmed restriction.</p>
<p>KING Art's previous major RTS, <em>Iron Harvest</em>, allowed a friend to master its campaigns side by side in co-op. That precedent makes shared mission play a reasonable comparison because the same studio built both games. It does <strong>not</strong> prove that Dawn of War IV will copy Iron Harvest's save ownership, unit allocation, difficulty scaling, or lobby rules.</p>

<table class="data-table">
  <thead><tr><th>Likely design question</th><th>Practical expectation</th><th>Confidence</th></tr></thead>
  <tbody>
    <tr><td><strong>Do players share one mission?</strong></td><td>Very likely; this is an authored campaign rather than a versus queue</td><td>High</td></tr>
    <tr><td><strong>Can players mix any two factions?</strong></td><td>Probably not by default; campaigns are faction-specific</td><td>Medium-low</td></tr>
    <tr><td><strong>Does each player control separate squads?</strong></td><td>Likely, but the exact unit and base split is unknown</td><td>Medium-low</td></tr>
    <tr><td><strong>Will enemy strength scale?</strong></td><td>Likely in some form, but no scaling rules are published</td><td>Low</td></tr>
    <tr><td><strong>Who owns campaign progress?</strong></td><td>Unknown; wait for the co-op UI or support documentation</td><td>Unknown</td></tr>
  </tbody>
</table>

<p>The campaign includes choices on a world map and missions that can have consequences for other locations. That makes host progression and decision authority especially important. Until KING Art shows the interface, players should not assume that both accounts receive identical story completion or that a guest can resume the same campaign independently.</p>

<h2>What will two players do during a mission?</h2>
<p>The confirmed core systems offer a useful picture even though the control split is unannounced. Players will build bases, capture and upgrade resource points, manage squads, use cover, reinforce units in the field, and protect experienced forces through retreat. A pair could naturally divide attention between economy and combat or operate on different fronts, but that is advice based on RTS structure—not evidence of a formal commander-role system.</p>
<p>Dawn of War IV also treats campaign balance separately from competitive balance. KING Art has said campaign units can remain unusually powerful when that serves the story, even if their multiplayer versions need adjustment. Co-op players should therefore expect authored scenarios and faction fantasy rather than a copy of ranked-match tuning.</p>

<h2 id="other-coop">What other co-op modes are confirmed?</h2>
<p>Campaign is not the only cooperative option. Deep Silver says the other announced modes support co-op as well, giving pairs and groups alternatives when they do not want to advance the story.</p>
<ul>
  <li><strong>Skirmish:</strong> configurable battles with choices such as map, factions, and difficulty. It should be the clearest place to practise with a friend against AI.</li>
  <li><strong>Last Stand:</strong> three-player survival, confirmed in the <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer">October overview</a>. Its party size differs from the campaign.</li>
  <li><strong>Team multiplayer:</strong> 2v2 and 3v3 let friends join the same side against human opponents. This is cooperative teamwork, but it is PvP rather than campaign or Skirmish co-op.</li>
</ul>
<p>Compare all competitive objectives and capacities in the <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a>. Players who prefer hero progression over full army control can use the <a href="/blog/dawn-of-war-4-last-stand-mode-guide">Last Stand guide</a>.</p>

<h2 id="open-questions">What has not been confirmed?</h2>
<ul>
  <li>Whether campaign co-op supports drop-in/drop-out joining or requires a lobby before each mission.</li>
  <li>Whether both players receive achievements, unlocks, and independent campaign completion.</li>
  <li>How units, buildings, Commanders, resources, and population capacity are divided.</li>
  <li>Who selects world-map missions and makes narrative choices.</li>
  <li>Whether difficulty or enemy numbers scale for a second player.</li>
  <li>Whether pause, save, replay, and checkpoint behavior changes online.</li>
  <li>Whether campaign co-op requires both players to own the same premium story content.</li>
</ul>
<p>These omissions are not signs that the feature is missing; they are details the publisher material available to this archive does not document. This guide will replace expectations with publisher-confirmed answers as official details are published, and readers should check current support material before assuming a rule.</p>

<h2>Should you buy Dawn of War 4 primarily for co-op?</h2>
<p>The confirmed foundation is substantial: a two-player campaign spanning a 70-plus-mission package, plus cooperative Skirmish and Last Stand. That is enough to treat co-op as a major part of the game rather than a small bonus. It is not enough to promise seamless guest progression or unrestricted faction combinations.</p>
<p><strong>Bottom line:</strong> two friends can plan to play the Dawn of War IV story together online. If shared saves, drop-in play, or DLC ownership rules are deal-breakers, verify them in current publisher or Steam documentation before buying two copies.</p>
`,
  },
  {
    slug: "dawn-of-war-4-cover-retreat-reinforcement-guide",
    title: "Dawn of War 4 Cover, Retreat & Reinforcement Explained",
    seoTitle: "Dawn of War 4 Cover and Retreat Guide",
    shortTitle: "Cover, Retreat & Reinforcement Guide",
    excerpt: "Learn how Dawn of War 4 cover, retreat, and on-field reinforcement work, including faction exceptions and the tactical choices confirmed by developers.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "6 min read",
    keywords: ["Dawn of War 4 cover", "Dawn of War 4 retreat", "Dawn of War 4 reinforcement"],
    officialStatus: "Mechanics confirmed by developer AMA",
    sources: [
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
    ],
    faqs: [
      { question: "How does cover work in Dawn of War 4?", answer: "Cover reduces incoming ranged damage. Maps include directional cover and garrisonable structures, while melee attacks and some Wargear can force units out of cover or negate its protection." },
      { question: "Can you cancel a retreat in Dawn of War 4?", answer: "Yes, but not immediately. The retreat icon changes from red to yellow after a period of time; once it is yellow, the retreat order can be cancelled." },
      { question: "Do Necrons use cover?", answer: "No. Developers say Necrons do not use the normal cover system. Their faction instead has a distinct approach to preservation and on-field reinforcement." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Cover reduces ranged damage, retreat trades temporary control for safer repositioning, and on-field reinforcement spends resources to keep squads combat-ready. These systems are confirmed, but exact damage reductions, timers, and resource costs have not been published.</div>

<h2>How the three preservation systems compare</h2>
<p>Dawn of War IV rewards keeping experienced squads alive. Cover, retreat, and on-field reinforcement all support that goal, but each solves a different battlefield problem. The comparison below uses the developer’s July 2026 multiplayer AMA and avoids assigning unannounced numerical values.</p>
<table class="data-table">
  <thead><tr><th>Mechanic</th><th>Primary use</th><th>Main trade-off</th><th>Confirmed exception</th></tr></thead>
  <tbody>
    <tr><td><strong>Cover</strong></td><td>Reduce ranged damage while holding a position</td><td>Melee and anti-cover Wargear can dislodge squads</td><td><a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons</a> do not use cover</td></tr>
    <tr><td><strong>Retreat</strong></td><td>Escape melee or reposition toward production</td><td>Temporary loss of unit control</td><td>Order becomes cancellable after the icon turns yellow</td></tr>
    <tr><td><strong>On-field reinforcement</strong></td><td>Replace squad models without leaving the field</td><td>Can drain the economy during prolonged fights</td><td>Necrons use a distinctive variant</td></tr>
  </tbody>
</table>

<h2>Directional cover and garrisonable structures</h2>
<p>Directional cover protects a squad from the relevant approach, so facing and flanking matter. Garrisonable structures provide protection from all directions. The developers describe cover as an optimization rather than an automatic win condition: it can swing an otherwise close engagement, but positioning, weapons, abilities, and matchups still matter.</p>
<p>Faction asymmetry changes how players create safe positions. <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks</a> can construct their own cover, while the <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus</a> can build a garrisonable structure. Necrons sit outside this normal cover loop entirely.</p>

<h2>What breaks or bypasses cover?</h2>
<ul>
  <li><strong>Melee contact:</strong> engaging a ranged squad in melee forces it out of cover.</li>
  <li><strong>Specialized Wargear:</strong> developers specifically name Flamers and grenades as examples that can negate cover.</li>
  <li><strong>Flanking:</strong> directional protection makes the angle of attack important even before special weapons enter the fight.</li>
</ul>

<h2>When retreat becomes a tactical commitment</h2>
<p>Retreat moves units toward their closest production structure while reducing the damage they take. During the first stage, the retreat icon is red and the order is committed. After it changes to yellow, the player may cancel and regain control. This creates a choice between staying long enough to deal more damage and leaving early enough to preserve veterancy.</p>
<p>The opposing player also faces a decision: commit focus fire and abilities to chase the retreating unit, or stop the chase and use the opening to capture territory. See the broader <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a> for the objectives that can make territory more valuable than a risky pursuit.</p>

<h2>Why reinforcement is powerful but expensive</h2>
<p>On-field reinforcement lets players invest resources directly into an active engagement. Auto-reinforce can make squads significantly harder to remove, but placing too many units on automatic replacement can consume resources needed for production, upgrades, or tech. It is a battlefield advantage tied directly to economy management—not free healing.</p>

<h2>How faction asymmetry changes preservation</h2>
<p>The same preservation tool does not carry identical value for every army. <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a> field elite squads whose veterancy may make a successful retreat especially valuable. Orks can push infrastructure forward and create cover, shortening the distance between production and battle. Adeptus Mechanicus units operate around a connected Noosphere that can reward holding prepared territory. Necrons skip normal cover and receive a distinct reinforcement implementation.</p>
<p>Those descriptions come from official previews, but the relative value is an editorial interpretation. Final unit prices, reinforcement rates, retreat paths, and veterancy bonuses will determine whether preservation-heavy play is economically optimal in a specific matchup.</p>

<h2>A practical decision framework</h2>
<ol>
  <li><strong>Before contact:</strong> identify directional cover, garrisons, the closest production structure, and the route an enemy melee unit could use.</li>
  <li><strong>During contact:</strong> compare the cost of reinforcing with the value of holding the position. Auto-reinforce should be an active economic decision.</li>
  <li><strong>At the retreat threshold:</strong> leave enough time for the squad to survive the forced movement period. Waiting for one more attack may trade veterancy for little gain.</li>
  <li><strong>After disengaging:</strong> decide whether to cancel once the icon turns yellow, continue to safety, or redirect fresh units to protect the route.</li>
</ol>
<p>This framework is designed for new RTS players who need a repeatable question sequence. It is not a substitute for matchup data; this archive does not test matchups itself and will only add such data from official notes or cited reporting with a stated method.</p>

<h2>Common mistakes to avoid</h2>
<ul>
  <li><strong>Treating cover as invulnerability:</strong> it reduces ranged damage but can be bypassed by angle, melee, and specialized Wargear.</li>
  <li><strong>Retreating every unit together:</strong> a total withdrawal may concede an objective even when only one damaged squad needs to leave.</li>
  <li><strong>Leaving auto-reinforce on by default:</strong> replacing models across several squads can consume the resources intended for tech progression.</li>
  <li><strong>Chasing every retreat:</strong> a failed pursuit can pull units away from Strategic Positions or a newly appearing Maelstrom objective.</li>
</ul>
<div class="recommendation-box"><h3>What documented evidence would settle</h3><ul><li>Cover reduction by weapon class.</li><li>The red-to-yellow retreat timing.</li><li>Reinforcement cost in and out of combat.</li><li>The Necron-specific reinforcement rules.</li></ul><p>Until official notes or cited reporting publish these values, this guide leaves them unquantified rather than estimating them.</p></div>
`,
  },
  {
    slug: "dawn-of-war-4-maelstrom-mode-guide",
    title: "Dawn of War 4 Maelstrom Mode: Objectives Explained",
    seoTitle: "Dawn of War 4 Maelstrom Mode Guide",
    shortTitle: "Maelstrom Mode Guide",
    excerpt: "Dawn of War 4 Maelstrom mode uses dynamically appearing objectives. Learn its confirmed win condition, how it differs from Domination, and what remains TBA.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "5 min read",
    keywords: ["Dawn of War 4 Maelstrom mode", "Dawn of War IV Maelstrom", "Dawn of War 4 multiplayer objectives"],
    officialStatus: "Quick Match mode confirmed",
    sources: [
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
    ],
    faqs: [
      { question: "What is Maelstrom mode in Dawn of War 4?", answer: "Maelstrom is a Quick Match win condition where players secure objectives that dynamically appear across the map to earn Victory Points." },
      { question: "How is Maelstrom different from Domination?", answer: "Domination is built around holding more Strategic Positions than the opponent. Maelstrom instead moves attention toward objectives that appear dynamically during the match." },
      { question: "Is Maelstrom available in ranked matchmaking?", answer: "The developer confirms it as a selectable Quick Match mode. A separate ranked rule set, map pool, team-size limit, and scoring values have not yet been detailed." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Maelstrom is one of three confirmed Dawn of War IV Quick Match modes. Players gain Victory Points by securing objectives that dynamically appear across the map, forcing armies to respond to changing priorities.</div>

<h2>Maelstrom win condition at a glance</h2>
<p>The developers list Maelstrom beside Annihilation and Domination in the Quick Match selector. Annihilation is the default, but players can choose any or all of the available conditions when matchmaking. The official description confirms dynamic objectives and Victory Points; it does not yet publish score thresholds, objective duration, spawn logic, or supported team sizes.</p>
<table class="data-table">
  <thead><tr><th>Quick Match mode</th><th>Confirmed objective</th><th>Likely source of pressure</th></tr></thead>
  <tbody>
    <tr><td><strong>Annihilation</strong></td><td>Destroy every enemy headquarters and protect your own</td><td>Base defense and finishing attacks</td></tr>
    <tr><td><strong>Domination</strong></td><td>Hold more Strategic Positions to gain Victory Points</td><td>Persistent territorial control</td></tr>
    <tr><td><strong>Maelstrom</strong></td><td>Secure dynamically appearing objectives for Victory Points</td><td>Rapid movement between changing locations</td></tr>
  </tbody>
</table>

<h2>Why dynamic objectives change an RTS match</h2>
<p>A fixed objective lets players build a plan around known terrain. A dynamic objective can pull armies away from established firing lines, expose an expansion, or create a short window in which mobility matters more than raw defensive strength. That conclusion is an editorial inference from the confirmed rule—not a published balance claim.</p>
<p>The four <a href="/blog/dawn-of-war-4-tier-list-factions-units">launch factions</a> approach map movement differently. Ork construction and pressure, Space Marine orbital deployment, Necron teleport infrastructure, and the Adeptus Mechanicus Noosphere could all shape how players respond. Exact Maelstrom strategies require documented maps and scoring rules, which the official material available to this archive does not yet provide.</p>

<h2>Three decisions players should expect</h2>
<ol>
  <li><strong>Contest or trade:</strong> decide whether the new objective is worth leaving a defended position.</li>
  <li><strong>Commit or delay:</strong> send the full army, a screening force, or abilities that buy time.</li>
  <li><strong>Score or punish:</strong> attack the objective itself or strike the opponent’s exposed base and economy.</li>
</ol>
<p>These are general RTS decision patterns, not tested Dawn of War IV build orders. This archive will only replace them with map-specific evidence from official notes or cited reporting, not from its own replay testing—the author has not played the game.</p>

<h2>What is still unconfirmed</h2>
<ul><li>Victory Point totals and scoring rate.</li><li>How long each dynamic objective remains active.</li><li>Whether objective locations can repeat.</li><li>Final player and team-size limits.</li><li>Ranked matchmaking and tournament rules.</li></ul>

<h2>How Maelstrom may affect each faction</h2>
<p>The following section is a source-based interpretation, not tested balance advice. Space Marine buildings can deploy from orbit within vision, with longer deployment times farther from headquarters. That could help establish infrastructure around a newly important area, but visible deployment markers can warn opponents. Ork infantry can construct inexpensive armed buildings, potentially supporting pressure across a wider map.</p>
<p>Necron Tomb Pylons allow forces to teleport from headquarters, while the Power Matrix is tied to their economy and unit empowerment. Adeptus Mechanicus structures form a Noosphere Network that unlocks stronger options and benefits units within its influence. A moving-objective mode may therefore create a tension between defending established networks and contesting points beyond them.</p>

<h2>Maelstrom preparation without inventing a build order</h2>
<p>Before official maps and numbers exist, players can still practice decision-making in other RTS games. The transferable skill is not memorizing an opening; it is reading the map, preserving a mobile reserve, and evaluating whether an objective is worth the opportunity cost.</p>
<ul>
  <li><strong>Keep reconnaissance active:</strong> a dynamic objective is more valuable when you also know which route the opponent is using.</li>
  <li><strong>Avoid one immobile army group:</strong> a small screening force may delay a capture while the main army protects production.</li>
  <li><strong>Track the win condition:</strong> an objective matters because of Victory Points, not merely because a fight is available there.</li>
  <li><strong>Preserve retreat routes:</strong> contesting a temporary location is less useful if the entire force becomes trapped afterward.</li>
</ul>

<h2>What documented evidence would settle</h2>
<table class="data-table">
  <thead><tr><th>Question</th><th>Why it matters</th><th>Evidence needed</th></tr></thead>
  <tbody>
    <tr><td>Where can objectives appear?</td><td>Determines scouting paths and defensive reach</td><td>Cited reporting across maps, with version stated</td></tr>
    <tr><td>How are Victory Points awarded?</td><td>Sets the value of contesting versus trading</td><td>Score changes with timestamps</td></tr>
    <tr><td>How long does an objective persist?</td><td>Controls whether slow armies can respond</td><td>Spawn and expiry timing</td></tr>
    <tr><td>Can objectives overlap or repeat?</td><td>Affects long-term map control</td><td>Full-match objective sequence</td></tr>
  </tbody>
</table>
<p>For all announced formats, compare the complete <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">Dawn of War IV multiplayer modes</a>. For the mechanics used to preserve squads while rotating across the map, read the <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover and retreat guide</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-year-one-roadmap-dlc",
    title: "Dawn of War 4 Year One Roadmap: Free & Paid DLC",
    seoTitle: "Dawn of War 4 Year One DLC Roadmap",
    shortTitle: "Year One DLC Roadmap",
    excerpt: "Compare Dawn of War 4's base game, free Year One updates and paid story expansions. Check Crusade timing, Commander Edition access and what remains undated.",
    datePublished: "2026-08-02",
    dateModified: "2026-10-22",
    author: "Jerry Thomas",
    category: "Pre-order & Editions",
    readTime: "6 min read",
    keywords: ["Dawn of War 4 DLC roadmap", "Dawn of War 4 Year One expansion", "Dawn of War 4 Crusade mode"],
    officialStatus: "Year One plan confirmed by publisher",
    sources: [
      { label: "Year 1 Expansion content and release status", publisher: "Steam", href: "https://store.steampowered.com/app/4759250/Warhammer_40000_Dawn_of_War_IV_Year_1_Expansion/" },
      { label: "October game overview: post-launch plans", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer" },
      { label: "Original Crusade systems reveal", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/crusade-mode-returns-in-warhammer-40-000-dawn-of-iv" },
      { label: "Release date update and revised roadmap", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/release-date-update" },
      { label: "Original editions and DLC plan", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-s-release-date-pre-order-dlc-plans-confirmed" },
      { label: "Dawn of War IV Steam listing", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "What free DLC is planned for Dawn of War 4?", answer: "Deep Silver still plans free Crusade mode, new map packs, a mission editor, and additional Commander scenarios for Last Stand and Crusade. The August delay moved the post-launch rollout into 2027; individual dates remain TBA." },
      { question: "What paid DLC is in the Year One expansion?", answer: "The two announced premium releases are the Blood Ravens Story Prologue and Aftermath, a campaign expansion that introduces an additional faction." },
      { question: "Does the Commander Edition include the Year One DLC?", answer: "Yes. The publisher says Commander Edition owners receive the announced free and paid DLC, alongside the base game and digital soundtrack." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Updated roadmap:</strong> Dawn of War IV's move to December 3 also shifted its post-launch calendar. Free modes, maps, editing tools and scenarios plus two premium story releases remain planned, with the rollout now moving through 2027. Exact dates remain unannounced.</div>

<h2>What the October update means for your purchase</h2>
<p><strong>Checked October 22:</strong> the <a href="https://store.steampowered.com/app/4759250/Warhammer_40000_Dawn_of_War_IV_Year_1_Expansion/">Year 1 Expansion Steam listing</a> still gives its release as “Coming soon.” It separates free modes, maps, Commanders and the Mission Editor from the two story expansions. Inclusion in a bundle is not proof that its content is ready to play.</p>
<table class="data-table">
<caption>What to check before choosing an edition</caption>
<thead><tr><th scope="col">Your priority</th><th scope="col">What to compare</th><th scope="col">Do not assume</th></tr></thead>
<tbody>
<tr><th scope="row">Playing the base game</th><td>Standard versus Commander inclusions</td><td>That free future updates require the premium edition</td></tr>
<tr><th scope="row">Playing earlier</th><td>The base game's early-unlock terms</td><td>That an early-unlock badge dates every DLC</td></tr>
<tr><th scope="row">More story content</th><td>Bundle premium versus future separate prices</td><td>That buying now guarantees immediate expansion access</td></tr>
<tr><th scope="row">Crusade or editing tools</th><td>Feature-specific release announcements</td><td>That a systems preview is a delivery date</td></tr>
</tbody></table>

<h2>Confirmed Dawn of War 4 DLC roadmap</h2>
<p>Deep Silver describes the post-launch plan as the Year One Expansion. After delaying the base game from September 17 to December 3, the publisher also issued a revised roadmap. It separates free updates available to game owners from two premium story packages included with the Commander Edition or sold separately. This page records announced content without inventing exact dates from the roadmap artwork.</p>
<table class="data-table">
  <thead><tr><th>Content</th><th>Type</th><th>Confirmed window or status</th><th>What the publisher says</th></tr></thead>
  <tbody>
    <tr><td><strong>Crusade mode</strong></td><td>Free</td><td>Revised 2027 rollout; exact date TBA</td><td>Post-launch game mode</td></tr>
    <tr><td><strong>Map packs</strong></td><td>Free</td><td>Revised 2027 rollout; exact dates TBA</td><td>New maps</td></tr>
    <tr><td><strong>Mission editor</strong></td><td>Free</td><td>Revised 2027 rollout; exact date TBA</td><td>Player-facing mission creation tool</td></tr>
    <tr><td><strong>Commander scenarios</strong></td><td>Free</td><td>Revised 2027 rollout; exact dates TBA</td><td>New scenarios for Last Stand and Crusade</td></tr>
    <tr><td><strong>Blood Ravens Story Prologue</strong></td><td>Premium</td><td>Date TBA</td><td>Story leading into the main campaign</td></tr>
    <tr><td><strong>Aftermath</strong></td><td>Premium</td><td>Date TBA</td><td>Campaign expansion plus an additional faction</td></tr>
  </tbody>
</table>

<h2>What is free for all game owners?</h2>
<p>The publisher groups Crusade, maps, the mission editor, and Commander scenarios under free DLC. “Free” does not mean every feature arrives on launch day: following the base-game delay, the revised schedule places this work in the 2027 post-launch period. The order and individual dates are not yet public.</p>
<p>Crusade is separate from the story campaign and Quick Match. Its <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/crusade-mode-returns-in-warhammer-40-000-dawn-of-iv">earlier feature reveal</a> already described a turn-based map and persistent Strike Forces. However, that older article still references the superseded September launch. The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer">October overview</a> places Crusade in post-launch Year One updates. See our <a href="/blog/dawn-of-war-4-crusade-mode-guide">Crusade guide</a> for the announced systems, not a promise of day-one access.</p>

<h2>What are the two premium expansions?</h2>
<h3>Blood Ravens Story Prologue</h3>
<p>The prologue follows a Blood Ravens strike force travelling to Aurelia and expands on events before the main campaign. It is included with Commander Edition and will also be sold separately.</p>
<h3>Aftermath</h3>
<p>Aftermath continues the campaign and adds a new playable faction. The faction identity, roster, campaign length, and release date have not been announced. Any named-faction prediction should therefore be treated as speculation.</p>

<h2>Standard or Commander Edition for DLC?</h2>
<p>Standard Edition includes the base game, while Commander Edition packages the base game, both premium releases, the digital soundtrack, and the three-day early unlock offered to pre-purchasers. Use our <a href="/blog/dawn-of-war-4-release-date-editions-early-access">edition comparison</a> for current US Steam pricing and the exact inclusions.</p>

<h2>What the roadmap does not promise</h2>
<p>A roadmap describes current plans, not a guarantee that every feature will ship on the first possible date. Deep Silver revised the schedule when it moved the base game to December, but has not assigned a precise public release date to each free update or either premium DLC.</p>
<ul>
  <li>No exact launch date for Crusade mode.</li>
  <li>No number or names for the free maps.</li>
  <li>No published specification for the mission editor.</li>
  <li>No scenario count for Last Stand or Crusade.</li>
  <li>No identity or roster for the Aftermath faction.</li>
  <li>No separate price for either premium DLC at the time of this update.</li>
</ul>

<h2>How to evaluate the Year One expansion</h2>
<p>Players interested mainly in the launch campaign can safely judge the Standard Edition on the base game alone. Players who already expect to play both story expansions can compare the Commander Edition premium with the eventual separate DLC prices. Until those standalone prices are public, claims that one option is definitively cheaper are premature.</p>
<p>The free content should not be counted as exclusive Commander Edition value because the publisher says it is free. Commander owners receive it, but so do other game owners. The commercial difference comes from the early unlock, digital soundtrack, Blood Ravens Story Prologue, Aftermath, and the new faction bundled with Aftermath.</p>

<h2>Roadmap tracking checklist</h2>
<table class="data-table">
  <thead><tr><th>Update to watch</th><th>What Kronus Archive will verify</th></tr></thead>
  <tbody>
    <tr><td>Crusade release announcement</td><td>Delivery date, final rules and co-op capacity against the earlier systems preview</td></tr>
    <tr><td>Mission editor showcase</td><td>Sharing, scripting, map support, and platform requirements</td></tr>
    <tr><td>Premium DLC store pages</td><td>Standalone prices, dates, and exact inclusions</td></tr>
    <tr><td>Aftermath faction reveal</td><td>Name, mechanics, commanders, units, and campaign scope</td></tr>
  </tbody>
</table>
<p>This page will change only when an official publisher announcement or store listing changes the record. Rumors and unnamed leaks will not be added to the confirmed roadmap table.</p>
<div class="recommendation-box"><h3>Before you buy</h3><ul><li>Compare the bundle price with buying the premium DLC separately once prices are announced.</li><li>Do not assume every roadmap item arrives at once.</li><li>Recheck Steam because regional pricing and the pre-purchase discount can change.</li></ul></div>
`,
  },
  {
    slug: "dawn-of-war-4-orks-faction-guide",
    title: "Dawn of War 4 Orks Guide: Units, Build Order & Waaagh!",
    seoTitle: "Dawn of War 4 Orks Guide: Units, Build Order & Waaagh!",
    shortTitle: "Orks Units & Build Order Guide",
    excerpt: "Master Dawn of War 4 Orks: unit roles, Gretchin-to-Burna opening build order, Waaagh! energy mechanics, and Gorgutz tips for campaign and multiplayer.",
    datePublished: "2026-08-02",
    dateModified: "2026-12-25",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "8 min read",
    keywords: ["Dawn of War 4 Orks guide", "how to play Orks Dawn of War 4", "Dawn of War 4 Ork units", "Dawn of War 4 Ork build order", "Dawn of War 4 Waaagh mechanic"],
    officialStatus: "Live Launch Playbook · Units & Opening Build Order (Dec 9)",
    sources: [
      { label: "Faction Deep Dive — Orks", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-orks" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "October 23 preview scope and closed-beta restrictions", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/game-overview-trailer-previews-closed-beta" },
    ],
    faqs: [
      { question: "How does the Ork Waaagh! work in Dawn of War 4?", answer: "Fielding Orks, building Waaagh! Towers/Banners, and scoring kills fills the Waaagh! meter. Triggering Waaagh! boosts combat momentum and at max charge unlocks massive free unit reinforcements (such as Boyz drops) to overwhelm enemy lines." },
      { question: "Who are the Ork commanders in Dawn of War 4?", answer: "The official faction preview names returning Warboss Gorgutz and the new Beast Snagga Boss Guzcutta. Guzcutta later unlocks a Squigosaur mount during the campaign." },
      { question: "Can Orks build cover?", answer: "Yes. Developers confirm that Orks can construct their own cover, supporting their ability to expand and bring infrastructure closer to the front." },
      { question: "Are Orks a good first faction in Dawn of War 4?", answer: "For a first campaign, Orks are our provisional recommendation over Adeptus Mechanicus if you prefer expansion and direct combat to managing a connected base. This is a playstyle recommendation informed by public previews, not a multiplayer tier ranking or a claim that careless attacks are safe." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Dawn of War 4 Orks suit players who want affordable armies, forward expansion, and fights that build toward a Waaagh! payoff. For a first campaign, they are our provisional pick over Adeptus Mechanicus if connected-base management sounds less appealing than taking the initiative. That is a playstyle recommendation, not a competitive strength ranking.</div>
<p><strong>Updated December 25, 2026 (Patch 2 Live):</strong> Following Patch 2&apos;s Ork and Walker rebalancing, Orks remain a relentless <strong>A-Tier</strong> pressure faction built around fast expansion, armed outposts, and escalating Waaagh! power spikes.</p>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#how-to-play-orks">how to play Orks</a> · <a href="#orks-waaagh">Waaagh!</a> · <a href="#orks-units">units</a> · <a href="#orks-commanders">Commanders</a> · <a href="#orks-decisions">beginner decisions</a></nav>

<h2 id="how-to-play-orks">How to Play Orks in Dawn of War 4 (Step-by-Step)</h2>
<ol>
  <li><strong>Early Game (0:00–3:00):</strong> Train early <strong>Gretchin</strong> workers to sprawl cheap armed structures and <strong>Waaagh! Towers</strong> while pushing map nodes with <strong>Slugga Boyz</strong> and cover-melting <strong>Burna Boyz</strong>.</li>
  <li><strong>Mid Game (3:00–8:00):</strong> Stay aggressive—Orks build veterancy faster than other armies. Tech into <strong>Boyz Hutch / Pigdok&apos;s Lab</strong> for <strong>Lootas</strong> and <strong>Deff Dreads</strong>, and time your maxed <strong>Waaagh!</strong> charge to flood objectives with free reinforcements.</li>
  <li><strong>Late Game (8:00+):</strong> Break fortified choke points with armored <strong>Meganobz</strong> and the super-heavy <strong>Gorkanaut</strong> walker supported by Boyz screens.</li>
</ol>

<h2 id="orks-preview">Patch 2 Ork Meta &amp; Campaign Overview</h2>
<p><strong>Confirmed preview scope:</strong> Deep Silver's <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/game-overview-trailer-previews-closed-beta">October 23 roundup</a> says press access included the full Ork and Adeptus Mechanicus campaigns, with over 30 missions across branching storylines. That is not 30 missions per faction, and the press build is distinct from the NDA-restricted closed beta.</p>
<p><strong>Reported hands-on:</strong> <a href="https://www.pcgamer.com/games/rts/ive-played-2-of-dawn-of-war-4s-campaigns-and-theyre-everything-i-hoped-theyd-be/">Fraser Brown's October 21 PC Gamer preview</a> finds Orks straightforward to start with, but warns that blind attacks can lose an army quickly. It also describes a campaign split between rival Ork leaders, with both shared and distinct missions. <a href="https://www.polygon.com/dawn-of-war-4-preview/">Polygon's preview</a> independently reports that the developers recommend the Ork campaign first.</p>
<p><strong>Our recommendation:</strong> Start with the prologue, then choose Orks to learn expansion, scouting, and squad preservation before adding AdMech's network dependencies. Confidence is moderate: the recommendation concerns campaign learning, not ranked difficulty. Do not buy or choose this faction on an assumed win-rate advantage.</p>

<h2>How the Orks play in Dawn of War 4</h2>
<p>Orks are one of four confirmed <a href="/blog/dawn-of-war-4-tier-list-factions-units">launch factions</a>. Deep Silver’s faction preview positions them as an aggressive army that expands through fighting and looting. Their roster can add models and unlock weapons or upgrades early, while many units and structures sit among the game’s cheaper options.</p>
<table class="data-table">
  <thead><tr><th>Confirmed feature</th><th>Battlefield meaning</th><th>Still unknown</th></tr></thead>
  <tbody>
    <tr><td><strong>Waaagh! meter</strong></td><td>Build momentum through army size and kills, then activate a combat boost</td><td>Meter values, duration, and exact bonuses</td></tr>
    <tr><td><strong>Low-cost units and buildings</strong></td><td>Supports expansion and a larger battlefield presence</td><td>Costs and economic breakpoints</td></tr>
    <tr><td><strong>Infantry construction</strong></td><td>Almost any Ork infantry can build armed structures</td><td>Build times and structure-specific limits</td></tr>
    <tr><td><strong>Self-built cover</strong></td><td>Creates protection closer to the frontline</td><td>Durability and placement restrictions</td></tr>
  </tbody>
</table>

<h2 id="orks-waaagh">How the Waaagh! meter works</h2>
<p>The <a href="https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-orks">official faction deep dive</a> describes a meter fed by army presence and kills, with an activated boost to fighting units. This is the developer's high-level explanation, not a complete specification of every Waaagh! interaction.</p>
<p><strong>Live Launch Meta (Patch 1.0):</strong> Orks sit cleanly at <strong>A-Tier</strong>. Open with early <strong>Gretchin</strong> into <strong>Slugga/Burna Boyz</strong> and Waaagh! Towers to snowball momentum before elite armies finish teching, then close matches with the super-heavy <strong>Gorkanaut</strong>. Check exact opening steps in our <a href="/blog/dawn-of-war-4-build-orders-all-factions">Orks Build Order Guide</a> or browse Ork counters in our <a href="/tools/unit-database">Unit &amp; Counter Database</a>.</p>
<p>The strategic lesson is timing. Triggering Waaagh! without enough units in contact may waste part of its value; waiting too long risks losing the squads that charged it. Exact activation rules require launch testing, so this is a decision framework rather than a finished build order.</p>

<h2 id="orks-units">Confirmed Ork units and roles</h2>
<ul>
  <li><strong>Flash Gitz:</strong> powerful ranged infantry using Snazzguns to pressure defensive lines.</li>
  <li><strong>Squighog Boyz:</strong> relatively fast mounted fighters designed to strike and create gaps in a frontline.</li>
  <li><strong>Meganobz:</strong> the official deep dive names a choice between Kombi-Rokkits for longer-range fire and Kombi-Skorchas for short-range area damage. Choose for the threat you can identify, rather than assuming one upgrade is always best.</li>
  <li><strong>Slugga Boyz:</strong> can use a Burna that is particularly effective against clustered units.</li>
</ul>
<p>This list is not presented as the complete launch roster. Unit costs, production tiers, upgrades, and counters can change during final balancing.</p>

<h2 id="orks-commanders">Gorgutz and Guzcutta</h2>
<p>Warboss Gorgutz returns from earlier Dawn of War games and appears at the start of Dawn of War IV. The campaign also introduces Guzcutta, a Beast Snagga Boss designed as an emerging rival. Guzcutta begins on foot and later unlocks a Squigosaur he can ride, effectively changing how the commander enters battle.</p>
<p>The official deep dive describes Gorgutz as a slower Mega Armour fighter with melee and ranged options, while Guzcutta gains mobility with his mount. For a spoiler-light choice, favor Gorgutz if the heavy Warboss identity appeals to you, or Guzcutta for Beast Snagga flavor and mounted aggression. Neither description establishes the stronger campaign branch.</p>
<p>Outside campaigns, the developer says multiplayer commanders are generic faction units selected before a match and normally produced from headquarters after unlocks. Named campaign characters should therefore not automatically be treated as standard multiplayer commander options.</p>

<h2>Buildings, forward pressure, and economy</h2>
<p>The multiplayer developers say almost any Ork infantry can build structures. Those buildings are relatively cheap and always armed, making “base crawling” a natural part of the faction: production can move closer to the fighting while new structures also threaten nearby enemies. Forward production shortens reinforcement travel, but it also places economic assets where opponents can attack them.</p>
<p><strong>Construction clarification:</strong> The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer">developer AMA</a> describes infantry initiating construction; Press Start describes Gretchin working while an Ork is nearby and staffing completed weapons. These accounts may describe different parts of the same process. Check builder proximity in the available build before assuming an unattended forward structure will finish.</p>
<p>Orks can additionally build their own cover. Combined with armed structures, that suggests a faction identity based on turning newly captured territory into a fighting position. We have not verified final construction ranges, damage, durability, or refund rules, so this is positioning advice rather than a numerical model.</p>

<h2>How Orks interact with core multiplayer systems</h2>
<ul>
  <li><strong>Cover:</strong> Orks can create cover rather than relying only on map placement.</li>
  <li><strong>Retreat:</strong> like other cover-using factions, Ork squads can preserve experience by disengaging toward production.</li>
  <li><strong>On-field reinforcement:</strong> adding models supports the faction’s numbers, but continuous replacement can pressure the economy.</li>
  <li><strong>Anti-mass tools:</strong> the developer names the Slugga Boyz’ Burna as a weapon suited to clustered enemies.</li>
  <li><strong>Faction Stratagem:</strong> the AMA confirms a faction-level ability independent of Commander selection. Preview reports now describe Ork ability interactions, but do not establish a complete final multiplayer loadout.</li>
</ul>

<h2 id="orks-decisions">Beginner decisions: pressure without wasting your army</h2>
<p>The following is our decision framework based on the systems above, not a tested opening. It gives you a next action without inventing costs, timings, or damage breakpoints.</p>
<table class="data-table">
  <caption>Ork decision checklist — editorial advice, not a build order</caption>
  <thead><tr><th scope="col">Situation</th><th scope="col">First decision</th><th scope="col">Mistake to avoid</th></tr></thead>
  <tbody>
    <tr><td>You have numbers but cannot see the defense</td><td>Scout the approach before committing; identify what your weapons need to answer</td><td>Confusing cheap replacements with a cost-free attack</td></tr>
    <tr><td>A forward objective is contested</td><td>Secure the approach before investing in nearby production</td><td>Adding another asset the same enemy force can destroy</td></tr>
    <tr><td>Waaagh! is available</td><td>Check whether the army can actually engage and follow through</td><td>Activating while most squads are still traveling</td></tr>
    <tr><td>Replacements consume your resources</td><td>Compare holding this fight with retreating and preserving an upgrade budget</td><td>Keeping every squad on automatic reinforcement regardless of the objective</td></tr>
  </tbody>
</table>
<p>Cheap units give you more opportunities to recover, not permission to ignore terrain or counters. If you enjoy this cycle of scouting, expanding, and choosing when to commit, Orks are a sensible first campaign choice. If you prefer protecting connections and setting up ranged engagements, compare the <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus guide</a>.</p>

<h2>Ork strengths, risks, and launch questions</h2>
<div class="recommendation-box"><h3>What to watch</h3><ul><li><strong>Strength:</strong> pressure from numerous affordable units and armed forward structures.</li><li><strong>Strength:</strong> Waaagh! converts existing momentum into a timed combat advantage.</li><li><strong>Risk:</strong> an economy spread across forward structures may be exposed to focused attacks.</li><li><strong>Verify at launch:</strong> Waaagh! thresholds, expansion timings, unit caps, reinforcement costs, and anti-vehicle options.</li></ul></div>
<p>For positioning fundamentals, see the <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover, retreat, and reinforcement guide</a>. Use the <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a> to separate campaign lessons from the rules of the mode you intend to play.</p>
`,
  },
  {
    slug: "dawn-of-war-4-adeptus-mechanicus-faction-guide",
    title: "Dawn of War 4 Adeptus Mechanicus Guide: Noosphere, Build Order & Units",
    seoTitle: "Dawn of War 4 Adeptus Mechanicus: Noosphere & Build Order",
    shortTitle: "Adeptus Mechanicus Faction Guide",
    excerpt: "Master Dawn of War 4 Adeptus Mechanicus: Noosphere linked grid layouts, Datasmith opening build order, Skitarii units, Void Shields, and late-game strategy.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "10 min read",
    keywords: ["Dawn of War 4 Adeptus Mechanicus guide", "how to play Adeptus Mechanicus Dawn of War 4", "Dawn of War 4 Noosphere", "Dawn of War 4 AdMech build order", "Dawn of War 4 AdMech units"],
    officialStatus: "Live Launch Playbook · Noosphere & Build Order (Dec 9)",
    sources: [
      { label: "Introducing Dawn of War IV’s Adeptus Mechanicus", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/introducing-warhammer-40-000-dawn-of-war-iv-s-adeptus-mechanicus" },
      { label: "Multiplayer developer AMA", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "October 23 preview scope and closed-beta restrictions", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/game-overview-trailer-previews-closed-beta" },
    ],
    faqs: [
      { question: "How does the Adeptus Mechanicus Noosphere work in Dawn of War 4?", answer: "Adeptus Mechanicus structures link back to headquarters to form a Noosphere Network. Adding connected structures raises its level, unlocks stronger technology, and benefits units and production inside its sphere of influence." },
      { question: "What does the Void Shield do?", answer: "The Void Shield protects a large area containing buildings and units. Enemies can move through it, but enemy ranged fire cannot pass through the barrier, making its placement important around chokepoints." },
      { question: "Who are the Adeptus Mechanicus Commanders?", answer: "The two named campaign Commanders are Technoarcheologist Potentia Delta-9 and Skitarii Marshal Sek-Ix-23. Potentia offers scouting and flexible upgrades; Sek-Ix-23 buffs nearby units and is protected by multiple bodyguard models." },
      { question: "What is the best Adeptus Mechanicus opening build order?", answer: "Deploy your Cybernetica Datasmith / Tech-Priest, build a Noosphere Terminal immediately to start the linked grid, train Skitarii Rangers/Vanguard (with Transuranic Arquebus upgrades), and chain Logi / Forge Shrines outward without breaking network links." },
      { question: "Should beginners choose Adeptus Mechanicus or Orks?", answer: "Choose Adeptus Mechanicus if connected-base planning and ranged combined arms appeal to you. Our provisional recommendation is Orks for players who want a more direct first campaign. This compares learning preferences, not faction win rates; mobile AdMech units do not mean the base develops as quickly as an Ork base." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> The Dawn of War 4 Adeptus Mechanicus suit players who enjoy connected bases, information tools, and ranged combined arms. Their Noosphere rewards protected expansion rather than simply building anywhere. Several units are mobile, but that does not make their base development as immediate as the Orks' expansion-focused approach.</div>

<p><strong>Updated December 25, 2026 (Patch 2 Live):</strong> Adeptus Mechanicus rank <strong>A-Tier</strong> thanks to the <strong>Noosphere Network</strong> (ranged-damage buffs and unit production discounts inside the connected network; KING Art has not published the exact percentages) and standout artillery like the <strong>Onager Dunecrawler</strong>. For step-by-step opening timings, see our <a href="/blog/dawn-of-war-4-build-orders-all-factions">4-Faction Build Orders Guide</a> and <a href="/tools/unit-database">Unit &amp; Counter Database</a>.</p>
<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#how-to-play-admech">how to play AdMech</a> · <a href="#admech-noosphere">Noosphere</a> · <a href="#admech-planning">expansion decisions</a> · <a href="#admech-shield">shield vs cover</a> · <a href="#admech-commanders">Commanders</a> · <a href="#admech-choice">who should choose them?</a></nav>

<h2 id="how-to-play-admech">How to Play Adeptus Mechanicus in Dawn of War 4 (Step-by-Step)</h2>
<ol>
  <li><strong>Early Game (0:00–3:00):</strong> Anchor with your <strong>Cybernetica Datasmith / Tech-Priest</strong>, place a <strong>Noosphere Terminal</strong> immediately, and keep every production structure chained inside the Noosphere aura so cost discounts stay active.</li>
  <li><strong>Mid Game (3:00–8:00):</strong> Lock down lanes with <strong>Skitarii Rangers/Vanguard</strong> (upgraded with Transuranic Arquebuses) and <strong>Kataphron Breachers</strong>, using <strong>Void Shields</strong> to block enemy ranged fire at key choke points.</li>
  <li><strong>Late Game (8:00+):</strong> Extend relays toward Data-Spires and dominate long-range exchanges with <strong>Onager Dunecrawlers</strong> and <strong>Kastelan Robots</strong>.</li>
</ol>

<h2 id="admech-preview">What the October Adeptus Mechanicus previews add</h2>
<p><strong>Confirmed scope:</strong> The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/game-overview-trailer-previews-closed-beta">October 23 official roundup</a> identifies the full Ork and AdMech campaigns as part of press access. These campaign observations should not be treated as proof of ranked balance or of every multiplayer unlock.</p>
<p><strong>Reported hands-on:</strong> <a href="https://www.pcgamer.com/games/rts/ive-played-2-of-dawn-of-war-4s-campaigns-and-theyre-everything-i-hoped-theyd-be/">Fraser Brown's October 21 PC Gamer preview</a> describes a more deliberate buildup than Orks, vulnerable relays, and melee specialists supporting ranged forces. It also identifies Emanatus Field Generators as garrisonable protection, distinct from the Void Shield. These are preview observations, not our measurements of the final release.</p>
<p><strong>Our interpretation:</strong> Do not read “defensive” as “stay at headquarters.” Connected expansion still requires choosing which territory you can protect. Confidence is moderate in this learning recommendation: start with a manageable branch and learn its failure points before extending toward several objectives. Exact network thresholds could change the best opening.</p>

<h2>Adeptus Mechanicus playstyle at a glance</h2>
<p>The Adeptus Mechanicus make their first full appearance as a playable Dawn of War faction. KING Art Games describes them as relatively quick, strong at ranged combat, and equipped with technological tools that reveal information and amplify connected forces. They do field melee specialists, including Ruststalkers, but their close-combat units are designed to work with ranged synergies rather than turn the faction into an Ork-style brawler.</p>
<table class="data-table">
  <thead><tr><th>Confirmed system</th><th>What it does</th><th>Strategic question</th><th>Still unannounced</th></tr></thead>
  <tbody>
    <tr><td><strong>Noosphere Network</strong></td><td>Links structures, static weapons, and units back to headquarters</td><td>How far can the network expand without becoming fragile?</td><td>Connection radius, thresholds, and exact bonuses</td></tr>
    <tr><td><strong>Auger Vision</strong></td><td>Shows imperfect signs of enemy activity beneath fog of war</td><td>When is a warning strong enough to justify repositioning?</td><td>Duration, cooldown, range, and information detail</td></tr>
    <tr><td><strong>Void Shield</strong></td><td>Stops hostile ranged fire crossing a large protected area</td><td>Which buildings, units, or chokepoints deserve protection?</td><td>Cost, durability, size, and counterplay values</td></tr>
    <tr><td><strong>Combined arms</strong></td><td>Pairs mobile ranged units, support tools, melee threats, and heavy machines</td><td>Which unit covers the current weakness of the formation?</td><td>Complete roster and production tiers</td></tr>
  </tbody>
</table>

<h2 id="admech-noosphere">How the Noosphere Network works</h2>
<p>The Noosphere is the defining Adeptus Mechanicus mechanic. Buildings connect to headquarters, and the linked chain creates a sphere of influence that can include structures, static weapons, and units. As more structures join the network, its level increases and opens access to stronger units, upgrades, and research. The <a href="https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/introducing-warhammer-40-000-dawn-of-war-iv-s-adeptus-mechanicus">official faction preview</a> also says units within the network can become stronger and cheaper to produce.</p>
<p>This creates a base-building problem with two competing goals. A compact network should be easier to defend, but it may surrender map reach and resources. A wide network can support forward units and production, but losing one critical connection may isolate part of the system. The developer explicitly frames disconnecting the Noosphere as an enemy objective, so network topology matters alongside army combat.</p>
<p>It is important not to convert that description into fictional percentage bonuses. An earlier version of this site presented unsupported cost and turret values; those figures have been removed. Until the final game exposes its rules, the correct preparation is learning how to evaluate connectivity, redundancy, and the value of territory.</p>

<h2 id="admech-planning">Building a resilient network without a fake build order</h2>
<p>A reliable opening needs a specified build, map, starting conditions, and repeatable tests. We have not verified that dataset. The useful preparation is a planning framework, rather than assigning seconds to an untested structure sequence:</p>
<ol>
  <li><strong>Identify the network root:</strong> confirm which headquarters connection keeps each branch active.</li>
  <li><strong>Map critical links:</strong> note whether destroying one structure disconnects several valuable buildings.</li>
  <li><strong>Add redundancy:</strong> test whether alternative connections preserve the sphere after a flank or artillery strike.</li>
  <li><strong>Match expansion to information:</strong> use Auger Vision and scouting before extending expensive technology toward contested ground.</li>
  <li><strong>Protect the payoff:</strong> place defenses where they guard production, research, and the structures that maintain network level.</li>
</ol>
<p>This sequence is a launch-day testing method, not a claim about the optimal opening. Maps and balance patches may change the correct structure order, while different multiplayer objectives can make a forward branch more or less valuable.</p>
<table class="data-table">
  <caption>Noosphere decision checklist — editorial analysis of the confirmed network system</caption>
  <thead><tr><th scope="col">Situation</th><th scope="col">Decision to make</th><th scope="col">What to verify in your build</th></tr></thead>
  <tbody>
    <tr><td>A resource point lies beyond your defended area</td><td>Weigh the income against the cost of protecting the route</td><td>Connection range and whether the proposed branch actually remains linked</td></tr>
    <tr><td>A relay supports several forward assets</td><td>Protect the shared dependency before adding more exposed assets</td><td>Which benefits disappear if that relay is lost</td></tr>
    <tr><td>The objective moves away from your network</td><td>Decide whether to extend support or commit a limited force outside it</td><td>The mode's scoring rules and the benefits units lose outside coverage</td></tr>
  </tbody>
</table>

<h2>Auger Vision and battlefield information</h2>
<p>Auger Vision is a strategic ability that provides awareness beneath the fog of war. The developer compares it to a heatmap: it hints at enemy activity in an area without providing perfect information. That distinction matters. A hint can reveal that something is developing, but players must still scout or infer whether the threat is infantry, armor, a base expansion, or a diversion.</p>
<p>Used defensively, Auger Vision can warn of pressure against a vulnerable network link. Used offensively, it may identify lightly protected space for ranged units to exploit. Used around a changing objective, it can help decide whether to commit the main formation or preserve it for another location. These use cases are reasonable interpretations of the confirmed information tool; cooldown and coverage will determine how often they are practical.</p>

<h2 id="admech-shield">Void Shield vs garrisonable cover</h2>
<p>Do not merge these tools into one mechanic. The <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer">multiplayer AMA</a> confirms an AdMech-built garrisonable structure; the faction deep dive separately describes the large Void Shield. Use the former as a squad-protection concept and the latter as a way to manage incoming fire over an area. Neither description establishes invulnerable units.</p>
<p>The Void Shield is an enormous defensive structure that can cover many buildings and units. Friendly and enemy units can move through the shield, and friendly forces can move out. Hostile ranged attacks cannot travel through it. The barrier therefore changes firing lines without creating a sealed wall.</p>
<p>That rule produces several immediate tactical consequences. A ranged opponent may need to enter the protected area, attack the shield or its support network, or reposition toward another angle. Melee attackers are not automatically stopped at the boundary, so a shielded formation still needs units capable of controlling enemies that cross it. The Void Shield is best understood as a tool that changes engagement geometry, not an invulnerability button.</p>
<ul>
  <li><strong>Protect production:</strong> cover buildings that are essential to maintaining the Noosphere.</li>
  <li><strong>Shape a chokepoint:</strong> deny comfortable ranged fire while forcing enemies to approach.</li>
  <li><strong>Support a firing line:</strong> let ranged units operate behind the shield while melee or durable units watch the boundary.</li>
  <li><strong>Avoid false safety:</strong> plan for enemies physically entering the protected area.</li>
</ul>

<h2>Confirmed Adeptus Mechanicus units and roles</h2>
<p>The official preview presents a faction that combines lower-cost mobile troops with advanced machines and Knight support from the Imperium’s House Raven. The complete launch roster and production tree are not public, so the table describes only units and battlefield identities specifically mentioned or shown by the publisher.</p>
<table class="data-table">
  <thead><tr><th>Unit or tool</th><th>Confirmed identity</th><th>How it fits the faction</th></tr></thead>
  <tbody>
    <tr><td><strong>Ruststalkers</strong></td><td>Close-combat specialists</td><td>Exploit openings created by ranged pressure rather than replacing it</td></tr>
    <tr><td><strong>Onager Dunecrawler</strong></td><td>Large, heavily armed war machine</td><td>Adds durable mechanized firepower</td></tr>
    <tr><td><strong>Skorpius Disintegrator</strong></td><td>Long-range vehicle</td><td>Supports the faction’s emphasis on ranged combat</td></tr>
    <tr><td><strong>Imperial Knights</strong></td><td>Colossal House Raven combat machines</td><td>Provide a high-impact heavy option tied to the faction’s Imperial alliance</td></tr>
    <tr><td><strong>Garrisonable structure</strong></td><td>Faction-built protection</td><td>Creates defensive positions alongside Noosphere infrastructure</td></tr>
  </tbody>
</table>
<p>Exact weapons, counters, upgrades, and tech tiers remain unpublished in official material. For example, knowing that a unit is long-ranged does not reveal its accuracy, minimum range, armor interaction, or resource efficiency. Until KING Art publishes those values, this archive labels strategic interpretation as synthesis rather than tested strategy.</p>

<h2 id="admech-commanders">Potentia Delta-9 vs Sek-Ix-23</h2>
<p>The Adeptus Mechanicus campaign offers two named leaders with different purposes. Technoarcheologist Potentia Delta-9 can deploy a servo-skull to scout remote areas. Her upgrade paths are described as highly flexible, allowing development toward melee or ranged combat while retaining technological tricks. She fits players who value information and adapting a Commander to the match.</p>
<p>Skitarii Marshal Sek-Ix-23 focuses on improving units attached to him and other forces within range. The official preview encourages placing him close to the center of battle so more units receive his support. Bodyguards make him the only Commander described as a multi-model unit, and the publisher specifically imagines him leading a 20-strong Skitarii formation.</p>
<p>Those campaign identities should not be assumed to map directly onto every multiplayer rule. The multiplayer AMA says generic faction Commanders are selected before a match and normally produced from headquarters after unlocks. Named campaign characters and multiplayer Commander options may therefore differ.</p>

<h2 id="admech-choice">Who should choose Adeptus Mechanicus?</h2>
<div class="recommendation-box"><h3>Best fit player profile</h3><ul><li>Choose them if you enjoy spatial base planning and connected infrastructure.</li><li>Choose them if you prefer ranged combined arms over constant melee pressure.</li><li>Choose them if information tools and adaptable technology appeal to you.</li><li>Expect a learning curve: network placement creates more dependencies than the straightforward Space Marine structure system.</li></ul></div>
<p>Players who prefer relentless numbers may be happier with the <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks faction guide</a>. Those comparing all four armies should use the <a href="/blog/dawn-of-war-4-tier-list-factions-units">faction comparison</a>. For the shared preservation systems surrounding cover and reinforcement, read the <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover, retreat, and reinforcement guide</a>.</p>

<h2>Launch-day Adeptus Mechanicus test checklist</h2>
<ul>
  <li>Measure every Noosphere connection radius and identify whether links require uninterrupted chains.</li>
  <li>Record network-level thresholds and the exact unlock or production benefit at each level.</li>
  <li>Test what happens to units, buildings, and research when a branch disconnects.</li>
  <li>Measure Auger Vision range, duration, cooldown, and the information shown for different enemy activities.</li>
  <li>Test which attacks the Void Shield blocks and how enemies can damage or bypass it.</li>
  <li>Compare Potentia and Sek-Ix-23 upgrades without assuming campaign and multiplayer loadouts are identical.</li>
</ul>
<p>The lasting answer to “how do Adeptus Mechanicus play in Dawn of War IV?” is that they convert connected territory and information into technological power. Build the Noosphere carefully, protect its critical links, and use ranged units and specialized tools as one system. Exact values remain unpublished by KING Art; this guide will be updated from official notes as they appear.</p>
`,
  },
  {
    slug: "dawn-of-war-4-crusade-mode-guide",
    title: "Dawn of War 4 Crusade Mode Guide: Map, Actions & Progression",
    seoTitle: "Dawn of War 4 Crusade Mode Guide",
    shortTitle: "Crusade Mode Guide",
    excerpt: "Learn how Dawn of War 4 Crusade mode is announced to work: the turn-based Kronus map, Action Points, Requisition, Strike Forces, Commander campaigns, and co-op. Crusade is planned post-launch content.",
    datePublished: "2026-08-02",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "10 min read",
    keywords: ["Dawn of War 4 Crusade mode", "Dawn of War IV Crusade guide", "Dawn of War 4 turn-based map"],
    officialStatus: "Systems preview available; now in the post-launch plan",
    sources: [
      { label: "October overview: revised Crusade availability", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer" },
      { label: "Crusade mode returns in Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/au/games/dawn-of-war-iv/news/crusade-mode-returns-in-warhammer-40-000-dawn-of-iv" },
      { label: "Release date, editions and DLC plans", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-s-release-date-pre-order-dlc-plans-confirmed" },
      { label: "What we’re building with Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/what-we-re-building-with-warhammer-40-000-dawn-of-war-iv" },
    ],
    faqs: [
      { question: "What is Crusade mode in Dawn of War 4?", answer: "Crusade is a replayable extended campaign built around a turn-based world map of Kronus. Players spend limited Action Points, move a Strike Force between territories, fight RTS battles, and pursue Commander-specific objectives." },
      { question: "Is Crusade included at launch?", answer: "Do not plan on day-one access. The October overview places Crusade in free post-launch Year One updates, superseding the older reveal's launch wording. Its exact release date remains unannounced." },
      { question: "How long is a Dawn of War 4 Crusade?", answer: "Deep Silver says a typical Crusade takes approximately eight to ten hours. Because the mode is designed to play differently across runs, actual completion time may vary." },
      { question: "How many Crusades are available?", answer: "Five Commanders are confirmed to receive dedicated Crusades. The publisher also plans additional Commander scenarios for Crusade and Last Stand as free post-launch content." },
      { question: "Does Crusade mode support co-op?", answer: "Deep Silver has stated that Crusade supports cooperative play. Final lobby rules, player responsibilities, saving behavior, and campaign ownership details still need clarification." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Dawn of War IV Crusade mode is a replayable extended campaign that combines a turn-based map of Kronus with real-time strategy battles. You spend limited Action Points, move and improve a Strike Force, capture territories, manage Requisition, and pursue objectives shaped by the selected Commander.</div>

<p><strong>Availability correction, October 22:</strong> the <a href="https://www.deepsilver.com/games/dawn-of-war-iv/news/official-game-overview-trailer">latest overview</a> places Crusade after launch. The earlier systems reveal still contains the old September date. Read the mechanics below as announced design, and use the <a href="/blog/dawn-of-war-4-year-one-roadmap-dlc">roadmap tracker</a> for timing.</p>

<p>This guide explains what Deep Silver has confirmed, how the strategic layer connects to RTS missions, and which details remain unknown. It does not invent territory bonuses, Action Point costs, AI rules, or “best routes” for a mode that has not shipped yet.</p>

<h2>Crusade mode at a glance</h2>
<p>Crusade takes inspiration from the strategic campaign associated with Dawn of War: Dark Crusade, but KING Art Games describes its Dawn of War IV version as an endless, replayable mode rather than a fixed story campaign. Each run takes place across a turn-based world map containing numerous territories on Kronus. The selected Commander brings a particular objective, starting conditions, advantages, and disadvantages.</p>
<table class="data-table">
  <thead><tr><th>Confirmed element</th><th>Role in the campaign</th><th>Decision it creates</th><th>Still unannounced</th></tr></thead>
  <tbody>
    <tr><td><strong>World map</strong></td><td>Organizes neutral and enemy territories across Kronus</td><td>Where should the Strike Force move or attack?</td><td>Territory count, layouts, and randomization rules</td></tr>
    <tr><td><strong>Action Points</strong></td><td>Limit what can be done during each turn</td><td>Move, fight, or invest within a finite turn budget?</td><td>Starting total and action costs</td></tr>
    <tr><td><strong>Strike Force</strong></td><td>Carries combat units through the extended campaign</td><td>How should damage, upgrades, and unit composition be managed?</td><td>Roster limits and replacement rules</td></tr>
    <tr><td><strong>Requisition</strong></td><td>Improves territories and heals or develops Strike Forces</td><td>Spend on map control or army recovery?</td><td>Income values and upgrade prices</td></tr>
    <tr><td><strong>Commander scenario</strong></td><td>Defines goals, starting conditions, advantages, and disadvantages</td><td>Which campaign style fits the player?</td><td>All five planned Commander identities and exact modifiers</td></tr>
  </tbody>
</table>

<h2>How the turn-based Kronus map works</h2>
<p>The strategic layer divides Kronus into territories held by neutral or hostile forces. On a turn, players spend a limited supply of Action Points to move their Strike Force and enter new territory. Battles resolve through Dawn of War IV’s real-time strategy gameplay, giving individual missions a larger purpose: the result changes position and control on the campaign map.</p>
<p>A territory is more than a marker. Requisition can strengthen its defenses and economy, making it harder for an opponent to capture. That creates a long-term trade-off between pushing forward and consolidating what has already been won. A player who expands too quickly may leave weak holdings behind, while excessive investment in safe territory may slow progress toward the Commander’s overall objective.</p>
<p>The publisher has not revealed whether the map is procedurally generated, assembled from variations, or fixed with randomized conditions. “Always play out differently” confirms replay variation, but not the system responsible for it. The archive will preserve that distinction until the game exposes its campaign rules.</p>

<h2>Action Points: the turn’s central constraint</h2>
<p>Action Points limit how many strategic choices can be made in a turn. The official preview explicitly mentions spending them to maneuver a Strike Force into neutral and enemy territories. It does not yet publish a complete action list or the price of each action, so movement, attacks, defense, and recovery should not be assigned imaginary costs.</p>
<p>Even without numbers, Action Points establish the mode’s core decision rhythm. Every choice consumes part of a finite turn budget and carries an opportunity cost. Moving toward an objective can mean delaying an economic improvement; attacking one territory can leave another uncontested; recovering a damaged force can surrender initiative.</p>
<ol>
  <li><strong>Define the immediate objective:</strong> identify what must change before the turn ends.</li>
  <li><strong>Check force condition:</strong> determine whether the Strike Force can survive the intended battle.</li>
  <li><strong>Protect the campaign economy:</strong> avoid an advance that exposes several valuable territories.</li>
  <li><strong>Reserve flexibility:</strong> when rules allow, avoid spending the entire budget before new information appears.</li>
</ol>
<p>These are general planning principles, not an optimal route. The right sequence will depend on the Commander, enemy behavior, map state, difficulty, and the final Action Point rules.</p>

<h2>Strike Force persistence and progression</h2>
<p>The Strike Force contains the combat units moved around the world map. Requisition can heal and improve this increasingly powerful force between battles, giving damage and development meaning beyond a single match. The description suggests persistence across encounters, but the publisher has not yet documented permadeath, replacement, unit caps, veterancy retention, or whether every battlefield unit appears on the strategic roster.</p>
<p>For players, persistence changes how a tactical victory should be judged. Winning while taking severe losses may create a weaker position for the next turn. Retreating or reinforcing an experienced unit could have strategic value beyond the current mission. Our <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover, retreat, and reinforcement guide</a> explains the confirmed preservation mechanics that may support this approach.</p>
<p>When Crusade ships, the first question for any strategy guide will be what persists and what resets—unit veterancy, Wargear, injuries, reinforcement status, Commander progression, and territory bonuses. Until official release notes document those rules, this archive treats them as open questions.</p>

<h2>Requisition: territory or army?</h2>
<p>Requisition connects the two layers of Crusade. It improves the defenses and economies of captured territories, and it also heals and develops Strike Forces between battles. Spending in one area may reduce what is available in the other, turning economic management into a choice between securing the map and maintaining combat readiness.</p>
<table class="data-table">
  <thead><tr><th>Possible Requisition use</th><th>Confirmed purpose</th><th>Reason to prioritize it</th><th>Risk of over-investment</th></tr></thead>
  <tbody>
    <tr><td><strong>Territory defense</strong></td><td>Make captured regions harder to seize</td><td>Protect routes, economy, or an exposed frontier</td><td>Resources are tied to areas that may not be attacked</td></tr>
    <tr><td><strong>Territory economy</strong></td><td>Improve the value of controlled land</td><td>Support a longer campaign and future spending</td><td>Delayed combat power may slow an urgent objective</td></tr>
    <tr><td><strong>Strike Force healing</strong></td><td>Restore campaign units between battles</td><td>Preserve a force needed for the next attack</td><td>Repeated recovery can stall expansion</td></tr>
    <tr><td><strong>Strike Force improvement</strong></td><td>Develop an increasingly powerful army</td><td>Prepare for stronger enemies or a Commander goal</td><td>Concentration in one force may leave territories weak</td></tr>
  </tbody>
</table>
<h2>Five Commander Crusades and replayability</h2>
<p>Deep Silver says five Commanders will have dedicated Crusades. Each brings its own goals and starting conditions plus combat advantages and disadvantages. These variables are intended to make runs feel different and give the strategic map a purpose beyond a sequence of unrelated Skirmish battles.</p>
<p>Five does not necessarily mean one campaign for every named story character, and it should not be interpreted as the complete Commander roster. The official announcement does not list all five scenarios. Additional Crusades are planned as free post-launch content, aligning with the broader <a href="/blog/dawn-of-war-4-year-one-roadmap-dlc">Year One roadmap</a>.</p>
<p>The faction choice should also alter the RTS layer. Space Marines, Orks, Necrons, and Adeptus Mechanicus have different economies, buildings, Commanders, and preservation systems. Review the <a href="/blog/dawn-of-war-4-tier-list-factions-units">four-faction comparison</a> before deciding which mechanics you want to manage across an extended campaign.</p>

<h2>How long does a Crusade take?</h2>
<p>The publisher estimates that a Crusade takes approximately eight to ten hours. “Typical” leaves room for variation by difficulty, map decisions, failed battles, co-op pacing, and player familiarity. It should not be presented as a guaranteed completion time.</p>
<h2>Crusade vs campaign, Skirmish, and multiplayer</h2>
<table class="data-table">
  <thead><tr><th>Mode</th><th>Primary structure</th><th>Best fit</th></tr></thead>
  <tbody>
    <tr><td><strong>Authored campaign</strong></td><td>Four faction storylines feeding one larger narrative across 70+ missions</td><td>Players seeking characters, cinematics, and a fixed story arc</td></tr>
    <tr><td><strong>Crusade</strong></td><td>Replayable turn-based world map plus persistent RTS battles</td><td>Players seeking strategic progression and varied extended runs</td></tr>
    <tr><td><strong>Skirmish</strong></td><td>Custom map, factions, difficulty, and match settings</td><td>Practice and self-directed one-off battles</td></tr>
    <tr><td><strong>Quick Match</strong></td><td>Annihilation, Domination, or Maelstrom matchmaking</td><td>Players seeking competitive objectives against other players</td></tr>
  </tbody>
</table>
<p>Crusade’s distinguishing feature is context. Territory, Requisition, persistent force development, and a Commander objective explain why the next RTS battle matters. For individual matchmaking win conditions, see the <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a>.</p>

<h2>What remains unconfirmed</h2>
<ul>
  <li>The complete map, territory count, and how layouts vary between runs.</li>
  <li>The number of Action Points per turn and the cost of every action.</li>
  <li>All five planned Commander Crusades and their modifiers.</li>
  <li>Requisition income, prices, territory upgrades, and healing rules.</li>
  <li>Strike Force roster limits, losses, replacement, and veterancy persistence.</li>
  <li>Enemy strategic AI, counterattacks, diplomacy, and difficulty behavior.</li>
  <li>Detailed co-op control, saving, ownership, and matchmaking rules.</li>
</ul>
<p>The correct conclusion while Crusade remains unreleased is not that these systems are absent; it is that their details are not yet public. Once Crusade ships, Kronus Archive will update this list from the official release notes and cited reporting.</p>

<h2>Questions official Crusade notes will need to answer</h2>
<ol>
  <li>Record starting Action Points, every action cost, and whether unused points carry forward.</li>
  <li>Map all territory connections, income, defenses, and special bonuses.</li>
  <li>Track Requisition gained and spent after each strategic and tactical event.</li>
  <li>Compare the Strike Force before and after victories, defeats, retreat, healing, and upgrades.</li>
  <li>Run the same Commander scenario twice to identify which elements actually vary.</li>
  <li>How co-op saving, control assignment, disconnect recovery, and campaign ownership work.</li>
</ol>
<p>Dawn of War IV Crusade mode is designed to turn individual RTS battles into a longer war for Kronus. Its confirmed foundation—limited actions, territory control, Requisition, persistent Strike Forces, and Commander-specific goals—gives players meaningful strategic choices before combat begins. Start with the objective, protect the campaign economy, and treat every battle result as part of the next turn.</p>
`,
  },
  {
    slug: "dawn-of-war-4-commanders-guide",
    title: "Dawn of War 4 Commanders Explained",
    seoTitle: "Dawn of War 4 Commanders Guide",
    shortTitle: "Dawn of War 4 Commanders Explained",
    excerpt: "Learn how Dawn of War 4 Commanders work in multiplayer, including pre-match selection, headquarters production, custom settings, and confirmed characters.",
    datePublished: "2026-08-07",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "8 min read",
    keywords: ["Dawn of War 4 Commanders", "Dawn of War IV heroes", "Dawn of War 4 Commander system"],
    officialStatus: "Based on official multiplayer AMA and faction previews",
    sources: [
      { label: "AMA Developer Blog – Multiplayer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Faction Deep Dive – Necrons", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-necrons" },
      { label: "Meet the new faces from the Story Trailer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/meet-the-new-faces-from-our-epic-story-trailer" },
      { label: "Introducing the cast of Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/introducing-the-cast-of-warhammer-40-000-dawn-of-war-iv" },
    ],
    faqs: [
      { question: "How do Commanders work in Dawn of War 4 multiplayer?", answer: "Players select a generic faction Commander before the match alongside their faction and starting position. By default, the Commander is produced from headquarters for a cost, usually after mid-match unlocks." },
      { question: "Can a Dawn of War 4 Commander start on the battlefield?", answer: "Yes, if the match settings are changed. Developers say custom settings can make the Commander a starting unit or disable Commanders entirely." },
      { question: "Are multiplayer Commanders the same as campaign characters?", answer: "No. KING Art Games says multiplayer uses generic faction units outside the campaigns. Named characters still lead the story, but campaign identity should not be assumed to define every multiplayer Commander." },
      { question: "Which Dawn of War 4 Commanders are confirmed?", answer: "Official previews name several story and playable leaders, including Cyrus, Jonah Orion, Gorgutz, Guzcutta, Thothmek, Ahmnok, Company Master Astoran, and other faction figures. A complete launch multiplayer roster is still TBA." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> In standard <em>Dawn of War IV</em> multiplayer, a Commander is selected before the match alongside the faction and starting position. The chosen Commander is normally produced from headquarters for a cost after required unlocks, rather than appearing automatically at the opening. Custom settings can instead make Commanders starting units or disable them.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#commander-rules">confirmed rules</a> · <a href="#commander-impact">strategic impact</a> · <a href="#confirmed-commanders">confirmed characters</a> · <a href="#commander-tba">what remains TBA</a></nav>

<h2 id="commander-rules">How the Commander system works</h2>
<p>Dawn of War 4 Commanders are powerful faction units, but the official multiplayer AMA makes an important distinction between competitive matches and the authored campaign. Outside the campaigns, Commanders are described as generic faction units. Players choose one before a match, at the same stage as their faction and starting position. That gives the opponent and the map context a role in the decision before either army begins building.</p>
<p>The selected Commander does not normally arrive for free. KING Art Games says the default rule is to produce the unit from headquarters for a cost, usually during the middle of the match after unlocking it. The developer has not published the production price, exact tech requirement, build time, or whether those values differ by faction. Any guide claiming precise timings without citing official values or a stated measurement method should be treated as speculation.</p>

<table class="data-table">
  <thead><tr><th>Commander rule</th><th>Official status</th><th>Practical meaning</th></tr></thead>
  <tbody>
    <tr><td><strong>Pre-match selection</strong></td><td>Confirmed</td><td>The Commander is part of army planning, not a random mid-match choice.</td></tr>
    <tr><td><strong>Headquarters production</strong></td><td>Default rule confirmed</td><td>A standard match requires resources and unlock progress before deployment.</td></tr>
    <tr><td><strong>Generic multiplayer unit</strong></td><td>Confirmed outside campaigns</td><td>Do not assume a named story hero has identical multiplayer rules.</td></tr>
    <tr><td><strong>Starting Commander option</strong></td><td>Confirmed custom setting</td><td>Custom games can change the opening economy and battlefield balance.</td></tr>
    <tr><td><strong>Disable Commanders</strong></td><td>Confirmed custom setting</td><td>Players can create matches focused on conventional faction units.</td></tr>
  </tbody>
</table>

<h2 id="commander-impact">What Commanders change strategically</h2>
<p>Because a Commander is chosen before the match but paid for during it, the system creates two separate decisions. First, the player selects a tool that fits the intended army plan. Later, the player decides when unlocking and producing that tool is more valuable than spending the same economy on squads, research, structures, reinforcement, or map expansion.</p>
<p>This distinction matters in an RTS. A powerful unit can influence a fight only after the economy supports it, and rushing toward that unlock may leave fewer resources for territory control. The official AMA also confirms that every faction has a powerful Stratagem regardless of Commander choice. A Commander therefore adds an option to the faction rather than replacing its core mechanics.</p>
<p>Commanders are also one of the clearest ways sub-factions differ. Official story material says the Blood Ravens and Dark Angels share many units, while Commanders make the biggest gameplay difference between them. Our <a href="/blog/space-marines-dark-angels-sub-faction-differences">Blood Ravens vs Dark Angels guide</a> explains the confirmed Chapter distinction without inventing costs or matchups.</p>

<h2>Campaign heroes versus multiplayer Commanders</h2>
<p>The campaign contains named characters with specific roles in the story. Multiplayer, by contrast, uses generic faction Commander units according to the developer AMA. That means a character being named in a trailer or voice-cast announcement does not automatically prove that the same character is selectable in competitive play with identical abilities.</p>
<p>This boundary protects players from a common mistake: turning story reveals into an unofficial multiplayer roster. Kronus Archive lists named characters below as confirmed campaign or faction figures and marks playable status only where the official source explicitly supports it.</p>

<h2 id="confirmed-commanders">Confirmed Dawn of War 4 leaders and Commanders</h2>
<table class="data-table">
  <thead><tr><th>Faction</th><th>Confirmed figures</th><th>What is officially established</th></tr></thead>
  <tbody>
    <tr><td><strong>Space Marines</strong></td><td>Cyrus, Jonah Orion, Company Master Astoran, Chaplain Ezrael</td><td>Named campaign leaders and characters; Dark Angels and Blood Ravens have distinct Commander identities.</td></tr>
    <tr><td><strong>Orks</strong></td><td>Gorgutz, Beastboss Guzcutta</td><td>Both are named Ork leaders in official story material; Guzcutta is identified as a second Ork Commander.</td></tr>
    <tr><td><strong>Necrons</strong></td><td>Chronomancer Thothmek, Ahmnok</td><td>The Necron deep dive explicitly describes Thothmek as the first Commander and Ahmnok as the second playable Necron Commander.</td></tr>
    <tr><td><strong>Adeptus Mechanicus</strong></td><td>Marshal Sek-Ix-23, Magos Dominus Nulpherus-1, Potentia-Delta-9</td><td>Named faction characters appear in official cast material; complete multiplayer classifications remain TBA.</td></tr>
  </tbody>
</table>

<h3>Necron Commander contrast</h3>
<p>The July 29 Necron deep dive provides the clearest official example of a faction Commander choice. Chronomancer Thothmek manipulates time to empower his legions and disrupt enemies. Ahmnok is described as a more direct alternative who is willing to let bloodied claws do the fighting. The preview establishes contrasting identities but does not publish ability values, cooldowns, costs, or a competitive ranking.</p>

<h3>Space Marine sub-factions</h3>
<p>For Space Marines, Commander identity carries additional weight because Blood Ravens and Dark Angels operate as related Chapters within the same broader faction. Shared units preserve the Space Marine foundation, while different leaders can push the army toward a different tactical emphasis. Read the <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines faction guide</a> for the systems both Chapters share.</p>

<h2>How to choose</h2>
<p>There is not enough public balance data to recommend a best Commander. A useful choice starts with role and faction identity rather than a tier list. Decide whether you want a Commander that supports the army’s existing strengths, covers a weakness, pressures a particular type of target, or changes how you plan the middle of the match.</p>
<ol>
  <li><strong>Choose the faction first.</strong> Its economy, structures, mobility, and preservation systems affect every minute of play.</li>
  <li><strong>Identify the Commander’s confirmed role.</strong> Separate official descriptions from community assumptions.</li>
  <li><strong>Plan the unlock as an economic decision.</strong> Headquarters production competes with other spending.</li>
  <li><strong>Test the default rules before custom settings.</strong> Starting-unit matches will create different timings.</li>
  <li><strong>Re-evaluate after patches.</strong> Competitive value may change even when the character fantasy remains the same.</li>
</ol>

<h2 id="commander-tba">What remains unconfirmed</h2>
<ul>
  <li>The complete launch Commander roster for all four factions and both Space Marine Chapters.</li>
  <li>Commander prices, build times, prerequisites, statistics, veterancy, and population impact.</li>
  <li>Every weapon, Wargear option, active ability, passive effect, and Stratagem interaction.</li>
  <li>Whether every named campaign character has a separate multiplayer equivalent.</li>
  <li>Matchup rankings, best picks, counters, and tournament rules.</li>
</ul>
<p>The reliable conclusion from official material is simple: Dawn of War 4 Commanders are a strategic layer selected before battle and purchased during it. Their exact competitive value shifts with balance patches and is not measured by this archive. Use the <a href="/blog/dawn-of-war-4-tier-list-factions-units">faction comparison</a> and <a href="/blog/dawn-of-war-4-resources-map-control-guide">resource guide</a> to understand the army and economy around the Commander, and check the <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">patch tracker</a> for the current version.</p>
`,
  },
  {
    slug: "dawn-of-war-4-base-building-guide",
    title: "Dawn of War 4 Base Building & Buildings Guide (All 4 Factions)",
    seoTitle: "Dawn of War 4 Base Building & Buildings Guide",
    shortTitle: "Dawn of War 4 Base Building Guide",
    excerpt: "Complete Dawn of War 4 buildings and base building guide: compare Space Marine orbital drops, armed Ork outposts, Necron Power Matrix, and AdMech Noosphere.",
    datePublished: "2026-08-07",
    dateModified: "2026-12-09",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "9 min read",
    keywords: ["Dawn of War 4 base building", "Dawn of War 4 buildings", "Dawn of War 4 factions base mechanics"],
    officialStatus: "Live Launch Guide · All 4 Faction Structures (Dec 9)",
    sources: [
      { label: "AMA Developer Blog – Multiplayer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Back to War In-Engine Trailer breakdown", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/a-closer-look-at-dawn-of-war-iv-s-back-to-war-in-engine-trailer" },
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "Faction Deep Dive – Necrons", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-necrons" },
    ],
    faqs: [
      { question: "Does Dawn of War 4 have base building?", answer: "Yes. Base construction is a core part of Dawn of War 4. Buildings produce units, unlock research and upgrades, open additional structures, support faction mechanics, and can be destroyed." },
      { question: "Do all Dawn of War 4 factions build bases the same way?", answer: "No. Space Marines deploy structures from orbit, Orks spread armed buildings through infantry construction, Necrons expand a Power Matrix, and Adeptus Mechanicus connect structures into a Noosphere Network." },
      { question: "Can buildings be destroyed in Dawn of War 4?", answer: "Yes. Deep Silver says player-created buildings collapse when sufficiently damaged, while parts of the environment can also be reduced to rubble." },
      { question: "Where can I find Dawn of War 4 opening build orders?", answer: "Our dedicated 4-Faction Build Orders guide covers live Patch 1.0 openings for Space Marines (Chapel Barracks → Infiltrators → Auspex Shrine), Orks (Gretchin → Burna/Slugga → Waaagh! Towers), Necrons (0:20 Scarabs → Power Matrix), and AdMech (Datasmith → Noosphere Terminal)." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Base building is a core pillar of <em>Dawn of War IV</em>. Structures produce units, unlock research and upgrades, enable additional construction, and express each faction’s economy. Space Marines use orbital deployment, Orks spread cheap armed strongholds, Necrons expand the Power Matrix, and Adeptus Mechanicus build a connected Noosphere Network.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#building-basics">core rules</a> · <a href="#faction-bases">four faction systems</a> · <a href="#base-decisions">strategic decisions</a> · <a href="#base-tba">what remains TBA</a></nav>

<h2 id="building-basics">What base building does in Dawn of War 4</h2>
<p>Developer material describes Dawn of War 4 as a return to classic Dawn of War RTS foundations. Players construct a base, expand forces, capture territory, research technology, and unlock stronger units. The official trailer breakdown says the building system is similar to the first Dawn of War, while still giving all four launch factions distinct construction mechanics.</p>
<p>Buildings do more than produce squads. The multiplayer AMA confirms that structures and their upgrades often unlock units, research, other buildings, and further building upgrades. As a result, the base acts as the army’s production centre, technology path, reinforcement destination, economic network, defensive position, and visible record of strategic investment.</p>

<table class="data-table">
  <thead><tr><th>Base function</th><th>Confirmed role</th><th>Player decision</th></tr></thead>
  <tbody>
    <tr><td><strong>Production</strong></td><td>Creates units, including Commanders from headquarters by default</td><td>Which battlefield role should receive resources next?</td></tr>
    <tr><td><strong>Technology</strong></td><td>Unlocks units, research, structures, and upgrades</td><td>Invest in immediate army strength or later options?</td></tr>
    <tr><td><strong>Territory support</strong></td><td>Extends faction presence and can shorten reinforcement routes</td><td>Build safely at home or expose a forward position?</td></tr>
    <tr><td><strong>Faction economy</strong></td><td>Power Matrix and Noosphere systems tie buildings to wider bonuses</td><td>Where should the network expand first?</td></tr>
    <tr><td><strong>Defense</strong></td><td>Fortifications and armed structures help secure ground</td><td>How much economy should remain static?</td></tr>
  </tbody>
</table>

<h2 id="faction-bases">How the four faction bases differ</h2>
<p>The shared RTS loop—build, produce, research, expand—stays recognizable, but every faction changes how structures reach the map and what they contribute. These differences are confirmed at the system level. Exact costs, construction speeds, damage values, and optimal layouts remain unpublished.</p>

<h3>Space Marines: orbital structure deployment</h3>
<p>Space Marine buildings can be dropped from orbit anywhere within the player’s vision. The farther the destination is from headquarters, the longer deployment takes. Enemy players can see the planned landing position, which creates counterplay: a forward structure can establish pressure or support territory, but it announces its arrival and may be challenged before it becomes useful.</p>
<p>Their structures can be upgraded to unlock additional units and research. The official faction overview also points to fortifications, Reserves, and the Thunderhawk Relay as ways to compensate for an elite army that cannot be everywhere. This makes base placement part of a broader mobility system, not simply a protected production grid. See the <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines guide</a> for the complete confirmed framework.</p>

<h3>Orks: armed expansion and base crawling</h3>
<p>Almost any Ork infantry can construct Ork structures. Developers describe those buildings as relatively cheap and always armed, making it natural for Orks to spread several strongholds and move production closer to the front. The official overview specifically encourages multiple bases and plenty of Waaagh! Banners.</p>
<p>This forward momentum has a weakness. Armed Ork buildings are described as relatively easy to destroy, so an opponent can chip away at an extended network. The Ork player gains shorter routes and territorial pressure, but every exposed stronghold becomes another target. Our <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks faction guide</a> explains how fighting and expansion reinforce each other.</p>

<h3>Necrons: Tomb Citadel and Power Matrix</h3>
<p>The Necron base grows from an upgradeable Tomb Citadel, described in the July faction deep dive as both the strategic centre and the production engine. Many Necron buildings can only be placed on the Power Matrix, while those same structures extend the field farther. Expanding the base therefore enlarges the territory where construction can continue.</p>
<p>The Matrix is also tied to economy and combat. A larger Matrix generates more Dominion, and friendly units fighting on it gain additional durability and faster healing. Tomb Pylons can create remote patches of Matrix and serve as translocation destinations from the Tomb Citadel. The base is therefore production, territory, economy, sustain, and mobility in one connected system. Read the <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons guide</a> for more detail.</p>

<h3>Adeptus Mechanicus: connected Noosphere Network</h3>
<p>Adeptus Mechanicus structures link back to headquarters to form a Noosphere Network. The official AMA says that network is crucial for unlocking more powerful weaponry and provides economic and combat boons to units and structures inside it. The official faction overview advises building a strong network early, then expanding it toward key Resource Points.</p>
<p>Cogitator Relays in important positions can become vulnerable links. An opponent who destroys them may weaken the network, so AdMech expansion is not only about reaching territory; it is also about maintaining connection. The <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus guide</a> separates these confirmed mechanics from unsupported percentage bonuses and diagram claims.</p>

<h2>Base upgrades, units, and research</h2>
<p>The official in-engine trailer breakdown confirms that constructing buildings, performing research, and upgrading structures unlock new units. Stronger units require more Power and battlefield influence before they can be fielded. This establishes a tech progression but does not reveal a universal tier sequence or identical requirements across factions.</p>
<p>Players should expect base choices to communicate intent. A new production structure, network extension, or visible orbital landing may reveal where resources are going. Scouting those changes can matter as much as seeing the army itself. Until the final interface and tech trees are public, however, named counter-builds would be premature.</p>

<h2 id="base-decisions">Five base-building decisions that are already clear</h2>
<ol>
  <li><strong>Safety versus reach:</strong> distant structures support territory but face greater exposure.</li>
  <li><strong>Units versus technology:</strong> research and upgrades compete with immediate production.</li>
  <li><strong>Concentration versus coverage:</strong> one defensible base is harder to stretch, while multiple positions influence more of the map.</li>
  <li><strong>Network continuity:</strong> Necron and AdMech structures gain meaning through connected faction systems.</li>
  <li><strong>Information:</strong> visible construction and building choices reveal future capabilities to attentive opponents.</li>
</ol>

<h2>Can bases and terrain be destroyed?</h2>
<p>Yes. Deep Silver says buildings collapse once sufficiently damaged, and the destruction system also affects scenic structures and vehicle wrecks. Annihilation uses headquarters destruction as its win condition, making base defense directly relevant to at least one default multiplayer format. For the other objectives, see the <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a>.</p>

<h2 id="base-tba">Next Step: Opening Build Orders &amp; Unit Counters</h2>
<ul>
  <li>Starting builders, resources, headquarters functions, and opening placement rules.</li>
  <li>Complete tech trees, building names, prices, construction times, health, armor, and weapons.</li>
  <li>Power and influence thresholds for every unit and upgrade.</li>
  <li>Repair rules, cancellation refunds, rebuilding, and structure veterancy.</li>
  <li>Map-specific building restrictions and every faction’s detection or stealth structures.</li>
  <li>Verified build orders for competitive patches and matchups.</li>
</ul>
<p>A trustworthy Dawn of War 4 base building guide can explain the architecture now, but optimized build orders must wait for repeatable testing. The confirmed picture is already distinct: orbital reach, armed expansion, a growing Power Matrix, and a connected Noosphere make faction choice visible in the shape of every base.</p>
`,
  },
  {
    slug: "dawn-of-war-4-resources-map-control-guide",
    title: "Dawn of War 4 Resources & Map Control Guide",
    seoTitle: "Dawn of War 4 Resources Guide",
    shortTitle: "Resources & Map Control Guide",
    excerpt: "Understand Dawn of War 4 resources, Resource Points, Power, Dominion, map control, reinforcement spending, and how faction economies shape expansion.",
    datePublished: "2026-08-07",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "9 min read",
    keywords: ["Dawn of War 4 resources", "Dawn of War IV Resource Points", "Dawn of War 4 map control"],
    officialStatus: "Based on official overview, AMA, and faction previews",
    sources: [
      { label: "Dawn of War IV official overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv" },
      { label: "AMA Developer Blog – Multiplayer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/ama-developer-blog-multiplayer" },
      { label: "Faction Deep Dive – Necrons", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/faction-deep-dive-necrons" },
      { label: "What we're building with Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/what-we-re-building-with-warhammer-40-000-dawn-of-war-iv" },
    ],
    faqs: [
      { question: "What resources are in Dawn of War 4?", answer: "Official material confirms Resource Points, Power, the Necron Dominion resource, and faction-specific economic systems. Requisition is also used in Crusade, but campaign-layer Requisition should not automatically be treated as the complete multiplayer economy." },
      { question: "How do Resource Points work in Dawn of War 4?", answer: "Players capture, control, and upgrade Resource Points to support their economy and territory. Exact income rates, upgrade prices, capture times, and decapture rules have not yet been published." },
      { question: "Why is Power important in Dawn of War 4?", answer: "Power helps gate stronger units and upgrades. The official Space Marine counter-advice specifically recommends denying Power because their elite units are expensive and require a large amount of it." },
      { question: "Does reinforcement spend resources?", answer: "Yes. On-field reinforcement commits resources to replace losses and keep units fighting. Developers warn that enabling auto-reinforce across many units can drain the economy quickly." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Dawn of War 4 ties economy directly to territory and combat. Players capture, control, and upgrade Resource Points; Power helps unlock stronger units and technology; Necrons generate Dominion through the Power Matrix; and on-field reinforcement spends resources to keep squads active. Exact income rates and prices remain TBA.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#resource-points">Resource Points</a> · <a href="#power-resource">Power</a> · <a href="#faction-economies">faction economies</a> · <a href="#combat-spending">combat spending</a> · <a href="#resource-tba">what remains TBA</a></nav>

<h2 id="resource-points">How Resource Points connect economy and territory</h2>
<p>The official Dawn of War IV overview presents control as a core activity: players capture, hold, and upgrade Resource Points while fighting across large areas of the map. That means income is not isolated inside the starting base. Economic growth requires units to reach contested ground, secure it, and prevent opponents from doing the same.</p>
<p>Resource Points also influence where faction infrastructure expands. Adeptus Mechanicus players are advised to extend the Noosphere Network toward key points, while Space Marine opponents are told to deny Resource Points—especially Power. Capturing a point can therefore affect income, building placement, defensive planning, reinforcement routes, and the locations where future battles occur.</p>

<table class="data-table">
  <thead><tr><th>Economic element</th><th>Confirmed role</th><th>Still unpublished</th></tr></thead>
  <tbody>
    <tr><td><strong>Resource Points</strong></td><td>Captured, controlled, and upgraded to support map-wide economy</td><td>Income, capture time, upgrade levels, and exact point types</td></tr>
    <tr><td><strong>Power</strong></td><td>Supports stronger units, research, and upgrades</td><td>Generator rules, rates, prices, and faction modifiers</td></tr>
    <tr><td><strong>Dominion</strong></td><td>Necron resource generated as the Power Matrix grows</td><td>Rate, cap, spending categories, and conversion rules</td></tr>
    <tr><td><strong>Requisition</strong></td><td>Confirmed currency in Crusade’s strategic layer</td><td>Whether the same name and rules define standard multiplayer income</td></tr>
    <tr><td><strong>Influence</strong></td><td>Needed alongside Power to reach stronger battlefield options</td><td>Acquisition, thresholds, interface, and exact terminology at launch</td></tr>
  </tbody>
</table>

<h2 id="power-resource">What Power is used for</h2>
<p>The in-engine trailer breakdown says stronger units require more Power and influence before they can be fielded. Building construction, research, and structure upgrades unlock those units, so Power sits inside the larger technology path rather than operating as a separate score. A player who controls territory but spends poorly may still reach important options later than an efficient opponent.</p>
<p>Space Marines provide the clearest official example of Power dependence. Their elite units are expensive, and the official counter-strategy explicitly tells opponents to deny their Resource Points, especially Power. This supports a practical conclusion without inventing numbers: attacking Power access can delay or constrain an elite army even when direct combat trades are difficult.</p>

<h2 id="faction-economies">How faction economies change map control</h2>
<p>All four factions need territory and production, but each turns map control into strength differently. The systems below are confirmed descriptions, not claims that the economies have identical efficiency or fixed competitive rankings.</p>

<h3>Space Marines: expensive force, selective coverage</h3>
<p>Space Marines field powerful individual squads but cannot cover every location. Fortifications can secure points while Reserves and the Thunderhawk Relay move troops toward pressure. Their replacement costs and Power needs reward preserving upgraded units instead of treating squads as disposable. Read the <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines guide</a> for the complete faction context.</p>

<h3>Orks: expansion through pressure</h3>
<p>Orks can build relatively cheap armed structures through almost any infantry unit. Spreading bases moves production closer to captured territory and lets aggression support further aggression. The trade-off is exposure: official guidance says Ork buildings are relatively easy to destroy, so opponents can reduce their map presence without defeating the entire army in one engagement.</p>

<h3>Necrons: Dominion and the Power Matrix</h3>
<p>The July Necron deep dive names Dominion as a resource generated by the Power Matrix. Many Necron buildings require the Matrix for placement and extend it after construction. A larger field produces more Dominion and strengthens friendly units fighting on it, so economic growth, buildable territory, healing, durability, and battlefield control reinforce one another.</p>
<p>This snowball has spatial counterplay. Opponents are advised to fight Necrons outside the Matrix and strike vulnerable positions elsewhere. Necrons can answer distance later through Tomb Pylons, Translocation Science, and the Monolith. Our <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons guide</a> records those confirmed mobility tools.</p>

<h3>Adeptus Mechanicus: Noosphere connections</h3>
<p>Adeptus Mechanicus buildings form a Noosphere Network linked to headquarters. The network unlocks technology and grants economic and combat boons within its reach. Expanding toward key Resource Points strengthens access, while the opponent can target Cogitator Relays in important positions to weaken the network. Map control is therefore valuable only while the connections survive.</p>

<h2 id="combat-spending">How combat can drain the economy</h2>
<p>On-field reinforcement makes resource management visible during a fight. Players can commit resources to replace squad members and extend a unit’s useful time at the front. According to the multiplayer AMA, auto-reinforced units become noticeably harder to eliminate, but using the setting across many squads can drain resources rapidly. Winning one engagement can still weaken the wider war if spending prevents production, technology, or expansion.</p>
<p>Retreat creates the opposite option: give up local control to preserve the unit and reduce replacement pressure. Cover can also reduce damage before reinforcement is needed, although Necrons do not use cover and have their own variant of on-field reinforcement. The <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">preservation mechanics guide</a> explains these systems in detail.</p>

<h2>Map control in each multiplayer objective</h2>
<p>Economy is not the only reason to hold territory. Domination awards Victory Points for controlling more Strategic Positions than the opponent. Maelstrom creates changing objectives across the map, and Annihilation requires destroying enemy headquarters while protecting your own. The value of a location therefore depends on both its resources and the selected win condition.</p>
<ul>
  <li><strong>Annihilation:</strong> resources support the force and technology needed to attack or defend headquarters.</li>
  <li><strong>Domination:</strong> control of Strategic Positions directly drives the victory score.</li>
  <li><strong>Maelstrom:</strong> mobility and flexible territory coverage help answer objectives that appear dynamically.</li>
</ul>
<p>See the <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes guide</a> for the confirmed objective rules and the <a href="/blog/dawn-of-war-4-base-building-guide">base building guide</a> for how structures support that territory.</p>

<h2>An economic decision framework from published material</h2>
<ol>
  <li><strong>Identify the current win condition.</strong> A valuable location must help the actual objective.</li>
  <li><strong>Protect essential Power access.</strong> Stronger units and technology depend on it.</li>
  <li><strong>Count reinforcement as spending.</strong> Auto-reinforce is not free durability.</li>
  <li><strong>Preserve upgraded units when practical.</strong> Retreat can protect previous economic investment.</li>
  <li><strong>Attack the opponent’s system, not only the point.</strong> Noosphere links and the Power Matrix create faction-specific vulnerabilities.</li>
  <li><strong>Avoid unsupported timings.</strong> Reassess priorities after official rates and prices are available.</li>
</ol>

<h2 id="resource-tba">What remains unconfirmed</h2>
<ul>
  <li>The complete standard multiplayer resource list and interface.</li>
  <li>Starting resources, income rates, storage caps, generators, and upkeep.</li>
  <li>Capture, neutralization, upgrade, and recapture times for Resource Points.</li>
  <li>Prices for units, buildings, research, Commanders, reinforcement, and repairs.</li>
  <li>Dominion generation rates and every Power Matrix bonus.</li>
  <li>Faction modifiers, team-game sharing, comeback mechanics, and map-specific point layouts.</li>
</ul>
<p>Dawn of War 4 resources matter because they connect the base, army, territory, and active battles. The official material already supports sound principles—control and upgrade points, protect access to Power, treat reinforcement as a real cost, and attack faction networks intelligently. Exact build orders and economic benchmarks must wait for launch data.</p>
`,
  },
  {
    slug: "dawn-of-war-4-voice-cast-characters",
    title: "Dawn of War 4 Voice Cast & Characters",
    seoTitle: "Dawn of War 4 Voice Cast & Characters",
    shortTitle: "Dawn of War 4 Voice Cast",
    excerpt: "See the confirmed Dawn of War 4 voice cast, including Brian Drummond as Gorgutz, Steve Blum as Cyrus, Alistair Petrie as the Lion, and every named role.",
    datePublished: "2026-08-12",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "9 min read",
    keywords: ["Dawn of War 4 voice cast", "Dawn of War IV actors", "Dawn of War 4 characters"],
    officialStatus: "Official cast announced August 5, 2026 · Game released Dec 3, 2026",
    sources: [
      { label: "Introducing the cast of Warhammer 40,000: Dawn of War IV", publisher: "Deep Silver", href: "https://www.deepsilver.com/gb/games/dawn-of-war-iv/news/introducing-the-cast-of-warhammer-40-000-dawn-of-war-iv" },
      { label: "Meet the new faces from the Story Trailer", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/meet-the-new-faces-from-our-epic-story-trailer" },
      { label: "Crafting an epic Dawn of War IV story", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/crafting-an-epic-dawn-of-war-iv-story-fit-for-the-warhammer-40-000-universe" },
    ],
    faqs: [
      { question: "Who voices Gorgutz in Dawn of War 4?", answer: "Brian Drummond returns as Ork Warboss Gorgutz. Deep Silver identifies him as the actor behind the character's established Dawn of War voice." },
      { question: "Who voices Cyrus in Dawn of War 4?", answer: "Steve Blum voices Cyrus, the Blood Ravens leader who returns to Kronus with Chief Librarian Jonah Orion." },
      { question: "Is the Lion in Dawn of War 4?", answer: "Yes. Deep Silver's official cast announcement lists Alistair Petrie as the Lion. The publisher has not explained the full extent of the character's role, so story details beyond the casting remain unconfirmed." },
      { question: "Does Dawn of War 4 have returning voice actors?", answer: "Yes. Brian Drummond returns as Gorgutz, while the announced ensemble also includes veteran Warhammer and game performers. The official article does not state that every returning character keeps a previous actor." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick answer:</strong> Deep Silver announced the Dawn of War IV voice cast on August 5, 2026. Confirmed performers include Brian Drummond as Gorgutz, Steve Blum as Cyrus, Aaron Neil as Jonah Orion, Alistair Petrie as the Lion, James Alexander as Thothmek, Joshua Manning as Guzcutta, and actors representing the Dark Angels, Adeptus Mechanicus, Orks, and Imperial forces.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#cast-list">complete cast list</a> · <a href="#returning-characters">returning characters</a> · <a href="#new-characters">new characters</a> · <a href="#story-clues">what the casting confirms</a> · <a href="#cast-tba">what remains unknown</a></nav>

<p>This article is for players looking for the confirmed Dawn of War 4 actors and the characters they portray. The table below follows Deep Silver's official announcement rather than fan databases or voice comparisons. Character descriptions use the publisher's story material and avoid revealing roles that have not been explained.</p>

<h2 id="cast-list">Confirmed Dawn of War 4 voice cast</h2>
<table class="data-table">
  <thead><tr><th>Actor</th><th>Confirmed role</th><th>Faction or group</th></tr></thead>
  <tbody>
    <tr><td><strong>Brian Drummond</strong></td><td>Warboss Gorgutz</td><td>Orks</td></tr>
    <tr><td><strong>Alex Jordan</strong></td><td>Chaplain Ezrael</td><td>Space Marines</td></tr>
    <tr><td><strong>Toby Longworth</strong></td><td>Various Space Marines, including the Redemptor Dreadnought</td><td>Space Marines</td></tr>
    <tr><td><strong>James Alexander</strong></td><td>Chronomancer Thothmek</td><td>Necrons</td></tr>
    <tr><td><strong>Alistair Petrie</strong></td><td>The Lion</td><td>Dark Angels</td></tr>
    <tr><td><strong>Steve Blum</strong></td><td>Cyrus</td><td>Blood Ravens</td></tr>
    <tr><td><strong>Chris Tester</strong></td><td>Ork voices</td><td>Orks</td></tr>
    <tr><td><strong>Richard Reed</strong></td><td>Marshal Sek-Ix-23</td><td>Adeptus Mechanicus</td></tr>
    <tr><td><strong>Trev Fleming</strong></td><td>Engram</td><td>Not specified in the cast announcement</td></tr>
    <tr><td><strong>Joseph Capp</strong></td><td>Buzzsnap</td><td>Not specified in the cast announcement</td></tr>
    <tr><td><strong>Ben Whitehead</strong></td><td>Magos Dominus Nulpherus-1</td><td>Adeptus Mechanicus</td></tr>
    <tr><td><strong>Jess Nesling</strong></td><td>Potentia-Delta-9</td><td>Adeptus Mechanicus</td></tr>
    <tr><td><strong>Joshua Manning</strong></td><td>Beastboss Guzcutta</td><td>Orks</td></tr>
    <tr><td><strong>Bethan Bixton Bate</strong></td><td>Governor Augusta Vorn</td><td>Imperial government</td></tr>
    <tr><td><strong>Ashley Zhangazha</strong></td><td>Company Master Astoran</td><td>Dark Angels</td></tr>
    <tr><td><strong>Aaron Neil</strong></td><td>Chief Librarian Jonah Orion</td><td>Blood Ravens</td></tr>
  </tbody>
</table>
<p>The announcement names 16 performers or role groups. It should not be treated as a guarantee that the list covers every campaign character, multiplayer unit voice, narrator, or localization cast: Deep Silver presented it as an introduction to the ensemble, and this archive has not verified it against the shipped game's full end credits.</p>

<h2 id="returning-characters">Returning Dawn of War characters</h2>
<h3>Brian Drummond as Gorgutz</h3>
<p>Brian Drummond returns as Warboss Gorgutz, one of the series' most recognizable Ork leaders. Gorgutz appears in the opening story setup as the Ork force that ambushes the Blood Ravens above Kronus. His presence connects the new campaign to earlier Dawn of War conflicts without making the story a direct continuation of every previous plot.</p>
<p>For players interested in how the character's army works rather than the performance, our <a href="/blog/dawn-of-war-4-orks-faction-guide">Dawn of War 4 Orks guide</a> covers the confirmed Waaagh! system, armed buildings, inexpensive expansion, and Guzcutta's role.</p>

<h3>Steve Blum as Cyrus</h3>
<p>Steve Blum voices Cyrus, who returns as a leader of the Blood Ravens. The official story material says Cyrus and Chief Librarian Jonah Orion travel to Kronus to recruit new aspirants and rebuild their Chapter. The Ork ambush interrupts that mission and brings both forces to the planet's surface.</p>

<h3>Aaron Neil as Jonah Orion</h3>
<p>Aaron Neil plays Chief Librarian Jonah Orion. Jonah's presence alongside Cyrus establishes the Blood Ravens leadership at the centre of the returning Chapter's campaign. Deep Silver has not published a mission-by-mission account of his abilities or playable appearances.</p>

<h2 id="new-characters">New and newly identified characters</h2>
<h3>Alistair Petrie as the Lion</h3>
<p>The cast announcement officially lists Alistair Petrie as the Lion. This is a major character confirmation for Dark Angels followers, but the casting alone does not establish how many missions feature him, whether he is directly playable, or how his appearance affects the larger Warhammer 40,000 timeline. Those questions go beyond what the casting announcement establishes; answering them requires the shipped campaign or further publisher material, which this archive has not reviewed firsthand.</p>

<h3>Dark Angels leadership</h3>
<p>Alex Jordan voices Chaplain Ezrael, while Ashley Zhangazha voices Company Master Astoran. The Dark Angels make a critical intervention when Imperial forces on Kronus call for aid, and players command both Dark Angels and Blood Ravens during the Space Marines campaign. For the gameplay distinction, see the <a href="/blog/space-marines-dark-angels-sub-faction-differences">Blood Ravens vs Dark Angels guide</a>.</p>

<h3>Adeptus Mechanicus ensemble</h3>
<p>Richard Reed voices Marshal Sek-Ix-23, Jess Nesling voices Potentia-Delta-9, and Ben Whitehead voices Magos Dominus Nulpherus-1. Their faction has discovered a Necron complex beneath Kronus and initially struggles to identify whether it is a tomb or a prison. The cast establishes all three as story figures, but it does not prove that every named character is a selectable multiplayer Commander.</p>
<p>The distinction matters because KING Art Games describes competitive Commanders as generic faction units outside the campaign. Our <a href="/blog/dawn-of-war-4-commanders-guide">Commander guide</a> separates named story roles from confirmed multiplayer rules.</p>

<h3>Necrons and Orks</h3>
<p>James Alexander voices Chronomancer Thothmek, the first confirmed Necron Commander, while the official Necron preview identifies Ahmnok as a second playable Commander. Joshua Manning plays Beastboss Guzcutta, a new Ork rival who begins on foot and later unlocks a Squigosaur mount. Chris Tester supplies additional Ork voices.</p>

<h2 id="story-clues">What the cast list confirms about the story</h2>
<p>The cast announcement reinforces several source-backed conclusions. The campaign includes returning Blood Ravens leaders, Gorgutz, a Dark Angels intervention, a substantial Adeptus Mechanicus expedition, and a Necron conflict centred on a hidden power beneath Kronus. The Lion's casting also confirms his presence even though the scope of that appearance remains undisclosed.</p>
<p>Dawn of War IV takes place roughly 200 years after Dawn of War: Dark Crusade. The Great Rift has divided the galaxy and left Kronus—and some Blood Ravens—stranded. KING Art Games and Black Library author John French built four separate faction campaigns that connect to one overarching story. The announced 70-plus missions can be played solo or with one friend.</p>
<p>Those facts provide context, not a complete plot summary. A character appearing in the cast does not reveal survival, allegiance, mission count, boss status, or multiplayer availability. Treating credits as spoilers would go beyond what Deep Silver has announced.</p>

<h2>Are all of these actors in every language?</h2>
<p>The announced list describes the English-language cast. Steam currently lists full audio only for English, while 13 languages receive interface and subtitle support. Localization availability can change, so players should verify the language table on Steam before purchase rather than assuming every subtitle language has a separate dub.</p>

<h2 id="cast-tba">What remains unconfirmed</h2>
<ul>
  <li>The complete end-credit cast and every minor or multiplayer unit role.</li>
  <li>Whether every previously known character is voiced by a returning performer.</li>
  <li>The full narrative role, mission count, and playable status of the Lion.</li>
  <li>How Engram and Buzzsnap fit into the four faction campaigns.</li>
  <li>Whether additional full-audio languages will be announced.</li>
  <li>Performance details that would reveal campaign spoilers.</li>
</ul>
<p>The reliable answer is the official roster above: Dawn of War 4, released December 3, 2026, combines returning franchise voices with a large new ensemble. This page will be updated if Deep Silver publishes additional casting or full credits.</p>
`,
  },
  {
    slug: "dawn-of-war-4-best-pc-settings-fps-stutter-fix",
    title: "Dawn of War 4 Best PC Settings, Stutter & Screen Tearing Fix",
    seoTitle: "Dawn of War 4 Best Settings, Stutter & Tearing Fix",
    shortTitle: "Best PC Settings, Stutter & Tearing Fix",
    excerpt: "Optimize Dawn of War 4 on PC: best graphics settings for 60+ FPS, camera stutter & screen tearing fixes (G-Sync/FreeSync/V-Sync), and free PC Spec Checker.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-27",
    author: "Jerry Thomas",
    category: "System Specs",
    readTime: "8 min read",
    keywords: [
      "Dawn of War 4 best settings",
      "Dawn of War 4 FPS fix",
      "Dawn of War 4 stuttering fix",
      "Dawn of War 4 crash fix",
    ],
    officialStatus: "Launch Technical Guide · Day 1 Patch Checked (Dec 4)",
    sources: [
      { label: "Dawn of War IV Steam Store & Technical Hub", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
      { label: "Dawn of War IV Official Support & FAQ", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
    ],
    faqs: [
      { question: "What are the best graphics settings for Dawn of War 4?", answer: "Use Exclusive Fullscreen, V-Sync Off (cap FPS externally), High Textures, Medium Shadows, Medium Effects/Particles, Medium Environment Clutter, and Low or Medium Post-Processing. Avoid the Extreme preset unless you have excess VRAM and a high-end CPU." },
      { question: "How do I fix camera panning stutters in Dawn of War 4?", answer: "Cap your frame rate to your monitor's refresh rate using NVIDIA Control Panel, AMD Adrenalin, or RTSS; ensure the 125 GB install is on an SSD; and enable Hardware-Accelerated GPU Scheduling (HAGS) in Windows Graphics Settings." },
      { question: "Why does Dawn of War 4 hitch on the Last Stand match-result screen?", answer: "Early Access testers have reported a brief memory/frame-rate hitch when match-result screens trigger in co-op modes like Last Stand. Give the screen a few seconds before alt-tabbing, and restart the client if memory stays elevated." },
      { question: "Does Dawn of War 4 work on Steam Deck or Linux?", answer: "Valve currently lists Dawn of War IV as Unsupported on SteamOS out of the box. Linux players testing via Proton report that the game boots and runs, though minor shader-compilation hiccups occur during initial play." },
      { question: "How do I fix screen tearing in Dawn of War 4?", answer: "Keep in-game V-Sync Off, switch Display Mode to Exclusive Fullscreen, enable G-Sync or FreeSync on your monitor, and cap your FPS 3 frames below your monitor refresh rate (e.g., 141 FPS on 144Hz) in NVIDIA Control Panel or AMD Adrenalin—with driver-level V-Sync On." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Launch Tech Note (Updated Dec 4, 2026):</strong> <em>Dawn of War IV</em> is out now globally with the Day 1 Patch live. While modern GPUs deliver solid baseline frame rates, <strong>fast camera panning stutters</strong> and <strong>late-game CPU spikes</strong> remain the two most common bottlenecks. Apply the settings table below before starting a 3v3/4v4 match.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#best-settings">best PC settings table</a> · <a href="#stutter-fix">fix camera stutter</a> · <a href="#crash-fixes">crash &amp; Last Stand fixes</a> · <a href="#steam-deck">Steam Deck &amp; Linux status</a></nav>

<h2 id="best-settings">1. Best Optimized PC Graphics Settings (Quality vs. FPS)</h2>
<p>In large-scale RTS engagements—especially when <a href="/blog/dawn-of-war-4-orks-faction-guide">Ork mobs</a> or <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necron late-game waves</a> flood the screen—shadows, particle bursts, and ground clutter cause far sharper frame-time dips than texture resolution. Start with this balanced configuration instead of the heavy <em>Extreme</em> preset:</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Setting</th>
      <th>Recommended Value</th>
      <th>Performance Impact &amp; Why</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Display Mode</strong></td>
      <td>Exclusive Fullscreen</td>
      <td>Reduces input lag and avoids Windows desktop compositor overhead.</td>
    </tr>
    <tr>
      <td><strong>Resolution</strong></td>
      <td>Native (1080p for mid-range GPUs)</td>
      <td>Drop to 1080p if your GPU sits near the GTX 1660 / RX 5700 minimum tier.</td>
    </tr>
    <tr>
      <td><strong>V-Sync</strong></td>
      <td>Off (Cap FPS externally)</td>
      <td>Prevents mouse drag; pair with G-Sync/FreeSync or a driver frame cap.</td>
    </tr>
    <tr>
      <td><strong>Overall Preset</strong></td>
      <td>High or Custom</td>
      <td>Avoid <em>Extreme</em>—it heavily taxes VRAM and pipeline state objects with minimal visual gain.</td>
    </tr>
    <tr>
      <td><strong>Shadow Quality</strong></td>
      <td>Medium or High</td>
      <td>One of the biggest FPS wins during massive multi-faction battles.</td>
    </tr>
    <tr>
      <td><strong>Effects / Particles</strong></td>
      <td>Medium</td>
      <td>Stops sudden frame drops when artillery, bolters, and explosions stack.</td>
    </tr>
    <tr>
      <td><strong>Texture Quality</strong></td>
      <td>High</td>
      <td>Depends mainly on VRAM (8 GB+ handles High easily with almost zero FPS cost).</td>
    </tr>
    <tr>
      <td><strong>Post-Processing</strong></td>
      <td>Low or Medium</td>
      <td>Removes heavy blur and chromatic aberration for cleaner tactical readability.</td>
    </tr>
    <tr>
      <td><strong>Environment / Clutter</strong></td>
      <td>Medium</td>
      <td>Cuts ground debris overhead during rapid camera panning across Kronus maps.</td>
    </tr>
  </tbody>
</table>

<h2 id="stutter-fix">2. How to Fix Camera Panning Stutters &amp; Micro-Freezes</h2>
<p>Even on rigs meeting the <a href="/blog/dawn-of-war-4-system-requirements-speculations">official 32 GB RAM / RTX 3060 Ti recommended specs</a>, uncapped frame rates can trigger uneven frame pacing when whipping the camera across the map:</p>
<ol>
  <li><strong>Lock Your Frame Rate Externally:</strong> Set a fixed FPS cap (60, 120, or 144 FPS to match your monitor) in NVIDIA Control Panel, AMD Software: Adrenalin Edition, or RivaTuner (RTSS).</li>
  <li><strong>Confirm SSD Installation:</strong> Because the game requires <strong>125 GB</strong> of storage and streams unit models, voice lines, and Sync Kill animations dynamically, running it from a mechanical HDD causes severe streaming hitches.</li>
  <li><strong>Enable Hardware-Accelerated GPU Scheduling (HAGS):</strong> Open Windows <em>Settings → System → Display → Graphics → Default graphics settings</em>, toggle <strong>Hardware-accelerated GPU scheduling</strong> On, and reboot.</li>
  <li><strong>Close Heavy Background Tabs on 16 GB RAM PCs:</strong> The official minimum is 16 GB RAM, while recommended is 32 GB. Closing browsers and capture tools prevents Windows from paging memory mid-battle.</li>
</ol>

<h2 id="crash-fixes">3. Fixing Startup Crashes &amp; Early Access Known Bugs</h2>
<p>If you hit a Crash to Desktop (CTD) or a freeze during the Early Access window (Nov 30 – Dec 3):</p>
<ul>
  <li><strong>Disable Overlays First:</strong> Turn off Discord Overlay, GeForce Experience/NVIDIA App Overlay, Xbox Game Bar, and Steam Overlay if you experience mid-mission crashes.</li>
  <li><strong>Verify Steam Files:</strong> Right-click <em>Dawn of War IV</em> in Steam → <em>Properties → Installed Files → Verify integrity of game files</em>.</li>
  <li><strong>Clean-Install Launch Drivers:</strong> Update to the latest NVIDIA Game Ready or AMD Adrenalin driver released for the December launch window.</li>
  <li><strong>Last Stand Post-Match Hitch Workaround:</strong> Early Access players have flagged a sharp frame-rate drop/memory hitch when match-result screens trigger in <a href="/blog/dawn-of-war-4-last-stand-mode-guide">Last Stand</a>. Avoid alt-tabbing during the end-of-match transition and restart the game if menus remain sluggish afterward.</li>
</ul>

<h2 id="steam-deck">4. Steam Deck &amp; Linux (Proton) Launch Status</h2>
<p>Valve currently lists <em>Warhammer 40,000: Dawn of War IV</em> as <strong>Unsupported</strong> on SteamOS out of the box. Early Linux testers running the game through Proton report that it does boot and play, with minor shader-compilation stutters during early missions. Until official verification or a Steam Deck preset arrives, desktop Windows 11 PC remains the primary supported experience.</p>

<h2 id="screen-tearing">5. How to Fix Screen Tearing in Dawn of War 4</h2>
<p>Horizontal screen tearing is common when panning fast across Kronus maps with uncapped frame rates or Borderless Windowed mode. Use the exact driver setup below to eliminate tearing without adding mouse input lag:</p>
<ol>
  <li><strong>G-Sync / FreeSync Monitors:</strong> Keep in-game <strong>V-Sync Off</strong>, enable <strong>V-Sync On</strong> globally in NVIDIA Control Panel / AMD Adrenalin, and set a <strong>Max Frame Rate 3 FPS below your refresh rate</strong> (e.g. <code>141 FPS</code> for 144Hz, <code>117 FPS</code> for 120Hz).</li>
  <li><strong>Standard 60Hz Monitors (No Variable Refresh):</strong> Switch to <strong>Exclusive Fullscreen</strong>, cap FPS to <strong>60</strong> in GPU drivers, and enable <strong>Fast Sync (NVIDIA)</strong> or <strong>Enhanced Sync (AMD)</strong> for tear-free camera panning.</li>
  <li><strong>Ultrawide 32:9 Displays:</strong> Confirm you are running the latest Steam build (Day 1 Patch / Patch 2) and select your native refresh rate explicitly in Windows Display Settings.</li>
</ol>

<div class="recommendation-box">
  <h3>Quick 60-Second Optimization Checklist</h3>
  <ul>
    <li>Set <strong>Exclusive Fullscreen</strong>, <strong>Shadows: Medium</strong>, <strong>Particles: Medium</strong>, <strong>Post-Processing: Low</strong>.</li>
    <li>Cap FPS at your monitor refresh rate in GPU drivers to eliminate camera pan stutter.</li>
    <li>Keep the 125 GB install on an NVMe/SATA SSD and disable third-party overlays.</li>
  </ul>
</div>
`,
  },
  {
    slug: "dawn-of-war-4-beginners-guide-campaign-combat-tips",
    title: "Dawn of War 4 Beginner's Guide: 12 Essential Launch Tips",
    seoTitle: "Dawn of War 4 Beginner's Guide & Launch Tips",
    shortTitle: "Beginner's Guide & Campaign Tips",
    excerpt: "New to Dawn of War 4? Master control groups, cover discipline, Kronus branching campaign choices, Requisition economy, and which of the 4 launch factions to pick first.",
    datePublished: "2026-12-01",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "9 min read",
    keywords: [
      "Dawn of War 4 beginner guide",
      "Dawn of War 4 tips and tricks",
      "Dawn of War 4 campaign guide",
      "how to play Dawn of War 4",
    ],
    officialStatus: "Beginner Field Guide · Updated Jan 1, 2027",
    sources: [
      { label: "Dawn of War IV Official Game Overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Dawn of War IV Steam Store Page", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "Which faction is best for beginners in Dawn of War 4?", answer: "Space Marines are the most forgiving starting army thanks to durable elite squads, straightforward base structures, and flexible tactical abilities. Orks are a strong second choice if you prefer aggressive swarm play." },
      { question: "Does Dawn of War 4 play more like Dawn of War 1 or Dawn of War 2?", answer: "It blends both: you get classic base building, resource nodes, and large armies from Dawn of War 1 paired with squad preservation, cover mechanics, and hero commanders inspired by Dawn of War 2." },
      { question: "Do choices on the Kronus campaign map matter?", answer: "Yes. Strategic map decisions can open certain missions while locking out mutually exclusive paths, so review territorial rewards before committing to your next mission." },
      { question: "Can you play the Dawn of War 4 campaign in co-op?", answer: "Yes, the campaign supports both solo play and two-player online co-op." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Welcome Back to Kronus (Updated Jan 1, 2027):</strong> <em>Dawn of War IV</em> launched on December 3, 2026 and combines classic <em>DoW 1</em> base building with <em>DoW 2</em> squad micro. Whether you are starting the campaign or your first skirmishes, use these 12 core habits to avoid early campaign wipes and skirmish losses. This guide is research-archive synthesis, not firsthand play—the author has not played the game.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#combat-basics">combat fundamentals</a> · <a href="#campaign-tips">Kronus campaign strategy</a> · <a href="#first-faction">picking your first faction</a> · <a href="#launch-qol">Army Painter &amp; QoL tips</a></nav>

<h2 id="combat-basics">1. Combat Fundamentals: Beat the "Blob" Habit Early</h2>
<ol>
  <li><strong>Split Your Army Into Control Groups:</strong> On Normal difficulty, selecting every unit and attack-moving ("bolter-blobbing") can brute-force early encounters—but it collapses fast against smarter AI, artillery, or human opponents. Assign frontline melee, ranged infantry, and anti-vehicle squads to separate hotkeys (<code>Ctrl+1</code>, <code>Ctrl+2</code>, <code>Ctrl+3</code>).</li>
  <li><strong>Respect Cover and Suppression:</strong> Ranged squads standing in open terrain melt quickly and get pinned by heavy weapons. Park infantry behind craters, rubble, and barricades before engaging. Review our dedicated <a href="/blog/dawn-of-war-4-cover-retreat-reinforcement-guide">cover, retreat &amp; reinforcement guide</a> for positioning rules.</li>
  <li><strong>Tie Up Shooters With Melee:</strong> Use durable melee units or commanders to lock down enemy heavy weapon teams so they stop firing while your ranged squads deal uncontested damage.</li>
  <li><strong>Retreat Before a Squad Dies:</strong> Replacing a wiped veteran squad costs far more Requisition than pulling a battered squad back to reinforce.</li>
</ol>

<h2 id="campaign-tips">2. Kronus Campaign Strategy &amp; Economy</h2>
<ol start="5">
  <li><strong>Check Branching Map Rewards Before Picking Missions:</strong> The multi-faction campaign spans dozens of hours and features branching strategic decisions where choosing one mission can lock out another. Inspect territorial bonuses and unit unlocks before launching.</li>
  <li><strong>Expect Sudden Objective Shifts:</strong> Campaign missions regularly pivot from methodical assaults into desperate base-defense waves (especially against Necron or Ork counterattacks) or gauntlet retreats. Never leave your home base completely undefended.</li>
  <li><strong>Lock Down Requisition Points Early:</strong> Map control is economy. Capture strategic nodes in the first two minutes and fortify key choke points with listening posts and generators—starving the AI of resources is easier than cracking a fully teched fortress. See our <a href="/blog/dawn-of-war-4-resources-map-control-guide">resources &amp; map control guide</a>.</li>
  <li><strong>Balance Teching vs. Army Count:</strong> Do not rush straight to high-tier vehicles while leaving your frontline empty. Build enough Tier 1 infantry to hold map nodes before spending heavy Power on tech structures.</li>
</ol>

<h2 id="first-faction">3. Which Launch Faction Should Beginners Pick First?</h2>
<p>All four launch factions have dedicated campaigns and sharply different economies. Use this quick comparison to pick your starting army:</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Faction</th>
      <th>Beginner Fit</th>
      <th>Core Strength</th>
      <th>Deep Guide</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Space Marines</strong></td>
      <td>Best for Beginners</td>
      <td>Durable elite squads, versatile commanders, forgiving micro</td>
      <td><a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines Guide →</a></td>
    </tr>
    <tr>
      <td><strong>Orks</strong></td>
      <td>Beginner-to-Mid</td>
      <td>Relentless numbers, armed buildings, escalating Waaagh! pressure</td>
      <td><a href="/blog/dawn-of-war-4-orks-faction-guide">Orks Guide →</a></td>
    </tr>
    <tr>
      <td><strong>Necrons</strong></td>
      <td>Intermediate</td>
      <td>Slow, relentless attrition, unit regeneration, oppressive late-game</td>
      <td><a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons Guide →</a></td>
    </tr>
    <tr>
      <td><strong>Adeptus Mechanicus</strong></td>
      <td>Advanced</td>
      <td>Linked Noosphere base layouts, specialized tech firepower</td>
      <td><a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">AdMech Guide →</a></td>
    </tr>
  </tbody>
</table>

<h2 id="launch-qol">4. Quality-of-Life Tips</h2>
<ol start="9">
  <li><strong>Customize Your Chapter in the Army Painter:</strong> Reviewers have singled out the Army Painter as one of the best tabletop-style customization tools in the genre—set up your custom Space Marine Chapter or Ork clan colors before queuing multiplayer.</li>
  <li><strong>Don't Hesitate to Tune Difficulty:</strong> Certain campaign gauntlets spike sharply in intensity; stepping down difficulty to learn enemy hard counters is far faster than brute-forcing a brick wall.</li>
  <li><strong>Use Skirmish &amp; Last Stand as Practice:</strong> Before jumping into ranked <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes</a>, test build orders against AI in Skirmish or level up hero micro in 3-player <a href="/blog/dawn-of-war-4-last-stand-mode-guide">Last Stand</a>.</li>
  <li><strong>Dial In PC Settings First:</strong> If you notice camera pan stutter during big fights, apply our <a href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix">Dawn of War 4 best PC settings &amp; stutter fix guide</a> before blaming your hardware.</li>
</ol>
`,
  },
  {
    slug: "dawn-of-war-4-early-access-launch-guide-worth-buying",
    title: "Dawn of War 4 After Launch: State of the Game & Buying Verdict",
    seoTitle: "Dawn of War 4 State of the Game & Buying Verdict (2027)",
    shortTitle: "State of the Game & Buying Verdict",
    excerpt: "Dawn of War IV launched December 3, 2026 and is on Patch 2. What the launch reviews praised, which rough edges patches have addressed, and whether Standard or Commander Edition is worth it now.",
    datePublished: "2026-12-01",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Pre-order & Editions",
    readTime: "7 min read",
    keywords: [
      "Dawn of War 4 early access",
      "is Dawn of War 4 worth buying",
      "Dawn of War 4 review summary",
      "Dawn of War 4 known bugs",
    ],
    officialStatus: "Out Now · Patch 2 (Dec 17) · Buying Verdict",
    sources: [
      { label: "Dawn of War IV Steam Store Page", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
      { label: "Editions & Year One Expansion Details", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv/news/warhammer-40-000-dawn-of-war-iv-s-release-date-pre-order-dlc-plans-confirmed" },
    ],
    faqs: [
      { question: "Is Dawn of War 4 out now?", answer: "Yes. Dawn of War IV launched globally on Steam on December 3, 2026. The current build is Patch 2 (December 17, 2026), with Patch 3 reported as planned for the first week of January 2027." },
      { question: "How was Dawn of War 4 received at launch?", answer: "Launch-period critical impressions were broadly positive, praising a return to classic Dawn of War 1 base building combined with Dawn of War 2 squad and hero depth, plus a standout Army Painter. This archive summarizes reported reception; it is not a review site and the author has not played the game." },
      { question: "What issues have patches addressed so far?", answer: "Hotfixes and Patch 1/Patch 2 addressed stability, matchmaking and input responsiveness, Last Stand fixes, and Ork/Walker balance. See the patch tracker for the full sequence." },
      { question: "Standard or Commander Edition?", answer: "Standard ($59.99) contains the full base game. Commander ($89.99) adds the Blood Ravens Story Prologue, the 2027 Aftermath expansion, and the soundtrack — worth it only if you want that content, since the early-access window has passed." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Updated January 1, 2027:</strong> Dawn of War IV launched globally on <strong>December 3, 2026</strong> and is currently on <strong>Patch 2 (December 17)</strong>. This page was originally written during the Commander Edition early-access window and has been revised into a post-launch summary. Kronus Archive is a research archive — the author has not played the game — so reception points below summarize cited reporting, not first-hand review.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#whats-working">what reviewers praised</a> · <a href="#known-issues">launch rough edges and patch response</a> · <a href="#buy-or-wait">which edition to buy</a></nav>

<h2 id="whats-working">1. What Launch Coverage Praised</h2>
<p>Reviews and reported impressions from the November 30 advance-access rollout and December 3 launch frame <em>Dawn of War IV</em> as a genuine course correction for the franchise after the divisive <em>Dawn of War III</em>:</p>
<ul>
  <li><strong>True Classic RTS Return:</strong> Base building, territorial Requisition control, and large army clashes from <em>Dawn of War I</em> are back, blended cleanly with squad preservation and hero commander abilities inspired by <em>Dawn of War II</em>.</li>
  <li><strong>Four Distinct Kronus Campaigns:</strong> All four launch armies—<a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a>, <a href="/blog/dawn-of-war-4-orks-faction-guide">Orks</a>, <a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons</a>, and the series-debut <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus</a>—bring distinct economies and intertwined story perspectives.</li>
  <li><strong>Standout Army Painter:</strong> Tabletop fans and reviewers have singled out the Army Painter as a highlight, making custom Chapter and warband color schemes effortless.</li>
  <li><strong>Solid Baseline GPU Performance:</strong> On modern hardware meeting the <a href="/blog/dawn-of-war-4-system-requirements-speculations">official PC specs</a>, High settings hold strong frame rates even in busy prologue battles.</li>
</ul>

<h2 id="known-issues">2. Launch Rough Edges — and What Patches Did</h2>
<p>These were the caveats reported during the early-access window. Since launch, Hotfix 1.0.5, Patch 1 (Dec 10) and Patch 2 (Dec 17) have addressed stability, input/matchmaking, and balance; our <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">patch tracker</a> compares each update side by side:</p>

<table class="data-table">
  <thead>
    <tr>
      <th>Area</th>
      <th>Reported at Launch</th>
      <th>Practical Impact</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Online Matchmaking Pool</strong></td>
      <td>Smaller population during Commander-only window</td>
      <td>Resolved as a structural issue by the December 3 global launch; Patch 1 also improved matchmaking.</td>
    </tr>
    <tr>
      <td><strong>Last Stand Result Screen</strong></td>
      <td>Reported FPS drop / memory hitch on match end</td>
      <td>Last Stand fixes shipped in the Day 1 patch and Patch 2 (wargear after revives).</td>
    </tr>
    <tr>
      <td><strong>Camera Panning Stutters</strong></td>
      <td>Micro-stutters on uncapped FPS or Extreme preset</td>
      <td>Fixable via driver FPS cap + Medium shadows/particles (<a href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix">full fix guide</a>).</td>
    </tr>
    <tr>
      <td><strong>Steam Deck / SteamOS</strong></td>
      <td>Listed as Unsupported out of the box</td>
      <td>Desktop Windows 11 PC is the primary target; Linux Proton runs with minor shader hitches.</td>
    </tr>
  </tbody>
</table>

<h2 id="buy-or-wait">3. Should You Buy Commander Edition or Standard Edition?</h2>
<div class="recommendation-box">
  <h3>Buying Verdict (January 2027)</h3>
  <ul>
    <li><strong>Pick Standard Edition ($59.99) if:</strong> You want the base game (all 4 launch factions, full campaign, Skirmish, multiplayer, and Last Stand). The early-access benefit of Commander Edition has expired.</li>
    <li><strong>Buy Commander Edition ($89.99) if:</strong> You want the <em>Blood Ravens Story Prologue</em>, the 2027 <em>Aftermath</em> campaign expansion (with a new faction), and the digital soundtrack — that content, not access timing, is now the whole case for the $30 difference.</li>
  </ul>
</div>
<p>Comparing editions in detail? See our <a href="/blog/dawn-of-war-4-release-date-editions-early-access">editions comparison</a> and the <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">full patch tracker</a>, or dive straight into our <a href="/blog/dawn-of-war-4-beginners-guide-campaign-combat-tips">Dawn of War 4 beginner&apos;s guide</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-patch-notes-hotfix-1-0-3",
    title: "Dawn of War 4 Patch Notes: Patch 2, Patch 1 & Hotfix History",
    seoTitle: "Dawn of War 4 Patch Notes: Patch 2, Patch 1 & Hotfixes",
    shortTitle: "Patch Notes: Patch 2, Patch 1 & Hotfixes",
    excerpt: "Full Dawn of War 4 Steam patch history through December 2026: Patch 2 (Ork & Walker rebalance, new Space Marine decals), Patch 1 (input & matchmaking), Hotfix 1.0.6, Hotfix 1.0.5, and Day 1 Patch.",
    datePublished: "2026-12-03",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "System Specs",
    readTime: "8 min read",
    keywords: [
      "Dawn of War 4 patch notes",
      "Dawn of War 4 Patch 2",
      "Dawn of War 4 Patch 1",
      "Dawn of War 4 Hotfix 1.0.6",
      "Dawn of War 4 Hotfix 1.0.5",
      "Dawn of War 4 Hotfix 1.0.3",
    ],
    officialStatus: "Updated Jan 1, 2027 · Patch 2 Live on Steam",
    sources: [
      { label: "Dawn of War IV Steam News & Patch Hub", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
      { label: "Dawn of War IV Official Support & Updates", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
    ],
    faqs: [
      { question: "What changed in Dawn of War 4 Patch 2 (December 17, 2026)?", answer: "Patch 2 focused on Ork and Walker unit rebalancing, general stability fixes, and expanding the Army Painter with new Space Marine decals." },
      { question: "What did Dawn of War 4 Patch 1 (December 10) improve?", answer: "Patch 1 was the first major post-launch update, targeting RTS input responsiveness, faster online matchmaking, and broad multiplayer balance adjustments." },
      { question: "What was in Hotfix 1.0.5 (December 4)?", answer: "Hotfix 1.0.5 delivered initial faction balance tweaks—particularly for Adeptus Mechanicus and Space Marines—alongside multiplayer lobby and Army Painter fixes." },
      { question: "Is there an official Patch 1.0.4 on Steam?", answer: "No. KING Art Games moved from Hotfix 1.0.3 (Dec 1) and the Day 1 Patch (Dec 3) to Hotfix 1.0.5 (Dec 4), Hotfix 1.0.6 (Dec 8), Patch 1 (Dec 10), and Patch 2 (Dec 17). References to 1.0.4 usually refer to community Nexus Mods releases." },
      { question: "What did Hotfix 1.0.6 (December 8) fix?", answer: "Hotfix 1.0.6 fixed a Necron-related crash, a CPU-specific Connection Error, and a multiplayer unit-spawn exploit. It contained no balance changes. The hotfix was announced via the official Discord, as reported by multiple patch trackers." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Updated Jan 1, 2027 — Patch 2 Live on Steam:</strong> KING Art Games shipped six sequential launch-month updates—<strong>Patch 2 (Dec 17)</strong>, <strong>Patch 1 (Dec 10)</strong>, <strong>Hotfix 1.0.6 (Dec 8)</strong>, <strong>Hotfix 1.0.5 (Dec 4)</strong>, the <strong>Day 1 Patch (Dec 3)</strong>, and <strong>Hotfix 1.0.3 (Dec 1)</strong>. See every major balance, stability, and Army Painter change below.</div>

<h2>Patch Timeline at a Glance (Archive Synthesis)</h2>
<p>The table below is our own comparison compiled from the official notes linked in each section — it exists so readers can see the sequence without opening six announcements. Dates and focus areas are publisher-stated; the "what it means" column is labeled archive synthesis.</p>
<table class="data-table"><thead><tr><th>Update</th><th>Date</th><th>Official focus</th><th>What it means (synthesis)</th></tr></thead><tbody>
<tr><td>Hotfix 1.0.3</td><td>Dec 1, 2026</td><td>Steam Cloud Saves, Last Stand stability</td><td>Early-access housekeeping before global launch</td></tr>
<tr><td>Day 1 Patch</td><td>Dec 3, 2026</td><td>Launch build, Army Painter pause, ultrawide support</td><td>The build most launch reviews describe</td></tr>
<tr><td>Hotfix 1.0.5</td><td>Dec 4, 2026</td><td>First balance tweaks (AdMech, Space Marines), lobby fixes</td><td>First signal of KING Art's balance cadence: weekly</td></tr>
<tr><td>Hotfix 1.0.6</td><td>Dec 8, 2026</td><td>Necron crash fix, CPU-specific Connection Error fix, multiplayer unit-spawn exploit fix; no balance changes</td><td>Stability and fair-play housekeeping between the two balance passes</td></tr>
<tr><td>Patch 1</td><td>Dec 10, 2026</td><td>Input responsiveness, matchmaking, multiplayer balance</td><td>Feel and queue quality over unit numbers</td></tr>
<tr><td>Patch 2</td><td>Dec 17, 2026</td><td>Ork and Walker rebalancing, 100+ Painter decals, Maelstrom and settings changes</td><td>First faction-direction patch; basis for our current tier synthesis</td></tr>
</tbody></table>
<p>Patch 3 was reported as planned for the first week of January 2027; this tracker will be updated when official notes publish. Separately, the <strong>December 18 Development Update</strong> outlined 2027 plans—including pings, spectator mode, and replays—but it was a development roadmap post, not a patch, so it is not counted in the six updates above.</p>

<nav aria-label="Article contents"><strong>Jump to update:</strong> <a href="#patch-2">Patch 2 (Dec 17)</a> · <a href="#patch-1">Patch 1 (Dec 10)</a> · <a href="#hotfix-1-0-6">Hotfix 1.0.6 (Dec 8)</a> · <a href="#hotfix-1-0-5">Hotfix 1.0.5 (Dec 4)</a> · <a href="#day-1-patch">Day 1 Patch (Dec 3)</a> · <a href="#hotfix-1-0-3">Hotfix 1.0.3 (Dec 1)</a></nav>

<h2 id="patch-2">1. Patch 2 Highlights (December 17–18, 2026)</h2>
<p>The second major post-launch update zeroes in on mid-to-late-game armored walkers, Ork balance, stability, and tabletop customization:</p>
<ul>
  <li><strong>Ork &amp; Walker Rebalancing:</strong> Adjusted combat pacing for <a href="/blog/dawn-of-war-4-orks-faction-guide">Ork forces</a> and heavy Walker units across factions (see updated rankings in our <a href="/blog/dawn-of-war-4-tier-list-factions-units">Patch 2 Tier List</a>).</li>
  <li><strong>Stability Fixes:</strong> Additional crash and match-stability improvements for campaign and multiplayer sessions.</li>
  <li><strong>Army Painter Expansion:</strong> Added new Space Marine Chapter decals to the in-game Army Painter.</li>
</ul>

<h2 id="patch-1">2. Patch 1 Highlights (December 10, 2026)</h2>
<p>Dawn of War IV&apos;s first major post-launch patch tackled core RTS feel and online queues:</p>
<ul>
  <li><strong>Input Responsiveness:</strong> Improved unit command responsiveness during heavy micro and large-scale army engagements.</li>
  <li><strong>Matchmaking Speeds:</strong> Faster queue matching for <a href="/blog/dawn-of-war-4-multiplayer-modes-guide">multiplayer modes</a> and Skirmish/co-op lobbies.</li>
  <li><strong>Multiplayer Balancing:</strong> First broad competitive balance pass across all four launch armies.</li>
</ul>

<h2 id="hotfix-1-0-6">3. Hotfix 1.0.6 (December 8, 2026)</h2>
<p>Announced via the official Discord (as reported by multiple patch trackers), Hotfix 1.0.6 was a stability and fair-play update with <strong>no balance changes</strong>:</p>
<ul>
  <li><strong>Necron crash fix:</strong> resolved a crash tied to Necron play.</li>
  <li><strong>Connection Error fix:</strong> addressed a Connection Error affecting specific CPUs.</li>
  <li><strong>Multiplayer exploit fix:</strong> closed a unit-spawn exploit in multiplayer.</li>
</ul>
<p>Because it changed no unit values, Hotfix 1.0.6 does not affect balance readings taken from Hotfix 1.0.5; the next balance pass was Patch 1 on December 10.</p>

<h2 id="hotfix-1-0-5">4. Hotfix 1.0.5 (December 4, 2026)</h2>
<p>Deployed 24 hours after global launch, Hotfix 1.0.5 focused on early balance outliers and UI polish:</p>
<ul>
  <li><strong>Initial Faction Balance:</strong> Early tuning adjustments for <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus</a> and <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a>.</li>
  <li><strong>Lobby &amp; Army Painter Fixes:</strong> Resolved early multiplayer lobby hiccups and Army Painter edge cases.</li>
</ul>

<h2 id="day-1-patch">5. Official Day 1 Patch (December 3, 2026)</h2>
<table class="data-table">
  <thead>
    <tr>
      <th>Area</th>
      <th>Confirmed Change in Day 1 Patch (Dec 3)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Additions &amp; QOL</strong></td>
      <td>Added Army Painter idle animation pause toggle, experimental <strong>32:9 ultrawide</strong> support, and Master Volume above 100.</td>
    </tr>
    <tr>
      <td><strong>Stability &amp; Last Stand</strong></td>
      <td>Fixed unexpected Skirmish/MP match errors, <a href="/blog/dawn-of-war-4-last-stand-mode-guide">Last Stand</a> loadout resets, and incorrect extra Space Marine deployments.</td>
    </tr>
    <tr>
      <td><strong>Units &amp; UI</strong></td>
      <td>Fixed Terminators/Meganobz briefly surviving at 0 HP, ground indicator dropouts, and offline main menu UI glitches.</td>
    </tr>
  </tbody>
</table>

<h2 id="hotfix-1-0-3">6. Hotfix 1.0.3 (December 1, 2026)</h2>
<p>Enabled <strong>Steam Cloud Saves</strong>, improved Last Stand stability, upgraded multiplayer lobby performance, and delivered general backend server stability improvements.</p>

<p>Still tuning frame rates after Patch 2? Check our <a href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix">best PC settings &amp; stutter fix guide</a> or test your rig in our <a href="/tools/pc-spec-checker">interactive PC Spec Checker</a>.</p>
`,
  },
  {
    slug: "dawn-of-war-4-build-orders-all-factions",
    title: "Dawn of War 4 Build Orders: Best Openings for All 4 Factions",
    seoTitle: "Dawn of War 4 Build Orders: Space Marines, Orks, Necrons",
    shortTitle: "Best Build Orders for All 4 Factions",
    excerpt: "Proven Dawn of War 4 opening build orders for Space Marines, Orks, Necrons, and Adeptus Mechanicus—step-by-step first 5 minutes for Skirmish and multiplayer.",
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "9 min read",
    keywords: [
      "Dawn of War 4 build order",
      "Dawn of War 4 build orders",
      "Dawn of War 4 Space Marine build order",
      "Dawn of War 4 Necron build order",
      "Dawn of War 4 Ork build order",
    ],
    officialStatus: "Live Launch Meta · Opening Build Orders (Dec 9, 2026)",
    sources: [
      { label: "Dawn of War IV Official Faction Overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Dawn of War IV Steam Community Guides", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "What is the best Space Marine build order in Dawn of War 4?", answer: "Start with a Chapel Barracks immediately, deploy Infiltrators or Intercessors to capture your first Requisition point, drop an Auspex Shrine on the node, secure an early Power node (your main bottleneck), and follow up with your Commander and Strategium." },
      { question: "What is the best Necron opening build order?", answer: "Spawn Canoptek Scarabs immediately (~0:20) to scout and harass early points, expand your Power Matrix Node to claim Dominion territory, follow with Necron Warriors to stabilize your frontline, then tech into Plasma Core / Assembly Constructor for Immortals." },
      { question: "What is the best Ork opening build order?", answer: "Queue early Gretchin workers to speed up structure spam, deploy Burna or Slugga squads to contest map nodes, sprawl Waaagh! Towers and generators to build Waaagh! momentum, and transition into Boyz Hutch and Pigdok's Lab." },
      { question: "What makes Adeptus Mechanicus build orders different?", answer: "Adeptus Mechanicus must place a Noosphere Terminal early and keep structures linked inside the Noosphere chain so Skitarii Rangers/Vanguard and Forge Shrines receive continuous cost-reduction and turret bonuses." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Launch Meta Build Orders (Updated Dec 9, 2026):</strong> Clean opening macro wins more Skirmish and multiplayer matches than late-game micro. Below are the baseline first-five-minute openings for all four launch armies. Still choosing a main army? Try our <a href="/tools/faction-finder">4-Faction Doctrine Finder Quiz →</a></div>

<nav aria-label="Article contents"><strong>Jump to faction:</strong> <a href="#space-marines-bo">Space Marines</a> · <a href="#orks-bo">Orks</a> · <a href="#necrons-bo">Necrons</a> · <a href="#admech-bo">Adeptus Mechanicus</a> · <a href="#quick-compare">Quick Reference Table</a></nav>

<h2 id="space-marines-bo">1. Space Marines Opening Build Order (Zero-Builder Curve)</h2>
<p>Space Marines start with <strong>400 Requisition and 10 Power</strong> and operate without traditional builder squads, making early Power control your primary bottleneck. Focus on preserving expensive elite units from minute one.</p>
<table class="data-table">
  <thead>
    <tr><th>Step</th><th>Action / Queue</th><th>Goal</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>01</strong></td><td>Place <strong>Chapel Barracks</strong> immediately</td><td>Start Tier 1 squad production without delay.</td></tr>
    <tr><td><strong>02</strong></td><td>Deploy <strong>Infiltrators / Intercessors</strong></td><td>Contest early Requisition points (Double Infiltrator for fast map control or Intercessor pressure).</td></tr>
    <tr><td><strong>03</strong></td><td>Build <strong>Auspex Shrine</strong> on first captured point</td><td>Lock down passive Requisition income and early detection.</td></tr>
    <tr><td><strong>04</strong></td><td>Secure an early <strong>Power Node</strong></td><td>Prevents mid-game tech stall on upgrades and vehicles.</td></tr>
    <tr><td><strong>05</strong></td><td>Deploy <strong>Commander + Strategium</strong></td><td>Unlock Vanguard/Armor attachments and transition cleanly into mid-game.</td></tr>
  </tbody>
</table>
<p>Dive deeper into unit roles and Chapter relics in our <a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines Faction Guide</a>.</p>

<h2 id="orks-bo">2. Orks Opening Build Order (Waaagh! Swarm Pressure)</h2>
<p>Orks win by accelerating map sprawl and stacking Waaagh! energy faster than elite factions can reinforce.</p>
<table class="data-table">
  <thead>
    <tr><th>Step</th><th>Action / Queue</th><th>Goal</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>01</strong></td><td>Train early <strong>Gretchin</strong> workers</td><td>Accelerate structure construction and rapid node capture.</td></tr>
    <tr><td><strong>02</strong></td><td>Pump <strong>Slugga / Burna Squads</strong></td><td>Pressure enemy capture points early and punish isolated ranged squads.</td></tr>
    <tr><td><strong>03</strong></td><td>Sprawl <strong>Waaagh! Towers &amp; Generators</strong></td><td>Expand armed territory and climb Waaagh! thresholds.</td></tr>
    <tr><td><strong>04</strong></td><td>Tech into <strong>Boyz Hutch / Pigdok&apos;s Lab</strong></td><td>Scale mid-game vehicle and elite pressure while keeping reinforcement waves rolling.</td></tr>
  </tbody>
</table>
<p>See full unit roles and Gorgutz strategy in our <a href="/blog/dawn-of-war-4-orks-faction-guide">Dawn of War 4 Orks Guide</a>.</p>

<h2 id="necrons-bo">3. Necrons Opening Build Order (Power Matrix &amp; Dominion)</h2>
<p>Necrons rely on expanding their <strong>Power Matrix</strong> and <strong>Dominion</strong> network while using early Scarabs to buy time for resilient infantry and late-game war engines.</p>
<table class="data-table">
  <thead>
    <tr><th>Step</th><th>Action / Queue</th><th>Goal</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>01</strong></td><td>Spawn <strong>Canoptek Scarabs (~0:20)</strong></td><td>Scout map lanes immediately and harass enemy capping squads.</td></tr>
    <tr><td><strong>02</strong></td><td>Expand <strong>Power Matrix Node</strong></td><td>Extend Dominion territory to fuel production and defensive reach.</td></tr>
    <tr><td><strong>03</strong></td><td>Deploy <strong>Necron Warriors</strong></td><td>Stabilize frontline holding with durable, reanimating infantry.</td></tr>
    <tr><td><strong>04</strong></td><td>Build <strong>Plasma Core / Assembly Constructor</strong></td><td>Transition into Immortals and heavy anti-armor platforms once economy stabilizes.</td></tr>
  </tbody>
</table>
<p>Read the full Power Matrix &amp; Resurrection Gallery breakdown in our <a href="/blog/dawn-of-war-4-necrons-faction-guide">Dawn of War 4 Necrons Guide</a>.</p>

<h2 id="admech-bo">4. Adeptus Mechanicus Opening Build Order (Noosphere Chain)</h2>
<p>AdMech is an intermediate-to-advanced opener: never break your <strong>Noosphere Network</strong> chain, or you lose the unit cost discounts and turret bonuses that define the army.</p>
<table class="data-table">
  <thead>
    <tr><th>Step</th><th>Action / Queue</th><th>Goal</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>01</strong></td><td>Deploy <strong>Cybernetica Datasmith / Tech-Priest</strong></td><td>Establish initial field presence and construction anchor.</td></tr>
    <tr><td><strong>02</strong></td><td>Build <strong>Noosphere Terminal</strong> early</td><td>Initialize the linked grid before placing production structures.</td></tr>
    <tr><td><strong>03</strong></td><td>Train <strong>Skitarii Rangers / Vanguard</strong></td><td>Lock down sightlines (equip Transuranic Arquebus upgrades against armored targets).</td></tr>
    <tr><td><strong>04</strong></td><td>Chain <strong>Logi / Forge Shrine</strong> outward</td><td>Unlock heavy mechanical units while keeping every structure connected to the Noosphere.</td></tr>
  </tbody>
</table>
<p>See our visual Noosphere schematic and unit breakdown in the <a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus Guide</a>.</p>

<h2 id="quick-compare">5. Quick Opening Bottleneck Cheat Sheet</h2>
<div class="recommendation-box">
  <h3>#1 Mistake to Avoid for Each Army</h3>
  <ul>
    <li><strong>Space Marines:</strong> Floating Requisition while starved for Power—capture a Power Node before your Strategium.</li>
    <li><strong>Orks:</strong> Playing passively—if you let Necrons or AdMech tech freely for 6 minutes, you give up your strongest window.</li>
    <li><strong>Necrons:</strong> Skipping early Scarab scouting—letting enemies freely cap every node chokes your Dominion expansion.</li>
    <li><strong>Adeptus Mechanicus:</strong> Placing production structures outside Noosphere range and losing the cost-reduction chain.</li>
  </ul>
</div>
`,
  },
  {
    slug: "dawn-of-war-4-tier-list-factions-units",
    title: "Dawn of War 4 Tier List: Best Factions & Units (Patch 2)",
    seoTitle: "Dawn of War 4 Tier List: Best Factions & Units (Patch 2)",
    shortTitle: "Patch 2 Faction & Unit Tier List",
    excerpt: "Updated Dawn of War 4 Patch 2 tier list (Dec 2026): Space Marines, Orks, Adeptus Mechanicus, and Necrons rankings after Patch 1 & Patch 2 Ork/Walker rebalancing.",
    datePublished: "2026-12-09",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Faction Mechanics",
    readTime: "8 min read",
    keywords: [
      "Dawn of War 4 tier list",
      "Dawn of War 4 Patch 2 tier list",
      "Dawn of War 4 best faction",
      "Dawn of War 4 strongest faction",
      "Dawn of War 4 best units",
    ],
    officialStatus: "Updated for Patch 2 (Dec 17, 2026) · Competitive Meta Snapshot",
    sources: [
      { label: "Dawn of War IV Official Faction Overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Dawn of War IV Steam Community & Patch Hub", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "What is the strongest faction in Dawn of War 4 Patch 1.0?", answer: "Space Marines sit at the top (S-Tier) in early 1v1 Patch 1.0 skirmish and multiplayer meta thanks to fast Infiltrator map control, Armour of Contempt durability, and dominant late-game units like Terminator Squads and the Repulsor Executioner." },
      { question: "Are Necrons weak in Dawn of War 4?", answer: "Necrons place B-Tier in fast 1v1 openings due to slower early mobility, but they scale into one of the most oppressive late-game armies in 2v2–4v4 matches once Power Matrix grids, Canoptek Doomstalkers, and Monoliths come online." },
      { question: "What are the strongest late-game units in Dawn of War 4?", answer: "Standout Patch 1.0 powerhouses include the Space Marine Terminator Squad and Repulsor Executioner, Ork Gorkanaut, Adeptus Mechanicus Onager Dunecrawler, and Necron Canoptek Doomstalker and Monolith." },
      { question: "Will this tier list change after balance patches?", answer: "Yes. These rankings are a Patch 2 (December 17, 2026) synthesis and will be revisited as KING Art Games releases further balance patches; a ranking without a patch version should be treated as stale." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Updated Dec 20, 2026 (Patch 2 Meta):</strong> Rankings below incorporate Hotfix 1.0.5 (Space Marine &amp; AdMech tuning), Patch 1 (multiplayer balance &amp; input responsiveness), and <strong>Patch 2 (Dec 17 Ork &amp; Walker rebalancing)</strong>. See full changelog details in our <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">Patch 2 Notes Tracker</a> or search counters in our <a href="/tools/unit-database">interactive Unit &amp; Counter Database →</a></div>

<nav aria-label="Article contents"><strong>In this tier list:</strong> <a href="#faction-tiers">Patch 1.0 Faction Tier List</a> · <a href="#best-units">Strongest Units by Faction</a> · <a href="#team-vs-1v1">1v1 vs. 2v2–4v4 Meta</a></nav>

<h2 id="faction-tiers">1. Dawn of War 4 Faction Tier List (Patch 1.0 · 1v1)</h2>
<table class="data-table">
  <thead>
    <tr><th>Tier</th><th>Faction</th><th>Why They Rank Here in Patch 1.0</th><th>Playbook</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>S-Tier</strong></td>
      <td><strong>Space Marines</strong></td>
      <td>Fast Double Infiltrator map control, versatile Intercessors, Armour of Contempt sustain, and unmatched late-game Terminator + Repulsor Executioner scaling.</td>
      <td><a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines Guide →</a></td>
    </tr>
    <tr>
      <td><strong>A-Tier</strong></td>
      <td><strong>Orks</strong></td>
      <td>Relentless early Gretchin + Slugga/Burna aggression, fast veterancy, Waaagh! tempo spikes, and the super-heavy Gorkanaut late-game anchor.</td>
      <td><a href="/blog/dawn-of-war-4-orks-faction-guide">Orks Guide →</a></td>
    </tr>
    <tr>
      <td><strong>A-Tier</strong></td>
      <td><strong>Adeptus Mechanicus</strong></td>
      <td>Noosphere Network provides ranged-damage buffs and unit production discounts inside the connected network (exact percentages unpublished by KING Art); devastating ranged lines anchored by Onager Dunecrawlers.</td>
      <td><a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">AdMech Guide →</a></td>
    </tr>
    <tr>
      <td><strong>B-Tier</strong></td>
      <td><strong>Necrons</strong></td>
      <td>Slower early node contest in fast 1v1 matches, but scales into top-tier attrition with Resurrection Galleries, Canoptek Doomstalkers, and Monoliths.</td>
      <td><a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons Guide →</a></td>
    </tr>
  </tbody>
</table>

<h2 id="best-units">2. Strongest Units in Dawn of War 4 (Per Faction)</h2>
<table class="data-table">
  <thead>
    <tr><th>Faction</th><th>Standout Infantry / Heavy</th><th>Standout Vehicle / Walker</th><th>Key Power Note</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Space Marines</strong></td>
      <td>Terminator Squad</td>
      <td>Repulsor Executioner</td>
      <td>Primarch <strong>Lion El&apos;Jonson</strong> also headlines the Supreme Commanders.</td>
    </tr>
    <tr>
      <td><strong>Orks</strong></td>
      <td>Meganobz / Burna Boyz</td>
      <td>Gorkanaut</td>
      <td>Gorkanaut absorbs massive punishment while breaking fortified lines.</td>
    </tr>
    <tr>
      <td><strong>Adeptus Mechanicus</strong></td>
      <td>Skitarii Rangers (Arquebus)</td>
      <td>Onager Dunecrawler</td>
      <td>Keep Noosphere relays intact to maintain the network damage buff and cost discounts.</td>
    </tr>
    <tr>
      <td><strong>Necrons</strong></td>
      <td>Necron Immortals / Monolith</td>
      <td>Canoptek Doomstalker</td>
      <td>Doomstalker excels at long-range anti-armor tracking against enemy tanks.</td>
    </tr>
  </tbody>
</table>

<h2 id="team-vs-1v1">3. Important Note: 1v1 vs. Team Games (2v2–4v4)</h2>
<div class="recommendation-box">
  <h3>How Team Size Shifts the Meta</h3>
  <ul>
    <li><strong>In 1v1 Ranked / Skirmish:</strong> Early map control and fast opening build orders dominate—favoring <strong>Space Marines</strong> and <strong>Orks</strong>. Check our <a href="/blog/dawn-of-war-4-build-orders-all-factions">4-Faction Build Orders Guide</a>.</li>
    <li><strong>In 2v2, 3v3 &amp; 4v4 Team Matches:</strong> Teammates cover early flanks, letting <strong>Necrons</strong> and <strong>Adeptus Mechanicus</strong> reach full Power Matrix / Noosphere late-game power—moving both cleanly into A+/S-Tier territory.</li>
  </ul>
</div>

<h2 id="how-to-use">4. How to Use This List — and What Would Change It</h2>
<p>This page is a <strong>synthesis, not a measurement</strong>: the author has not played Dawn of War IV, and these rankings combine official faction descriptions, the published patch sequence (Hotfix 1.0.5, Patch 1, and Patch 2's Ork and Walker rebalancing), and reported launch-period impressions. Read a tier as "which army's confirmed toolkit looks most forgiving in this format right now," not as a win-rate claim.</p>
<ul>
  <li><strong>Pick by format first:</strong> the 1v1 ordering above rewards early map control; in 2v2–4v4 the slower-scaling armies close most of the gap, as the team-size note explains.</li>
  <li><strong>Pick by learning curve second:</strong> a lower-tier army you understand will usually serve a new player better than a top-tier army whose economy they mismanage—see the <a href="/blog/dawn-of-war-4-factions-compared">faction comparison</a> for playstyle fit.</li>
  <li><strong>Check the version before quoting a ranking:</strong> anything written before Patch 2 (December 17, 2026) predates the Ork and Walker changes.</li>
</ul>
<p><strong>What would change these rankings:</strong> a further balance patch touching the units named above; official or widely reported competitive results with a stated sample (mode, map pool, and patch version); or documented changes to economy or Commander rules. A single tournament result, an unversioned forum list, or campaign performance—campaign balance is tuned separately from multiplayer—would not. When any of those triggers occur, this synthesis will be revised and re-dated rather than quietly edited.</p>
`,
  },
  {
    slug: "dawn-of-war-4-campaign-order-missions-guide",
    title: "Dawn of War 4 Campaign Order: Best Faction Order & 76 Missions",
    seoTitle: "Dawn of War 4 Campaign Order: Best Order & 76 Missions",
    shortTitle: "Best Campaign Play Order & 76 Missions",
    excerpt: "Best spoiler-free chronological order to play all 76 Dawn of War 4 campaign missions: Prologue (2), Orks (21), AdMech (23), Necrons (16), and Space Marines (14).",
    datePublished: "2026-12-09",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "Campaign & Co-op",
    readTime: "7 min read",
    keywords: [
      "Dawn of War 4 campaign order",
      "which campaign to play first Dawn of War 4",
      "Dawn of War 4 mission count",
      "Dawn of War 4 campaign walkthrough",
    ],
    officialStatus: "Live Campaign Guide · Spoiler-Free Play Order (Dec 9)",
    sources: [
      { label: "Dawn of War IV Official Campaign Overview", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
      { label: "Dawn of War IV Steam Store Page", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
    ],
    faqs: [
      { question: "What is the best order to play the Dawn of War 4 campaigns?", answer: "To experience the story chronologically without spoilers, play: 1. Prologue (The Shield of Humanity, 2 missions) → 2. Orks (Da Biggest Boss, 21 missions) → 3. Adeptus Mechanicus (Cursed Knowledge, 23 missions) → 4. Necrons (Annihilation Awakens, 16 missions) → 5. Space Marines (The Passing of Ravens, 14 missions)." },
      { question: "How many missions are in Dawn of War 4?", answer: "Across the Prologue and all four faction campaigns, Dawn of War IV features 76 missions in total, including branching strategic paths where certain missions are mutually exclusive." },
      { question: "When do campaign branches split?", answer: "Both the Ork and Adeptus Mechanicus campaigns split into distinct commander routes after Mission 3, and several strategic map nodes offer binary choices that lock out the alternative mission. Create a manual save before major map branches." },
      { question: "What is Space Marines' Armour of Contempt in the campaign?", answer: "Armour of Contempt builds up as Space Marine squads kill enemies, take casualties, or gain veterancy, granting an extra damage-absorption buffer before squad health drops." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Spoiler-Free Quick Answer:</strong> Even though you can pick any faction campaign after the Prologue, playing <strong>Orks → Adeptus Mechanicus → Necrons → Space Marines</strong> follows the cleanest chronological narrative and avoids spoiling the AdMech/Necron tomb twists.</div>

<nav aria-label="Article contents"><strong>In this guide:</strong> <a href="#play-order">Recommended Play Order (76 Missions)</a> · <a href="#branching-saves">Mission 3 Branching Warning</a> · <a href="#faction-secrets">Secret Campaign Mechanics</a></nav>

<h2 id="play-order">1. Recommended Chronological Campaign Order (All 76 Missions)</h2>
<p><em>Warhammer 40,000: Dawn of War IV</em> weaves four faction arcs into one overarching war on Kronus. Follow this order for the smoothest difficulty curve and zero story spoilers. The mission counts below sum to the advertised total: 2 (Prologue) + 21 (Orks) + 23 (Adeptus Mechanicus) + 16 (Necrons) + 14 (Space Marines) = <strong>76 missions</strong>.</p>

<table class="data-table">
  <thead>
    <tr><th>Order</th><th>Campaign Title</th><th>Faction / Leads</th><th>Missions</th><th>Why Play Here</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>01</strong></td>
      <td><em>The Shield of Humanity</em> (Prologue)</td>
      <td>Astra Militarum &amp; Blood Ravens (Dansk &amp; Cyrus)</td>
      <td>2 Missions</td>
      <td>Sets up the Kronus crisis and teaches core RTS controls.</td>
    </tr>
    <tr>
      <td><strong>02</strong></td>
      <td><em>Da Biggest Boss</em></td>
      <td><a href="/blog/dawn-of-war-4-orks-faction-guide">Orks</a> (Guzcutta / Gorgutz)</td>
      <td>21 Missions</td>
      <td>Kicks off the wider planetary conflict with early commander branching.</td>
    </tr>
    <tr>
      <td><strong>03</strong></td>
      <td><em>Cursed Knowledge</em></td>
      <td><a href="/blog/dawn-of-war-4-adeptus-mechanicus-faction-guide">Adeptus Mechanicus</a></td>
      <td>23 Missions</td>
      <td>Uncovers the buried Necron complex beneath Kronus before the Necron arc.</td>
    </tr>
    <tr>
      <td><strong>04</strong></td>
      <td><em>Annihilation Awakens</em></td>
      <td><a href="/blog/dawn-of-war-4-necrons-faction-guide">Necrons</a> (Thothmek &amp; Skorpekh Lord)</td>
      <td>16 Missions</td>
      <td>Continues directly out of the AdMech tomb discoveries.</td>
    </tr>
    <tr>
      <td><strong>05</strong></td>
      <td><em>The Passing of Ravens</em></td>
      <td><a href="/blog/dawn-of-war-4-space-marines-faction-guide">Space Marines</a> (Blood Ravens &amp; Dark Angels)</td>
      <td>14 Missions</td>
      <td>Delivers the climactic finale closing out the Kronus storyline.</td>
    </tr>
  </tbody>
</table>

<h2 id="order-decisions">Choosing an Order: Three Honest Options</h2>
<p>The chronological order above is a recommendation, not a requirement—the game lets you pick any faction campaign after the Prologue. Which option fits depends on what you value, and this archive's guidance is synthesis from the campaign structure, not firsthand play (the author has not played the game):</p>
<ul>
  <li><strong>Story-first:</strong> follow Orks → Adeptus Mechanicus → Necrons → Space Marines so each arc's revelations land in sequence, especially the AdMech tomb discoveries feeding into the Necron campaign.</li>
  <li><strong>Learning-curve-first:</strong> start with the faction whose economy you find clearest (Space Marines are the most straightforward per official descriptions), accepting that playing the finale arc early may spoil late-story beats.</li>
  <li><strong>Shortest-first:</strong> the Space Marines (14) and Necrons (16) campaigns are the shortest commitments; the Adeptus Mechanicus arc (23) is the longest single investment, so schedule it when you have the most uninterrupted time.</li>
</ul>
<p>Whichever order you choose, the branching warning below applies equally: mutually exclusive missions mean a single playthrough cannot see all 76 missions, so "76 missions" describes the full package across branches, not one linear run.</p>

<h2 id="branching-saves">2. Branching Paths &amp; Mission 3 Save Warning</h2>
<p>Both the <strong>Ork</strong> and <strong>Adeptus Mechanicus</strong> campaigns split into distinct commander paths after <strong>Mission 3</strong>, and multiple world-map nodes present binary mission choices where completing one permanently locks out the other for that playthrough. Drop a manual save right before Mission 3 and before major strategic map forks so you can replay alternate missions without restarting the entire campaign.</p>

<h2 id="faction-secrets">3. Four Campaign-Winning Faction Mechanics</h2>
<ul>
  <li><strong>Space Marines — Armour of Contempt:</strong> Builds as squads score kills, lose models, or level veterancy, acting as an extra shield layer before HP drops. Pair this with mid-battle wargear swaps when enemy armor appears.</li>
  <li><strong>Orks — Waaagh! Free Unit Drops:</strong> Orks gain veterancy faster than other armies, and maxing the Waaagh! meter unleashes massive free unit reinforcements (such as 24 Boyz) to break stubborn boss waves.</li>
  <li><strong>Adeptus Mechanicus — Data-Spires &amp; Noosphere:</strong> Prioritize securing Data-Spires to expand your Noosphere footprint for repair, buff, and turret overcharge coverage.</li>
  <li><strong>Necrons — Power Matrix Teleportation:</strong> Protect your monolith/matrix nodes and use grid teleportation to redeploy slow heavy squads instantly across defensive choke points.</li>
</ul>

<div class="recommendation-box">
  <h3>Stuck on a Hard Campaign Boss or Gauntlet?</h3>
  <ul>
    <li>All 76 missions support <strong>2-player online co-op</strong>—bring a friend via our <a href="/blog/dawn-of-war-4-co-op-campaign-guide">2-Player Co-op Campaign Guide</a>.</li>
    <li>You can step down to <em>Story</em> or <em>Easy</em> difficulty anytime to scale down incoming damage and speed up resource income on punishing defense gauntlets.</li>
  </ul>
</div>
`,
  },
  {
    slug: "dawn-of-war-4-download-file-size-storage",
    title: "Dawn of War 4 Download Size & File Size: 125 GB Storage Explained",
    seoTitle: "Dawn of War 4 File Size & Download Size (125 GB)",
    shortTitle: "Dawn of War 4 Download & File Size (125 GB)",
    excerpt: "How big is Dawn of War 4 on PC? Official Steam storage requirement is 125 GB—see base install size, cutscene/patch headroom, SSD vs HDD impact, and free-space tips.",
    datePublished: "2026-12-27",
    dateModified: "2027-01-01",
    author: "Jerry Thomas",
    category: "System Specs",
    readTime: "5 min read",
    keywords: [
      "Dawn of War 4 file size",
      "Dawn of War 4 download size",
      "how big is Dawn of War 4",
      "Dawn of War 4 size",
      "Dawn of War 4 125 GB",
    ],
    officialStatus: "Verified Steam Storage Requirement · 125 GB (Patch 2)",
    sources: [
      { label: "Dawn of War IV Steam Store Page (Official Requirements)", publisher: "Steam", href: "https://store.steampowered.com/app/2272360/Warhammer_40000_Dawn_of_War_IV/" },
      { label: "Dawn of War IV Official Support", publisher: "Deep Silver", href: "https://www.deepsilver.com/games/dawn-of-war-iv" },
    ],
    faqs: [
      { question: "How big is Dawn of War 4 on PC?", answer: "Steam officially requires 125 GB of available storage space for Warhammer 40,000: Dawn of War IV. The base installation uses roughly 100 GB, with ~25 GB allocated for high-resolution campaign cinematics and patches (including Patch 1 and Patch 2)." },
      { question: "How much free SSD space should I leave for downloading and patches?", answer: "Plan for 135–150 GB of free space on your SSD so Steam has enough temporary room to unpack compressed download chunks and apply major updates cleanly." },
      { question: "Do I need an SSD for Dawn of War 4, or will an HDD work?", answer: "An NVMe or SATA SSD is strongly recommended. Because the 125 GB install streams high-detail unit models, Sync Kill animations, and large maps dynamically, mechanical HDDs cause slow map loads and camera panning micro-stutters." },
      { question: "Does Dawn of War 4 have Steam Cloud Saves?", answer: "Yes. Steam Cloud Saves were enabled in Hotfix 1.0.3 (Dec 1, 2026), so you can uninstall or move the 125 GB install to a faster SSD without losing campaign progress." },
    ],
    contentHtml: `
<div class="official-notice-box"><strong>Quick Answer (Checked Dec 27, 2026):</strong> <em>Warhammer 40,000: Dawn of War IV</em> requires <strong>125 GB of available storage</strong> on Steam (~100 GB base install + ~25 GB allocated for four-faction campaign cinematics and updates through Patch 2). Leave <strong>135–150 GB free on an SSD</strong> for smooth Steam unpacking. Check your full rig with our <a href="/tools/pc-spec-checker">interactive PC Spec Checker →</a></div>

<h2 id="size-breakdown">1. Dawn of War 4 File Size &amp; Storage Breakdown</h2>
<table class="data-table">
  <thead>
    <tr><th>Storage Metric</th><th>Size / Target</th><th>Notes</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Official Steam Requirement</strong></td><td><strong>125 GB available space</strong></td><td>Listed for both Minimum and Recommended PC tiers.</td></tr>
    <tr><td><strong>Base Game Footprint</strong></td><td>~100 GB</td><td>Covers all 4 launch factions, 76 campaign missions, Skirmish, MP, Last Stand &amp; Army Painter assets.</td></tr>
    <tr><td><strong>Cinematics &amp; Patch Headroom</strong></td><td>~25 GB</td><td>Accounts for high-res cutscenes, Hotfix 1.0.3/1.0.5/1.0.6, Day 1 Patch, Patch 1, and Patch 2.</td></tr>
    <tr><td><strong>Recommended Free Space</strong></td><td><strong>135–150 GB on SSD</strong></td><td>Prevents Steam disk-write stalls during compressed chunk unpacking and future 2027 updates.</td></tr>
  </tbody>
</table>

<h2 id="ssd-vs-hdd">2. Why an SSD Matters for a 125 GB RTS</h2>
<p>Unlike smaller older RTS titles, Dawn of War IV streams detailed squad models, destructible terrain assets, and cinematic Sync Kill animations during active battles. Installing on a mechanical HDD leads to long mission load screens and noticeable micro-stutters when panning across crowded 3v3 or 4v4 battlefields. Moving the install folder to an NVMe or SATA SSD via Steam (<em>Properties → Installed Files → Move install folder</em>) is safe because <a href="/blog/dawn-of-war-4-patch-notes-hotfix-1-0-3">Steam Cloud Saves</a> protect your campaign progress.</p>

<h2 id="storage-decision">3. Storage Decision Table: How Much Headroom Do You Need?</h2>
<p>The table below is <strong>archive guidance, not an official specification</strong>. Only the 125 GB requirement is publisher-stated; the scenarios simply do the arithmetic for common drive sizes so you can decide whether to install now, free space first, or move the game to another drive.</p>
<table class="data-table">
  <thead>
    <tr><th>Free space on your SSD</th><th>What it means (guidance)</th><th>Suggested action</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Under 125 GB</strong></td><td>Below the official requirement; Steam cannot complete the install.</td><td>Free space or choose another drive before downloading.</td></tr>
    <tr><td><strong>125–134 GB</strong></td><td>Meets the requirement on paper, with almost no unpacking or patch headroom.</td><td>Installable, but expect to free more space before large updates.</td></tr>
    <tr><td><strong>135–150 GB</strong></td><td>Comfortable headroom for unpacking and the patch cadence seen in December 2026.</td><td>The practical target this archive recommends.</td></tr>
    <tr><td><strong>150 GB+</strong></td><td>Room for the game plus future 2027 content such as the announced <em>Aftermath</em> expansion, whose size is not yet published.</td><td>No storage action needed; revisit when DLC sizes are announced.</td></tr>
    <tr><td><strong>Only HDD space available</strong></td><td>The install fits, but load times and streaming stutter are the trade-off described above.</td><td>Prefer moving a less demanding game to the HDD and keeping Dawn of War IV on SSD.</td></tr>
  </tbody>
</table>
<p>Two cautions keep this honest: drive sizes are marketed in decimal gigabytes while operating systems report binary units, so a nominally large drive shows less usable space than its box suggests; and future patch or DLC sizes are unknown, so any headroom figure beyond the official 125 GB is planning margin, not a promise.</p>

<h2 id="next-steps">4. Hardware &amp; Optimization Next Steps</h2>
<ul>
  <li>Check your CPU, GPU, and 16 GB vs. 32 GB RAM readiness in our <a href="/tools/pc-spec-checker">Dawn of War 4 PC Spec Checker</a>.</li>
  <li>Fix camera stutters and screen tearing with our <a href="/blog/dawn-of-war-4-best-pc-settings-fps-stutter-fix">Best PC Settings, Stutter &amp; Screen Tearing Guide</a>.</li>
  <li>Review the full hardware table in our <a href="/blog/dawn-of-war-4-system-requirements-speculations">Official PC System Requirements Guide</a>.</li>
</ul>
`,
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
