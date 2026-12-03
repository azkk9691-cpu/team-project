import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Facebook,
  Heart,
  Instagram,
  Leaf,
  Menu,
  Minus,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Twitter,
  UserRound,
  X,
} from "lucide-react";

const NAV = [
  { label: "Collection", target: "collection" },
  { label: "Campaign", target: "campaign" },
  { label: "The Craft", target: "values" },
  { label: "Contact", target: "contact" },
];

const SCENTS = [
  {
    id: "sahra",
    index: "01",
    name: "Sahra",
    subtitle: "Eau de Parfum",
    notes: "Amber · Fig · Cedar",
    price: 142,
    shape: "tall",
    colors: {
      dark: "#7a3f1f",
      light: "#d08a4e",
      liquid: "#c2762f",
      cap: "#e8c98d",
    },
    label: "SAHRA",
  },
  {
    id: "atlas",
    index: "02",
    name: "Atlas",
    subtitle: "Eau de Parfum",
    notes: "Bergamot · Mint · Vetiver",
    price: 128,
    shape: "square",
    colors: {
      dark: "#3d4a2f",
      light: "#9aa77a",
      liquid: "#6f7d4a",
      cap: "#d9c48a",
    },
    label: "ATLAS",
  },
  {
    id: "mirage",
    index: "03",
    name: "Mirage",
    subtitle: "Eau de Parfum",
    notes: "Orange blossom · Musk · Sandalwood",
    price: 156,
    shape: "round",
    colors: {
      dark: "#b0643c",
      light: "#f0c79a",
      liquid: "#e0a569",
      cap: "#caa25a",
    },
    label: "MIRAGE",
  },
  {
    id: "dune",
    index: "04",
    name: "Dune",
    subtitle: "Eau de Parfum",
    notes: "Sea salt · Iris · Driftwood",
    price: 134,
    shape: "tall",
    colors: {
      dark: "#8f7a5e",
      light: "#f2e6d1",
      liquid: "#e6d2b2",
      cap: "#b59a66",
      label: "#3a2d22",
    },
    label: "DUNE",
  },
];

const CRAFT = [
  {
    icon: Sparkles,
    title: "Sun-warmed naturals",
    copy: "Fig leaf, orange blossom and Atlas cedar, harvested by hand and distilled the same day.",
  },
  {
    icon: Leaf,
    title: "Blended in Grasse",
    copy: "Small batches of 400 flacons, mixed by our perfumer and rested for six weeks.",
  },
  {
    icon: RefreshCw,
    title: "Refill, never replace",
    copy: "Heavy glass and solid brass hardware, with refill pouches that cut waste by 80%.",
  },
];

const REVIEWS = [
  {
    quote: "Sahra smells like warm skin at golden hour. I have never had so many compliments.",
    name: "Nadia R.",
    meta: "Verified buyer",
  },
  {
    quote: "Mirage is bright without being sweet. It is the only thing I pack for a holiday.",
    name: "Tomás L.",
    meta: "Verified buyer",
  },
  {
    quote: "Clean, green and effortless. Atlas became my everyday scent within a week.",
    name: "Aisha M.",
    meta: "Verified buyer",
  },
];

const money = (value) => "$" + value;

function readBag() {
  try {
    const saved = JSON.parse(localStorage.getItem("sx-landing-bag"));
    if (saved && typeof saved === "object") return saved;
  } catch {
    /* Storage may be disabled. */
  }
  return {};
}

function Bottle({ shape = "classic", colors, label = "SCENT", className = "" }) {
  return (
    <div
      className={"sx-bottle sx-bottle--" + shape + " " + className}
      aria-hidden="true"
      style={{
        "--sx-b-dark": colors.dark,
        "--sx-b-light": colors.light,
        "--sx-b-liquid": colors.liquid,
        "--sx-b-cap": colors.cap,
        "--sx-b-label": colors.label || "#fbf3e4",
      }}
    >
      <span className="sx-cap" />
      <span className="sx-neck" />
      <span className="sx-glass">
        <span className="sx-liquid" />
        <span className="sx-shine" />
        <span className="sx-label">
          <em>LOCAL FACE</em>
          <strong>{label}</strong>
        </span>
      </span>
    </div>
  );
}

const LANDING_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Jost:wght@300;400;500;600&display=swap');

.sx-root,
.sx-root * { box-sizing: border-box; }

.sx-root {
  --sx-cream: #f3ecdd;
  --sx-cream2: #e9dfca;
  --sx-paper: #faf6ec;
  --sx-ink: #231b14;
  --sx-ink2: #3a2d22;
  --sx-muted: #7d7060;
  --sx-terra: #b25b38;
  --sx-terra2: #8f4327;
  --sx-olive: #6c6f4f;
  --sx-gold: #c39a4b;
  --sx-line: rgba(35, 27, 20, 0.14);
  --sx-line-light: rgba(243, 236, 221, 0.2);
  position: relative;
  isolation: isolate;
  overflow-x: hidden;
  background: var(--sx-cream);
  color: var(--sx-ink);
  font-family: "Jost", "Century Gothic", "Avenir Next", "Segoe UI", sans-serif;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.sx-root h1,
.sx-root h2,
.sx-root h3 {
  margin: 0;
  font-family: "Cormorant Garamond", "Playfair Display", Georgia, serif;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
}

.sx-root p { margin: 0; }
.sx-root a { color: inherit; text-decoration: none; }
.sx-root button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}
.sx-root ::selection { background: var(--sx-terra); color: var(--sx-paper); }

.sx-container {
  width: min(1200px, 100% - 3rem);
  margin-inline: auto;
}

.sx-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--sx-terra);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}
.sx-kicker::before {
  content: "";
  width: 28px;
  height: 1px;
  background: currentColor;
  opacity: 0.8;
}

