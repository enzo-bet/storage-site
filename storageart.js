/* World Storage Atlas: illustrations drawn in code for entries with no free photo.
   The drawing is picked from what the entry is (its kind and words in its name and type), so a floppy disk looks like a floppy disk. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const svg = (inner, label) => `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><ellipse cx="110" cy="146" rx="70" ry="6" fill="#000" opacity=".3"/>${inner}${label ? `<text x="110" y="156" text-anchor="middle" font-size="9" fill="#d7e6f5" font-family="Inter, sans-serif">${esc(label.length > 34 ? label.slice(0, 33) + "…" : label)}</text>` : ""}</svg>`;
  const D = {
    hdd: h => `<rect x="55" y="22" width="110" height="120" rx="8" fill="#9aa4b2" stroke="#5b6573" stroke-width="2"/><circle cx="105" cy="74" r="40" fill="#d9dee6" stroke="#7d8794" stroke-width="2"/><circle cx="105" cy="74" r="28" fill="none" stroke="#b8c0cb"/><circle cx="105" cy="74" r="7" fill="#6b7480"/><path d="M150 125L118 82" stroke="#3d4550" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="125" r="7" fill="#3d4550"/>${[30, 132].map(y => [62, 158].map(x => `<circle cx="${x}" cy="${y}" r="3" fill="#5b6573"/>`).join("")).join("")}`,
    ssd: h => `<rect x="40" y="40" width="140" height="84" rx="6" fill="hsl(${h} 30% 22%)" stroke="hsl(${h} 30% 45%)" stroke-width="2"/><rect x="52" y="54" width="44" height="30" rx="2" fill="#20242c"/><rect x="104" y="54" width="44" height="30" rx="2" fill="#20242c"/><rect x="52" y="92" width="96" height="20" rx="2" fill="#e8edf3"/><text x="100" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#20242c" font-family="Inter, sans-serif">SSD</text><path d="M180 56h8v52h-8" fill="#c9a24a"/>`,
    m2: h => `<rect x="20" y="62" width="180" height="40" rx="4" fill="#1f6b3a" stroke="#134626" stroke-width="2"/>${[34, 84, 134].map(x => `<rect x="${x}" y="68" width="40" height="28" rx="2" fill="#1d2027"/>`).join("")}<path d="M186 66h10v32h-10z" fill="#c9a24a"/><circle cx="26" cy="82" r="5" fill="#0e3a1f"/>`,
    usb: h => `<rect x="40" y="58" width="110" height="48" rx="10" fill="hsl(${h} 60% 50%)"/><rect x="150" y="66" width="40" height="32" rx="2" fill="#c9ced6" stroke="#8a919c"/><rect x="160" y="74" width="8" height="6" fill="#5b6370"/><rect x="174" y="74" width="8" height="6" fill="#5b6370"/><circle cx="58" cy="82" r="6" fill="#fff" opacity=".35"/>`,
    card: h => `<path d="M70 22h62l18 18v100H70z" fill="hsl(${h} 55% 45%)" stroke="hsl(${h} 55% 25%)" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${78 + i * 9}" y="28" width="5" height="16" fill="#d8b04c"/>`).join("")}<rect x="78" y="70" width="64" height="40" rx="3" fill="#f2f4f7"/><text x="110" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="#1d2027" font-family="Inter, sans-serif">SD</text>`,
    floppy: h => `<rect x="55" y="22" width="110" height="116" rx="4" fill="hsl(${h} 35% 30%)"/><rect x="80" y="22" width="60" height="38" fill="#c3c9d2"/><rect x="118" y="28" width="12" height="26" fill="hsl(${h} 35% 30%)"/><rect x="70" y="76" width="80" height="56" rx="2" fill="#f1f1ea"/><path d="M78 90h64M78 102h64M78 114h44" stroke="#9aa" stroke-width="2"/>`,
    tape: h => `<rect x="40" y="38" width="140" height="92" rx="8" fill="hsl(${h} 25% 25%)" stroke="hsl(${h} 25% 50%)" stroke-width="2"/><rect x="58" y="52" width="104" height="44" rx="6" fill="#e9e4d6"/><circle cx="84" cy="74" r="14" fill="#3a2f25"/><circle cx="136" cy="74" r="14" fill="#3a2f25"/><circle cx="84" cy="74" r="5" fill="#e9e4d6"/><circle cx="136" cy="74" r="5" fill="#e9e4d6"/><rect x="70" y="106" width="80" height="16" rx="2" fill="#1e1e1e"/>`,
    disc: h => `<defs><radialGradient id="dg${h}" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="hsl(${h} 80% 75%)"/><stop offset=".7" stop-color="hsl(${(h + 120) % 360} 70% 70%)"/><stop offset="1" stop-color="#c8d0dc"/></radialGradient></defs><circle cx="110" cy="76" r="62" fill="url(#dg${h})" stroke="#9aa3b0"/><circle cx="110" cy="76" r="18" fill="#e6eaf0" stroke="#9aa3b0"/><circle cx="110" cy="76" r="7" fill="#0b1220"/>`,
    chip: h => `<rect x="62" y="34" width="96" height="84" rx="6" fill="#1d2027" stroke="#3a3f4a" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${68 + i * 15}" y="24" width="6" height="12" fill="#c9ced6"/><rect x="${68 + i * 15}" y="116" width="6" height="12" fill="#c9ced6"/>`).join("")}<circle cx="74" cy="46" r="4" fill="#3a3f4a"/><text x="110" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="hsl(${h} 70% 70%)" font-family="Inter, sans-serif">MEMORY</text>`,
    ram: h => `<rect x="18" y="58" width="184" height="44" rx="3" fill="#1f6b3a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${26 + i * 22}" y="64" width="16" height="22" rx="1" fill="#1d2027"/>`).join("")}${Array.from({ length: 30 }, (_, i) => `<rect x="${24 + i * 6}" y="94" width="3" height="8" fill="#d8b04c"/>`).join("")}<rect x="104" y="94" width="8" height="8" fill="#08100d"/>`,
    punch: h => `<path d="M40 40h130l10 10v74H40z" fill="#efe2b8" stroke="#b7a676"/>${Array.from({ length: 36 }, (_, i) => `<rect x="${48 + (i % 12) * 10}" y="${54 + Math.floor(i / 12) * 22 + ((i * 7) % 3) * 4}" width="4" height="8" fill="#5c4a22"/>`).join("")}`,
    db: h => `<g fill="hsl(${h} 55% 50%)" stroke="hsl(${h} 55% 28%)" stroke-width="2"><path d="M60 40v76c0 10 22 18 50 18s50-8 50-18V40"/><ellipse cx="110" cy="40" rx="50" ry="16" fill="hsl(${h} 55% 62%)"/></g><path d="M60 66c0 10 22 18 50 18s50-8 50-18M60 92c0 10 22 18 50 18s50-8 50-18" fill="none" stroke="hsl(${h} 55% 28%)" stroke-width="2"/>`,
    fs: h => `<path d="M46 40h44l10 10h74v84H46z" fill="hsl(${h} 70% 55%)"/><path d="M46 60h128v74H46z" fill="hsl(${h} 70% 63%)"/><path d="M70 78h20M70 94h20M70 110h20M100 78v32M100 86h30M100 102h30" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`,
    cloud: h => `<path d="M62 116a26 26 0 0 1 4-52a34 34 0 0 1 64-10a26 26 0 0 1 30 62z" fill="#eaf4ff" stroke="hsl(${h} 50% 60%)" stroke-width="3"/><path d="M110 108V76m-12 12l12-12l12 12" fill="none" stroke="hsl(${h} 60% 45%)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    rack: h => [56, 120].map(x => `<rect x="${x}" y="20" width="56" height="122" rx="4" fill="#20252e" stroke="#3b4350" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${x + 6}" y="${28 + i * 16}" width="44" height="11" rx="1.5" fill="#2e3542"/><circle cx="${x + 12}" cy="${33.5 + i * 16}" r="2" fill="${(i + x) % 3 ? "#46e08a" : "#5ab4ff"}"/>`).join("")}`).join(""),
    library: h => `<path d="M40 56L110 22l70 34z" fill="hsl(${h} 25% 70%)"/><rect x="44" y="56" width="132" height="8" fill="hsl(${h} 25% 62%)"/>${[54, 80, 106, 132, 158].map(x => `<rect x="${x}" y="66" width="10" height="58" fill="#e8e2d2"/>`).join("")}<rect x="40" y="124" width="140" height="12" fill="hsl(${h} 25% 62%)"/>`,
    factory: h => `<path d="M30 138V78l36 20V78l36 20V78l36 20V48h22v90z" fill="hsl(${h} 20% 50%)"/>${[44, 80, 116].map(x => `<rect x="${x}" y="110" width="16" height="14" fill="#ffd166" opacity=".85"/>`).join("")}<rect x="160" y="36" width="10" height="20" fill="hsl(${h} 20% 40%)"/>`
  };
  function shape(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "disc" || /\b(cd|dvd|blu-ray|laserdisc|optical|disc)\b/.test(t)) return "disc";
    if (k === "db") return "db"; if (k === "fs") return "fs"; if (k === "cloud") return "cloud";
    if (k === "datacenter") return "rack"; if (k === "archive") return "library"; if (k === "company") return "factory";
    if (/floppy|diskette/.test(t)) return "floppy";
    if (/tape|cassette|cartridge|\blto\b|reel|dat\b/.test(t)) return "tape";
    if (/punch|card reader/.test(t) && !/memory card|sd card/.test(t)) return "punch";
    if (/\bsd\b|microsd|memory card|compactflash|memory stick|xd-picture|multimediacard|card/.test(t)) return "card";
    if (/usb|flash drive|thumb/.test(t)) return "usb";
    if (/m\.2|nvme/.test(t)) return "m2";
    if (/solid-state|ssd/.test(t)) return "ssd";
    if (/hard disk|hard drive|\bhdd\b|disk drive|winchester|microdrive/.test(t)) return "hdd";
    if (/\bram\b|dram|sdram|ddr|dimm|simm|random-access/.test(t)) return "ram";
    if (k === "memory") return "chip";
    return "hdd";
  }
  function draw(k, x) { const name = String(x[0] || ""), h = hueOf(name), s = shape(k, x); return svg(D[s](h), name); }
  window.StorageArt = { draw, shape, D, svg };
})();