.sx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.95rem 1.7rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition: transform 0.3s ease, background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}
.sx-btn-dark {
  color: var(--sx-paper);
  background: var(--sx-ink);
}
.sx-btn-dark:hover { transform: translateY(-2px); background: #000; }
.sx-btn-terra {
  color: var(--sx-paper);
  background: var(--sx-terra);
}
.sx-btn-terra:hover { transform: translateY(-2px); background: var(--sx-terra2); }
.sx-btn-light {
  color: var(--sx-ink);
  background: var(--sx-paper);
}
.sx-btn-light:hover { transform: translateY(-2px); background: #fff; }

.sx-ticker {
  overflow: hidden;
  background: var(--sx-terra);
  color: var(--sx-paper);
}
.sx-ticker-track {
  display: flex;
  width: max-content;
  padding: 0.62rem 0;
  animation: sx-marquee 30s linear infinite;
}
.sx-ticker-track span {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  font-size: 0.64rem;
  letter-spacing: 0.26em;
  text-transform: uppercase;
}
.sx-ticker-track em { margin: 0 1.4rem; font-style: normal; opacity: 0.7; }
@keyframes sx-marquee { to { transform: translateX(-50%); } }

.sx-header {
  position: sticky;
  top: 0;
  z-index: 60;
  border-bottom: 1px solid transparent;
  transition: background 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease;
}
.sx-header.is-scrolled {
  background: rgba(243, 236, 221, 0.86);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom-color: var(--sx-line);
}
.sx-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  height: 84px;
}
.sx-brand { display: inline-flex; align-items: baseline; gap: 0.55rem; flex-shrink: 0; }
.sx-brand strong {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.42rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
.sx-brand small {
  color: var(--sx-terra);
  font-size: 0.48rem;
  letter-spacing: 0.34em;
  text-transform: uppercase;
}
.sx-nav { display: flex; align-items: center; gap: 2.1rem; }
.sx-nav a {
  position: relative;
  padding: 0.4rem 0;
  color: var(--sx-muted);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color 0.25s ease;
}
.sx-nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 0;
  height: 1px;
  background: var(--sx-terra);
  transition: width 0.3s ease;
}
.sx-nav a:hover { color: var(--sx-ink); }
.sx-nav a:hover::after { width: 100%; }
.sx-tools { display: flex; align-items: center; gap: 0.15rem; }
.sx-icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  transition: background 0.25s ease, color 0.25s ease;
}
.sx-icon:hover { background: rgba(178, 91, 56, 0.12); color: var(--sx-terra); }
.sx-count {
  position: absolute;
  top: 3px;
  right: 3px;
  display: grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--sx-terra);
  color: var(--sx-paper);
  font-size: 0.58rem;
  font-weight: 600;
  line-height: 1;
}
.sx-menu-btn { display: none; }
.sx-mobile-nav {
  display: grid;
  gap: 0.2rem;
  padding: 0.4rem 0 1rem;
  border-bottom: 1px solid var(--sx-line);
  background: var(--sx-cream);
}
.sx-mobile-nav a {
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--sx-line);
  color: var(--sx-muted);
  font-size: 0.78rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.sx-mobile-nav a:last-child { border-bottom: 0; }
.sx-search { border-bottom: 1px solid var(--sx-line); background: var(--sx-cream); }
.sx-search .sx-container { display: flex; align-items: center; gap: 1rem; padding-block: 0.9rem; }
.sx-search svg { color: var(--sx-terra); flex-shrink: 0; }
.sx-search input {
  flex: 1;
  padding: 0.5rem 0;
  border: 0;
  outline: none;
  background: none;
  color: var(--sx-ink);
  font: inherit;
  font-size: 1rem;
}
.sx-search input::placeholder { color: var(--sx-muted); }

/* bottle */
.sx-bottle { position: relative; width: 8.6em; height: 14.4em; font-size: 16px; }
.sx-cap {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 3.2em;
  height: 2em;
  border-radius: 0.35em;
  background: linear-gradient(100deg, #7d6538, var(--sx-b-cap) 44%, #f2ddad 58%, var(--sx-b-cap) 72%, #6f582e);
  box-shadow: 0 0.15em 0.3em rgba(0, 0, 0, 0.28);
}
.sx-neck {
  position: absolute;
  top: 1.9em;
  left: 50%;
  transform: translateX(-50%);
  width: 1.8em;
  height: 1.7em;
  border-radius: 0.12em;
  background: linear-gradient(90deg, #6a5327, #dcc08b, #735a2c);
}
.sx-glass {
  position: absolute;
  top: 3.3em;
  left: 0.7em;
  right: 0.7em;
  bottom: 0;
  overflow: hidden;
  border-radius: 2.1em 2.1em 0.9em 0.9em;
  border: 0.06em solid rgba(255, 255, 255, 0.35);
  background: linear-gradient(115deg, var(--sx-b-light) 0%, var(--sx-b-dark) 46%, var(--sx-b-light) 100%);
  box-shadow:
    inset 0 0 1.2em rgba(255, 255, 255, 0.16),
    inset -0.45em 0 0.9em rgba(0, 0, 0, 0.28);
}
.sx-liquid {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 68%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), var(--sx-b-liquid));
  opacity: 0.9;
}
.sx-shine {
  position: absolute;
  top: 1.1em;
  left: 0.9em;
  width: 1em;
  height: 54%;
  border-radius: 1em;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.65), transparent);
  filter: blur(0.1em);
  opacity: 0.6;
}
.sx-label {
  position: absolute;
  top: 37%;
  left: 50%;
  width: 5.3em;
  padding: 0.5em 0;
  transform: translate(-50%, -50%);
  border-top: 0.06em solid var(--sx-b-cap);
  border-bottom: 0.06em solid var(--sx-b-cap);
  color: var(--sx-b-label);
  text-align: center;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
}
.sx-label em {
  display: block;
  font-family: "Jost", sans-serif;
  font-size: 0.38em;
  font-style: normal;
  letter-spacing: 0.32em;
}
.sx-label strong {
  display: block;
  margin-top: 0.18em;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 0.8em;
  font-weight: 600;
  letter-spacing: 0.12em;
}
.sx-bottle--round .sx-glass {
  left: 0;
  right: 0;
  border-radius: 46% 46% 1em 1em / 32% 32% 1em 1em;
}
.sx-bottle--square .sx-glass {
  left: 0.35em;
  right: 0.35em;
  border-radius: 0.7em 0.7em 0.4em 0.4em;
}
.sx-bottle--tall .sx-glass {
  top: 3.1em;
  border-radius: 1.1em 1.1em 0.5em 0.5em;
}
.sx-bottle--tall .sx-label { top: 33%; }

/* hero */
.sx-hero {
  position: relative;
  overflow: hidden;
  padding: clamp(1.5rem, 4vw, 3rem) 0 clamp(3rem, 7vw, 6rem);
  background: var(--sx-cream);
}
.sx-hero-sun {
  position: absolute;
  top: -22vw;
  right: -18vw;
  width: 58vw;
  height: 58vw;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(243, 203, 133, 0.85) 0%, rgba(216, 141, 86, 0.55) 45%, transparent 70%);
  filter: blur(6px);
  pointer-events: none;
}
.sx-watermark {
  position: absolute;
  left: 50%;
  bottom: -3.2vw;
  transform: translateX(-50%);
  z-index: 0;
  color: rgba(35, 27, 20, 0.05);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 17vw;
  line-height: 0.8;
  letter-spacing: 0.04em;
  white-space: nowrap;
  pointer-events: none;
}
.sx-hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.04fr 0.96fr;
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
}
.sx-hero h1 {
  margin: 1.15rem 0 1.35rem;
  font-size: clamp(3.4rem, 8vw, 6.9rem);
  line-height: 0.88;
}
.sx-hero h1 em { color: var(--sx-terra); font-style: italic; font-weight: 400; }
.sx-lead {
  max-width: 32ch;
  color: var(--sx-muted);
  font-size: 1.05rem;
  font-weight: 300;
  line-height: 1.75;
}
.sx-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
  margin-top: 2.1rem;
}
.sx-textlink {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding-bottom: 0.25rem;
  border-bottom: 1px solid var(--sx-ink);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.sx-textlink:hover { color: var(--sx-terra); border-color: var(--sx-terra); }
.sx-hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
  margin-top: 2.4rem;
  color: var(--sx-muted);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.sx-hero-meta span { display: inline-flex; align-items: center; gap: 0.4rem; }
.sx-hero-meta svg { color: var(--sx-terra); }
.sx-hero-meta i { width: 1px; height: 14px; background: var(--sx-line); }

.sx-hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: clamp(440px, 46vw, 600px);
}
.sx-arch {
  position: relative;
  display: grid;
  place-items: end center;
  width: min(100%, 420px);
  aspect-ratio: 1 / 1.22;
  overflow: hidden;
  border-radius: 240px 240px 18px 18px;
  background:
    radial-gradient(circle at 50% 30%, #fbe6bd 0%, #f0b979 38%, #cf8654 66%, #a9502f 100%);
  box-shadow: 0 40px 80px -46px rgba(60, 30, 10, 0.7);
}
.sx-arch::before {
  content: "";
  position: absolute;
  top: 9%;
  left: 18%;
  width: 64%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 245, 215, 0.9), transparent 68%);
  filter: blur(4px);
}
.sx-arch .sx-bottle {
  position: relative;
  z-index: 2;
  margin-bottom: 2.4em;
  font-size: clamp(15px, 1.9vw, 23px);
  filter: drop-shadow(0 30px 26px rgba(70, 34, 12, 0.42));
}
.sx-tag {
  position: absolute;
  z-index: 3;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 250, 240, 0.45);
  background: rgba(250, 246, 236, 0.25);
  color: #3a1d0d;
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
}
.sx-tag-a { top: 22%; left: -6%; }
.sx-tag-b { top: 46%; right: -8%; }
.sx-hero-ring {
  position: absolute;
  width: 88%;
  aspect-ratio: 1;
  border: 1px dashed rgba(35, 27, 20, 0.2);
  border-radius: 50%;
  animation: sx-spin 60s linear infinite;
}
@keyframes sx-spin { to { transform: rotate(360deg); } }

/* marquee */
.sx-marquee {
  overflow: hidden;
  border-block: 1px solid rgba(35, 27, 20, 0.12);
  background: var(--sx-cream2);
}
.sx-marquee-track {
  display: flex;
  width: max-content;
  padding: 0.9rem 0;
  animation: sx-marquee 34s linear infinite reverse;
}
.sx-marquee-track span {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  color: var(--sx-ink2);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.15rem;
  font-style: italic;
}
.sx-marquee-track em { margin: 0 1.3rem; color: var(--sx-terra); font-style: normal; }

.sx-section { padding: clamp(3.2rem, 6vw, 5.5rem) 0; }
.sx-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.6rem;
}
.sx-head h2 { margin-top: 0.7rem; font-size: clamp(2.4rem, 4.6vw, 3.8rem); }
.sx-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid var(--sx-line);
  color: var(--sx-muted);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.sx-link:hover { color: var(--sx-terra); border-color: var(--sx-terra); }

/* collection */
.sx-collection { background: var(--sx-paper); }
.sx-bento {
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  grid-template-rows: auto auto auto;
  grid-template-areas:
    "sahra atlas"
    "sahra mirage"
    "dune dune";
  gap: 1.1rem;
}
.sx-prod {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  min-height: 264px;
  overflow: hidden;
  padding: 1.5rem;
  border-radius: 20px;
  color: var(--sx-ink);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}
.sx-prod:hover { transform: translateY(-5px); box-shadow: 0 30px 46px -34px rgba(60, 34, 16, 0.5); }
.sx-prod--sahra { grid-area: sahra; background: linear-gradient(155deg, #f4d3a7 0%, #e3a369 55%, #c97f49 100%); }
.sx-prod--atlas { grid-area: atlas; background: linear-gradient(155deg, #e6e7d3 0%, #c3c9a6 55%, #9aa77a 100%); }
.sx-prod--mirage { grid-area: mirage; background: linear-gradient(155deg, #f8dfbe 0%, #efb381 55%, #dd9460 100%); }
.sx-prod--dune { grid-area: dune; background: linear-gradient(155deg, #f1e7d4 0%, #e2d2b6 60%, #cdb894 100%); min-height: 220px; }
.sx-prod::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle at 75% 20%, rgba(255, 255, 255, 0.5), transparent 55%);
  pointer-events: none;
}
.sx-prod-copy { position: relative; z-index: 3; max-width: 62%; }
.sx-prod--dune .sx-prod-copy { max-width: 52%; }
.sx-prod-index {
  display: inline-block;
  margin-bottom: 0.9rem;
  color: rgba(35, 27, 20, 0.45);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 0.95rem;
  letter-spacing: 0.14em;
}
.sx-prod-notes {
  color: rgba(35, 27, 20, 0.68);
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.sx-prod h3 {
  margin: 0.35rem 0 0.55rem;
  font-size: clamp(1.8rem, 3vw, 2.7rem);
  line-height: 0.95;
}
.sx-prod--sahra h3 { font-size: clamp(2.6rem, 4.4vw, 4rem); }
.sx-prod-sub { color: rgba(35, 27, 20, 0.55); font-size: 0.72rem; letter-spacing: 0.1em; }
.sx-prod-row { display: flex; align-items: center; gap: 1rem; margin-top: 1rem; }
.sx-price {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.35rem;
  font-weight: 600;
}
.sx-add {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  border: 1px solid rgba(35, 27, 20, 0.35);
  border-radius: 999px;
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.sx-add:hover { background: var(--sx-ink); color: var(--sx-paper); border-color: var(--sx-ink); }
.sx-wish {
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  z-index: 4;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(35, 27, 20, 0.25);
  background: rgba(250, 246, 236, 0.35);
  color: var(--sx-ink2);
  backdrop-filter: blur(6px);
  transition: color 0.25s ease, border-color 0.25s ease;
}
.sx-wish:hover,
.sx-wish.is-on { color: #a63a3a; border-color: #a63a3a; }
.sx-prod-bottle { position: absolute; z-index: 2; transition: transform 0.5s ease; }
.sx-prod--sahra .sx-prod-bottle {
  left: 50%;
  bottom: 2.2rem;
  font-size: clamp(17px, 2.1vw, 24px);
  transform: translateX(-50%);
}
.sx-prod--atlas .sx-prod-bottle {
  right: 1.3rem;
  bottom: 1rem;
  font-size: clamp(11px, 1.4vw, 15px);
  transform: rotate(6deg);
}
.sx-prod--mirage .sx-prod-bottle {
  right: 1.3rem;
  bottom: 1rem;
  font-size: clamp(11px, 1.4vw, 15px);
  transform: rotate(-6deg);
}
.sx-prod--dune .sx-prod-bottle {
  right: 3.5rem;
  bottom: 1rem;
  font-size: clamp(12px, 1.6vw, 17px);
  transform: rotate(4deg);
}
.sx-empty { grid-column: 1 / -1; padding: 3rem 0; color: var(--sx-muted); text-align: center; }

/* campaign */
.sx-campaign {
  position: relative;
  overflow: hidden;
  padding: clamp(3rem, 7vw, 6rem) 0;
  background:
    radial-gradient(620px 400px at 22% 50%, rgba(178, 91, 56, 0.28), transparent 62%),
    #231b14;
  color: var(--sx-cream);
}
.sx-campaign-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}
.sx-campaign-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: clamp(340px, 38vw, 460px);
}
.sx-disc {
  position: absolute;
  width: 72%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(155deg, #f4c488, #c9793f 60%, #9c4526);
  box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.8);
}
.sx-disc::after {
  content: "";
  position: absolute;
  inset: -8%;
  border: 1px solid rgba(243, 236, 221, 0.18);
  border-radius: 50%;
}
.sx-campaign-visual .sx-bottle {
  position: relative;
  z-index: 2;
  font-size: clamp(20px, 3vw, 34px);
  transform: rotate(-4deg);
  filter: drop-shadow(0 40px 34px rgba(0, 0, 0, 0.55));
}
.sx-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.1rem;
  padding: 0.35rem 0.85rem;
  border: 1px solid var(--sx-line-light);
  border-radius: 999px;
  color: #e7cfa1;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
.sx-campaign h2 { font-size: clamp(2.7rem, 5.6vw, 4.9rem); line-height: 0.96; }
.sx-campaign h2 em { color: #e4a86f; font-style: italic; }
.sx-campaign p {
  max-width: 40ch;
  margin: 1.2rem 0 2rem;
  color: rgba(243, 236, 221, 0.7);
  font-size: 0.98rem;
  font-weight: 300;
  line-height: 1.75;
}

/* values */
.sx-values { background: var(--sx-cream); }
.sx-values-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.4rem;
  margin-top: 2.8rem;
}
.sx-values-item { padding-top: 1.3rem; border-top: 1px solid var(--sx-line); }
.sx-values-item svg { color: var(--sx-terra); margin-bottom: 0.9rem; }
.sx-values-item h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
.sx-values-item p { color: var(--sx-muted); font-size: 0.86rem; font-weight: 300; line-height: 1.7; }

/* reviews */
.sx-reviews { padding: clamp(3.2rem, 6vw, 5.5rem) 0; background: var(--sx-paper); }
.sx-review-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;
  margin-top: 2.6rem;
}
.sx-review {
  padding: 1.6rem;
  border: 1px solid var(--sx-line);
  border-radius: 16px;
  background: #fffdf8;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.sx-review:hover { transform: translateY(-4px); box-shadow: 0 24px 40px -32px rgba(60, 34, 16, 0.5); }
.sx-stars { display: flex; gap: 0.15rem; color: var(--sx-gold); margin-bottom: 1rem; }
.sx-review blockquote {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.28rem;
  line-height: 1.35;
}
.sx-review footer {
  margin-top: 1.2rem;
  color: var(--sx-muted);
  font-size: 0.66rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.sx-review footer strong { color: var(--sx-ink); font-weight: 500; }

/* offer */
.sx-offer {
  padding: clamp(3.4rem, 6vw, 5.5rem) 0;
  background: var(--sx-terra);
  color: var(--sx-paper);
}
.sx-offer-card {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: clamp(2rem, 4vw, 3.5rem);
}
.sx-offer .sx-kicker { color: #f4d3a7; }
.sx-offer h2 { margin: 0.7rem 0 0.9rem; font-size: clamp(2.4rem, 4.8vw, 4rem); line-height: 0.98; }
.sx-offer h2 em { color: #f7dcae; font-style: italic; }
.sx-offer p.sx-offer-lead {
  max-width: 36ch;
  color: rgba(250, 246, 236, 0.82);
  font-size: 0.9rem;
  font-weight: 300;
  line-height: 1.7;
}
.sx-form { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.6rem; }
.sx-form input {
  flex: 1 1 220px;
  padding: 0.95rem 1.2rem;
  border: 1px solid transparent;
  border-radius: 999px;
  outline: none;
  background: rgba(250, 246, 236, 0.12);
  color: var(--sx-paper);
  font: inherit;
  font-size: 0.85rem;
  transition: border-color 0.25s ease, background 0.25s ease;
}
.sx-form input::placeholder { color: rgba(250, 246, 236, 0.6); }
.sx-form input:focus { border-color: var(--sx-paper); background: rgba(250, 246, 236, 0.18); }
.sx-note { min-height: 1.1rem; margin-top: 0.7rem; color: #f7dcae; font-size: 0.74rem; }
.sx-note.is-error { color: #ffe0d4; }
.sx-clock-wrap { text-align: center; }
.sx-clock-label {
  margin-bottom: 0.9rem;
  color: rgba(250, 246, 236, 0.75);
  font-size: 0.62rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
.sx-clock { display: flex; justify-content: center; gap: 0.5rem; }
.sx-clock div {
  width: 4.4rem;
  padding: 0.75rem 0.3rem;
  border-radius: 12px;
  background: rgba(35, 27, 20, 0.35);
  border: 1px solid rgba(250, 246, 236, 0.2);
  color: var(--sx-paper);
}
.sx-clock strong {
  display: block;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1;
}
.sx-clock span {
  display: block;
  margin-top: 0.25rem;
  color: #f4d3a7;
  font-size: 0.5rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

/* footer */
.sx-footer { padding: clamp(3rem, 6vw, 4.5rem) 0 2rem; background: #17110c; color: var(--sx-cream); }
.sx-footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
  gap: 2.5rem;
}
.sx-footer-brand strong {
  display: block;
  margin-bottom: 1rem;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
.sx-footer-tagline {
  max-width: 30ch;
  margin-bottom: 1.3rem;
  color: rgba(243, 236, 221, 0.62);
  font-size: 0.85rem;
  font-weight: 300;
  line-height: 1.7;
}
.sx-socials { display: flex; gap: 0.55rem; }
.sx-socials a {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--sx-line-light);
  border-radius: 50%;
  color: rgba(243, 236, 221, 0.7);
  transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.sx-socials a:hover { color: #e4a86f; border-color: #e4a86f; transform: translateY(-2px); }
.sx-footer h4 {
  margin: 0 0 1.1rem;
  color: #e4a86f;
  font-family: "Jost", sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
.sx-footer ul { display: grid; gap: 0.7rem; margin: 0; padding: 0; list-style: none; }
.sx-footer ul a { color: rgba(243, 236, 221, 0.68); font-size: 0.85rem; font-weight: 300; transition: color 0.25s ease; }
.sx-footer ul a:hover { color: #e4a86f; }
.sx-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--sx-line-light);
  color: rgba(243, 236, 221, 0.55);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
}
.sx-bottom a:hover { color: #e4a86f; }

/* bag */
.sx-overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(20, 13, 8, 0.55);
  backdrop-filter: blur(4px);
  animation: sx-fade 0.25s ease;
}
.sx-drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  width: min(410px, 100%);
  height: 100%;
  padding: 1.4rem 1.5rem;
  background: var(--sx-paper);
  color: var(--sx-ink);
  border-left: 1px solid var(--sx-line);
  animation: sx-slide 0.3s ease;
}
.sx-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--sx-line);
}
.sx-drawer-head h3 { font-size: 1.5rem; }
.sx-drawer-body { flex: 1; overflow-y: auto; padding: 1rem 0; }
.sx-bag-item {
  display: grid;
  grid-template-columns: 52px 1fr auto;
  gap: 0.85rem;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--sx-line);
}
.sx-swatch { width: 52px; height: 64px; border-radius: 9px; border: 1px solid var(--sx-line); }
.sx-bag-item h4 {
  margin: 0 0 0.15rem;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.05rem;
  font-weight: 600;
}
.sx-bag-item small { color: var(--sx-muted); font-size: 0.72rem; }
.sx-qty { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 0.4rem; }
.sx-qty button {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 1px solid var(--sx-line);
  border-radius: 50%;
  color: var(--sx-terra);
}
.sx-qty span { min-width: 1.2rem; text-align: center; font-size: 0.78rem; }
.sx-remove { color: var(--sx-muted); transition: color 0.2s ease; }
.sx-remove:hover { color: #a63a3a; }
.sx-drawer-foot { padding-top: 1rem; border-top: 1px solid var(--sx-line); }
.sx-total { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; font-size: 0.88rem; }
.sx-total strong { color: var(--sx-terra); font-size: 1.2rem; font-weight: 500; }
.sx-drawer-foot .sx-btn { width: 100%; }
.sx-bag-empty {
  display: grid;
  place-items: center;
  gap: 0.8rem;
  height: 100%;
  color: var(--sx-muted);
  text-align: center;
  font-size: 0.88rem;
}
.sx-bag-empty svg { color: var(--sx-terra); opacity: 0.7; }

.sx-toast {
  position: fixed;
  left: 50%;
  bottom: 1.6rem;
  z-index: 100;
  transform: translateX(-50%);
  padding: 0.8rem 1.5rem;
  border-radius: 999px;
  background: var(--sx-ink);
  color: var(--sx-paper);
  font-size: 0.78rem;
  font-weight: 500;
  box-shadow: 0 18px 36px -18px rgba(0, 0, 0, 0.6);
  animation: sx-pop 0.3s ease;
}

.sx-reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.75s ease, transform 0.75s ease;
}
.sx-reveal.is-visible { opacity: 1; transform: none; }

@keyframes sx-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes sx-pop {
  from { opacity: 0; transform: translate(-50%, 14px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}
@keyframes sx-slide { from { transform: translateX(100%); } to { transform: translateX(0); } }

@media (prefers-reduced-motion: reduce) {
  .sx-root *,
  .sx-root *::before,
  .sx-root *::after {
    animation: none !important;
    transition: none !important;
  }
  .sx-reveal { opacity: 1; transform: none; }
}

@media (max-width: 960px) {
  .sx-nav { display: none; }
  .sx-menu-btn { display: grid; }
  .sx-hero-grid { grid-template-columns: 1fr; gap: 2.6rem; }
  .sx-hero-visual { min-height: 420px; }
  .sx-lead { max-width: 44ch; }
  .sx-campaign-grid { grid-template-columns: 1fr; }
  .sx-campaign-visual { order: -1; min-height: 320px; }
  .sx-values-grid { grid-template-columns: 1fr; gap: 1.6rem; }
  .sx-review-grid { grid-template-columns: 1fr; }
  .sx-offer-card { grid-template-columns: 1fr; }
  .sx-clock-wrap { text-align: left; }
  .sx-clock { justify-content: flex-start; }
  .sx-footer-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 760px) {
  .sx-bento {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    grid-template-areas: "sahra" "atlas" "mirage" "dune";
  }
  .sx-prod { min-height: 300px; }
  .sx-prod-copy { max-width: 68%; }
  .sx-prod--dune .sx-prod-copy { max-width: 60%; }
  .sx-prod--sahra .sx-prod-bottle { font-size: 20px; bottom: 1.4rem; }
  .sx-prod--atlas .sx-prod-bottle,
  .sx-prod--mirage .sx-prod-bottle { font-size: 14px; right: 1.2rem; }
  .sx-prod--dune .sx-prod-bottle { font-size: 15px; right: 1.4rem; }
}

@media (max-width: 640px) {
  .sx-container { width: min(1200px, 100% - 2rem); }
  .sx-bar { height: 70px; }
  .sx-brand strong { font-size: 1.18rem; }
  .sx-hero h1 { font-size: clamp(2.9rem, 14vw, 4.2rem); }
  .sx-tag-a { left: 0; }
  .sx-tag-b { right: 0; }
  .sx-watermark { font-size: 26vw; bottom: 0; }
  .sx-head { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .sx-prod-copy { max-width: 100%; }
  .sx-prod--dune .sx-prod-copy { max-width: 100%; }
  .sx-prod h3 { max-width: 70%; }
  .sx-clock div { width: 4rem; }
  .sx-footer-grid { grid-template-columns: 1fr; gap: 2rem; }
  .sx-bottom { justify-content: flex-start; }
}
`;

export default function LeandingPage({ onSelectProduct }) {
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState(readBag);
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [noteError, setNoteError] = useState(false);
  const [seconds, setSeconds] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("sx-landing-bag", JSON.stringify(bag));
    } catch {
      /* Storage may be disabled. */
    }
  }, [bag]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSeconds((value) => (value > 0 ? value - 1 : 0)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!bagOpen && !menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setBagOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bagOpen, menuOpen]);

  useEffect(() => {
    const els = rootRef.current
      ? rootRef.current.querySelectorAll(".sx-reveal")
      : [];
    if (!els.length) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [query]);

  const visibleScents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SCENTS;
    return SCENTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q),
    );
  }, [query]);

  const bagItems = useMemo(
    () =>
      Object.entries(bag)
        .map(([id, qty]) => {
          const product = SCENTS.find((item) => item.id === id);
          return product && qty > 0 ? { product, qty } : null;
        })
        .filter(Boolean),
    [bag],
  );

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.qty, 0),
    [bagItems],
  );

  const bagTotal = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [bagItems],
  );

  const clock = useMemo(() => {
    const pad = (n) => String(n).padStart(2, "0");
    return {
      hours: pad(Math.floor(seconds / 3600)),
      minutes: pad(Math.floor((seconds % 3600) / 60)),
      seconds: pad(seconds % 60),
    };
  }, [seconds]);

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
    setSearchOpen(false);
  }

  function handleNav(event, target) {
    event.preventDefault();
    scrollToId(target);
  }

  function addToBag(product) {
    setBag((previous) => ({
      ...previous,
      [product.id]: (previous[product.id] || 0) + 1,
    }));
    setToast(product.name + " added to bag");
  }

  function changeQty(id, delta) {
    setBag((previous) => {
      const next = Math.max(0, (previous[id] || 0) + delta);
      const copy = { ...previous };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  }

  function toggleWishlist(id) {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  }

  function handleSearch(event) {
    event.preventDefault();
    setSearchOpen(false);
    scrollToId("collection");
  }

  function openProduct(product) {
    if (typeof onSelectProduct === "function") onSelectProduct(product);
  }

  function subscribe(event) {
    event.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setNoteError(true);
      setNote("Please enter a valid email address.");
      return;
    }
    setNoteError(false);
    setNote("You're in — check your inbox for your 20% code.");
    setEmail("");
  }

  const tickerItems = (
    <>
      <span>Free shipping over $150<em>✦</em></span>
      <span>New · The Solstice Collection<em>✦</em></span>
      <span>20% off your first order<em>✦</em></span>
      <span>Refillable flacons · Made in France<em>✦</em></span>
    </>
  );

  const marqueeItems = (
    <>
      <span>Sun-warmed amber<em>✦</em></span>
      <span>Fig leaf<em>✦</em></span>
      <span>Orange blossom<em>✦</em></span>
      <span>Atlas cedar<em>✦</em></span>
      <span>Sea salt<em>✦</em></span>
      <span>Iris root<em>✦</em></span>
    </>
  );

  return (
    <div className="sx-root" ref={rootRef} id="sx-home">
      <style>{LANDING_CSS}</style>

      <div className="sx-ticker" aria-hidden="true">
        <div className="sx-ticker-track">
          {tickerItems}
          {tickerItems}
        </div>
      </div>

      <header className={"sx-header" + (scrolled ? " is-scrolled" : "")}>
        <div className="sx-container sx-bar">
          <a
            className="sx-brand"
            href="#sx-home"
            aria-label="Local Face home"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <strong>Local Face</strong>
            <small>Solstice</small>
          </a>

          <nav className="sx-nav" aria-label="Primary">
            {NAV.map((link) => (
              <a
                key={link.label}
                href={"#" + link.target}
                onClick={(event) => handleNav(event, link.target)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="sx-tools">
            <button
              type="button"
              className="sx-icon"
              aria-label="Search fragrances"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <Search size={19} />
            </button>
            <button
              type="button"
              className="sx-icon"
              aria-label="Account"
              onClick={() => setToast("Accounts are coming soon")}
            >
              <UserRound size={19} />
            </button>
            <button
              type="button"
              className="sx-icon"
              aria-label="Wishlist"
              onClick={() => setToast(wishlist.length + " saved fragrances")}
            >
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="sx-count">{wishlist.length}</span>
              )}
            </button>
            <button
              type="button"
              className="sx-icon"
              aria-label="Shopping bag"
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag size={19} />
              {bagCount > 0 && <span className="sx-count">{bagCount}</span>}
            </button>
            <button
              type="button"
              className="sx-icon sx-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="sx-container sx-mobile-nav" aria-label="Mobile">
            {NAV.map((link) => (
              <a
                key={link.label}
                href={"#" + link.target}
                onClick={(event) => handleNav(event, link.target)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {searchOpen && (
          <div className="sx-search">
            <form className="sx-container" onSubmit={handleSearch} role="search">
              <Search size={20} />
              <input
                ref={searchRef}
                type="search"
                value={query}
                placeholder="Search a scent or a note…"
                aria-label="Search fragrances"
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="sx-icon"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={18} />
                </button>
              )}
            </form>
          </div>
        )}
      </header>

      <main>
        <section className="sx-hero">
          <span className="sx-hero-sun" aria-hidden="true" />
          <span className="sx-watermark" aria-hidden="true">SOLSTICE</span>
          <div className="sx-container sx-hero-grid">
            <div className="sx-hero-copy sx-reveal is-visible">
              <p className="sx-kicker">Solstice · Eau de Parfum</p>
              <h1>
                A study in <em>light &amp; heat.</em>
              </h1>
              <p className="sx-lead">
                Four new fragrances built on sun-warmed amber, green fig and
                Atlas cedar. Bottled slowly, worn all summer and long after.
              </p>
              <div className="sx-actions">
                <a
                  className="sx-btn sx-btn-dark"
                  href="#collection"
                  onClick={(event) => handleNav(event, "collection")}
                >
                  Shop the collection
                  <ArrowRight size={16} />
                </a>
                <a
                  className="sx-textlink"
                  href="#campaign"
                  onClick={(event) => handleNav(event, "campaign")}
                >
                  Discover Sahra
                  <ArrowRight size={14} />
                </a>
              </div>
              <div className="sx-hero-meta">
                <span>
                  <Star size={14} fill="currentColor" /> 4.9 / 5
                </span>
                <i />
                <span>1,280 verified reviews</span>
                <i />
                <span>Vegan &amp; cruelty-free</span>
              </div>
            </div>

            <div className="sx-hero-visual sx-reveal is-visible">
              <span className="sx-hero-ring" aria-hidden="true" />
              <div className="sx-arch">
                <span className="sx-tag sx-tag-a">Amber · Fig · Cedar</span>
                <span className="sx-tag sx-tag-b">Small batch · 2026</span>
                <Bottle
                  shape="tall"
                  colors={SCENTS[0].colors}
                  label={SCENTS[0].label}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="sx-marquee" aria-hidden="true">
          <div className="sx-marquee-track">
            {marqueeItems}
            {marqueeItems}
          </div>
        </div>

        <section className="sx-section sx-collection" id="collection">
          <div className="sx-container">
            <div className="sx-head sx-reveal">
              <div>
                <p className="sx-kicker">The Collection</p>
                <h2>Four scents for the sun.</h2>
              </div>
              <a
                className="sx-link"
                href="#campaign"
                onClick={(event) => handleNav(event, "campaign")}
              >
                The campaign
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="sx-bento">
              {visibleScents.length === 0 ? (
                <p className="sx-empty">
                  No scent matches “{query}”. Try another name or note.
                </p>
              ) : (
                visibleScents.map((product) => {
                  const saved = wishlist.includes(product.id);
                  return (
                    <article
                      key={product.id}
                      className={"sx-prod sx-prod--" + product.id + " sx-reveal"}
                    >
                      <span className="sx-prod-index">{product.index}</span>
                      <button
                        type="button"
                        className={"sx-wish" + (saved ? " is-on" : "")}
                        aria-label={
                          saved
                            ? "Remove " + product.name + " from wishlist"
                            : "Save " + product.name + " to wishlist"
                        }
                        aria-pressed={saved}
                        onClick={() => toggleWishlist(product.id)}
                      >
                        <Heart size={15} fill={saved ? "currentColor" : "none"} />
                      </button>
                      <div className="sx-prod-copy">
                        <p className="sx-prod-notes">{product.notes}</p>
                        <h3 onClick={() => openProduct(product)}>{product.name}</h3>
                        <p className="sx-prod-sub">{product.subtitle}</p>
                        <div className="sx-prod-row">
                          <span className="sx-price">{money(product.price)}</span>
                          <button
                            type="button"
                            className="sx-add"
                            onClick={() => addToBag(product)}
                          >
                            Add to bag
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <Bottle
                        shape={product.shape}
                        colors={product.colors}
                        label={product.label}
                        className="sx-prod-bottle"
                      />
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="sx-campaign" id="campaign">
          <div className="sx-container sx-campaign-grid">
            <div className="sx-campaign-visual sx-reveal">
              <span className="sx-disc" aria-hidden="true" />
              <Bottle
                shape="round"
                colors={SCENTS[2].colors}
                label={SCENTS[2].label}
              />
            </div>
            <div className="sx-campaign-copy sx-reveal">
              <span className="sx-pill">Limited · 400 flacons</span>
              <h2>
                Heat, held in <em>glass.</em>
              </h2>
              <p>
                Mirage opens with orange blossom in full sun, then softens into
                clean musk and sandalwood. A holiday in a bottle, even when the
                city is grey.
              </p>
              <a
                className="sx-btn sx-btn-light"
                href="#collection"
                onClick={(event) => handleNav(event, "collection")}
              >
                Shop Mirage
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="sx-section sx-values" id="values">
          <div className="sx-container">
            <div className="sx-reveal">
              <p className="sx-kicker">The Craft</p>
              <h2>Slow made, sun warmed.</h2>
            </div>
            <div className="sx-values-grid">
              {CRAFT.map(({ icon: Icon, title, copy }) => (
                <article key={title} className="sx-values-item sx-reveal">
                  <Icon size={22} strokeWidth={1.5} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sx-reviews" id="reviews">
          <div className="sx-container">
            <div className="sx-reveal">
              <p className="sx-kicker">In their words</p>
              <h2>Worn, loved, repurchased.</h2>
            </div>
            <div className="sx-review-grid">
              {REVIEWS.map((review) => (
                <article key={review.name} className="sx-review sx-reveal">
                  <div className="sx-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote>“{review.quote}”</blockquote>
                  <footer>
                    <strong>{review.name}</strong> · {review.meta}
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sx-offer" id="contact">
          <div className="sx-container sx-offer-card">
            <div className="sx-reveal">
              <p className="sx-kicker">Special offer</p>
              <h2>
                Get <em>20% off</em> your first order
              </h2>
              <p className="sx-offer-lead">
                Join the Local Face circle for early access to drops, private
                refills and members-only pricing.
              </p>
              <form className="sx-form" onSubmit={subscribe}>
                <label>
                  <span
                    style={{
                      position: "absolute",
                      width: 1,
                      height: 1,
                      overflow: "hidden",
                      clip: "rect(0 0 0 0)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Email address
                  </span>
                  <input
                    type="email"
                    value={email}
                    placeholder="Your email address"
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </label>
                <button type="submit" className="sx-btn sx-btn-light">
                  Claim 20%
                </button>
              </form>
              <p className={"sx-note" + (noteError ? " is-error" : "")} role="status">
                {note}
              </p>
            </div>
            <div className="sx-clock-wrap sx-reveal">
              <p className="sx-clock-label">The drop closes in</p>
              <div className="sx-clock" aria-label="Offer countdown">
                <div>
                  <strong>{clock.hours}</strong>
                  <span>Hours</span>
                </div>
                <div>
                  <strong>{clock.minutes}</strong>
                  <span>Min</span>
                </div>
                <div>
                  <strong>{clock.seconds}</strong>
                  <span>Sec</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sx-footer">
        <div className="sx-container">
          <div className="sx-footer-grid">
            <div className="sx-footer-brand sx-reveal">
              <strong>Local Face</strong>
              <p className="sx-footer-tagline">
                An atelier of modern perfumery. Sun-warmed naturals, heavy glass
                and scents made to be remembered.
              </p>
              <div className="sx-socials">
                <a href="#sx-home" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                  <Instagram size={17} />
                </a>
                <a href="#sx-home" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
                  <Facebook size={17} />
                </a>
                <a href="#sx-home" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
                  <Twitter size={17} />
                </a>
              </div>
            </div>

            <div className="sx-reveal">
              <h4>Shop</h4>
              <ul>
                <li>
                  <a href="#collection" onClick={(event) => handleNav(event, "collection")}>
                    The Collection
                  </a>
                </li>
                <li>
                  <a href="#campaign" onClick={(event) => handleNav(event, "campaign")}>
                    Mirage
                  </a>
                </li>
                <li>
                  <a href="#values" onClick={(event) => handleNav(event, "values")}>
                    Refills
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            <div className="sx-reveal">
              <h4>Help</h4>
              <ul>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="sx-reveal">
              <h4>Atelier</h4>
              <ul>
                <li>
                  <a href="#values" onClick={(event) => handleNav(event, "values")}>
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#values" onClick={(event) => handleNav(event, "values")}>
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#reviews" onClick={(event) => handleNav(event, "reviews")}>
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(event) => handleNav(event, "contact")}>
                    Press
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="sx-bottom">
            <span>© 2025 Local Face. All rights reserved.</span>
            <span>
              <a href="#sx-home" onClick={(e) => e.preventDefault()}>
                Privacy
              </a>
              {" · "}
              <a href="#sx-home" onClick={(e) => e.preventDefault()}>
                Terms
              </a>
              {" · "}
              <a href="#sx-home" onClick={(e) => e.preventDefault()}>
                Shipping
              </a>
            </span>
          </div>
        </div>
      </footer>

      {bagOpen && (
        <>
          <div
            className="sx-overlay"
            role="presentation"
            onClick={() => setBagOpen(false)}
          />
          <aside
            className="sx-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="sx-drawer-head">
              <h3>Your Bag</h3>
              <button
                type="button"
                className="sx-icon"
                aria-label="Close bag"
                onClick={() => setBagOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="sx-drawer-body">
              {bagItems.length === 0 ? (
                <div className="sx-bag-empty">
                  <ShoppingBag size={34} />
                  <p>Your bag is empty. Discover a new signature.</p>
                  <button
                    type="button"
                    className="sx-btn sx-btn-dark"
                    onClick={() => {
                      setBagOpen(false);
                      scrollToId("collection");
                    }}
                  >
                    Shop the collection
                  </button>
                </div>
              ) : (
                bagItems.map(({ product, qty }) => (
                  <div key={product.id} className="sx-bag-item">
                    <span
                      className="sx-swatch"
                      style={{
                        background:
                          "linear-gradient(155deg, " +
                          product.colors.light +
                          ", " +
                          product.colors.dark +
                          ")",
                      }}
                    />
                    <div>
                      <h4>{product.name}</h4>
                      <small>{money(product.price)}</small>
                      <div className="sx-qty">
                        <button
                          type="button"
                          aria-label={"Decrease " + product.name}
                          onClick={() => changeQty(product.id, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button
                          type="button"
                          aria-label={"Increase " + product.name}
                          onClick={() => changeQty(product.id, 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="sx-remove"
                      aria-label={"Remove " + product.name}
                      onClick={() => changeQty(product.id, -qty)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="sx-drawer-foot">
              <div className="sx-total">
                <span>Subtotal</span>
                <strong>{money(bagTotal)}</strong>
              </div>
              <button
                type="button"
                className="sx-btn sx-btn-terra"
                disabled={bagItems.length === 0}
                onClick={() => setToast("Checkout is a demo — thank you!")}
              >
                Checkout
                <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </>
      )}

      {toast && (
        <div className="sx-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

