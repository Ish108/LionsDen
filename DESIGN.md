# DESIGN.md — Lion's Den Fight Club Visual System

> **Directive:** Strictly honor the 8 architectural dark-combat reference frames + `Website Skills/design/TASTE.md`. Zero generic SaaS cards, zero purple/blue gradients, zero cliché AI copy, zero invented metrics.

---

## 1. Color Tokens & Verified Contrast

| Token | Hex | Role | Contrast Check |
|---|---|---|---|
| `--bg-canvas` | `#08090A` | Primary obsidian void canvas | Base |
| `--bg-surface` | `#101114` | Elevated dark card & table surface | +1.08 contrast |
| `--bg-surface-elevated` | `#16181C` | Highlighted tier / active row / drawer | +1.18 contrast |
| `--bg-ticker` | `#8B909B` | Cool slate ticker band (Hero & Results footer bars) | `#08090A` ink = **5.9:1 (AA+)** |
| `--border-grid` | `#1D1F24` | Persistent 1px architectural hairline grid lines | Subtle framing |
| `--border-strong` | `#2D3038` | Card borders, table separators, pill borders | Crisp structural edge |
| `--ink-primary` | `#F4F2EC` | Warm chalk white display & primary body text | **17.9:1 on `#08090A` (AAA)** |
| `--ink-secondary` | `#A6A8B0` | Secondary body copy, specs, telemetry values | **8.1:1 on `#08090A` (AAA)** |
| `--ink-muted` | `#747780` | Micro telemetry coordinates & section indices | **4.6:1 on `#08090A` (AA)** |
| `--accent-gold` | `#E29A21` | **Single disciplined action & focal accent** (CTAs, active row border, radar sweep, top tier crown) | `#08090A` ink on `#E29A21` = **8.9:1 (AAA)** |
| `--accent-gold-hover` | `#F2AC33` | Button hover state | **10.3:1 with `#08090A` ink** |
| `--accent-bronze` | `#B87D2B` | Metallic sculptural highlights & hairline accents | Warm metallic depth |
| `--danger` | `#EF4444` | Form validation error text/border only | High visibility |

---

## 2. Typography (`next/font/google`)

- **Display (`--font-display`):** `Anton` (Weight `400`, uppercase, tight optical tracking `-0.015em` to `0.01em`, tight leading `0.90`–`0.96`). Used exclusively for monolithic section titles (`LION'S DEN`, `FORGED IN IRON. CROWNED IN GOLD.`, `CHAMPIONSHIP LINEAGE`, `CLAIM YOUR PLACE`, `BOOK YOUR TRIAL`, monumental metrics).
- **Body (`--font-sans`):** `Inter Tight` (Weights `400` and `500` ONLY per `TASTE.md`). Clean, tight editorial grotesque for descriptions, navigation, cards, and UI labels.
- **Telemetry / Mono (`--font-mono`):** `JetBrains Mono` (Weights `400` and `500`). Used for coordinates (`28°33'N, 77°14'E`), section badges (`01 / THE SANCTUARY`), metrics, table headers, and serial codes.

---

## 3. Spatial Grid, Radius & Elevation Rules

- **Architectural Background Grid:** Fixed subtle 4-column desktop hairline grid (`1px solid #1D1F24`) visible behind sections, matching all 8 reference screens.
- **Border Radius:**
  - `0px` on all primary cards, architectural boxes, tables, inputs, and CTA buttons (`ENTER THE DEN →`, `BOOK SLOT →`, `CONFIRM TRIAL PASS →`).
  - `999px` (`rounded-full`) **exclusively** on Trial Pass selection chips (`01 / SELECT BRANCH`, `02 / SELECT DISCIPLINE`) and subtle status dots.
  - `12px` (`rounded-xl`) **exclusively** on the physical **TRIAL ACCESS PASS** card in Section 8.
- **Shadows:** Avoid heavy drop shadows on flat grid surfaces. Reserve subtle volumetric glow ONLY for the 3D Lion centerpiece, active Trial Pass card, and the Intro `"ENTER THE DEN"` jaw portal button.

---

## 4. Scroll & 3D Motion Grammar

- **Smooth Scroll:** `Lenis` (`lerp: 0.085`, `smoothWheel: true`) synced directly to `GSAP ScrollTrigger.update`.
- **3D Lion Stage:** Persistent fixed WebGL canvas (`z-20`, `pointer-events-none`) rendering a displaced PBR + custom-shader Lion Head sculpture (`Three.js`) with beveled 3D steel octagon frame, chain links, forge glow, wireframe split shader, and brass telemetry radar rings.
- **Z-Index Hierarchy:**
  - `z-0`: Architectural hairline grid & ambient spotlight gradients
  - `z-10`: Monumental background display headlines (`LION'S DEN`, `CHAMPIONSHIP LINEAGE`, `CLAIM YOUR PLACE`)
  - `z-20`: Fixed 3D WebGL Lion Stage (`pointer-events-none`)
  - `z-30`: Interactive foreground UI (cards, buttons, selectors, forms, tickers)
  - `z-40`: Fixed Top Navbar & Mobile Slide-Out Drawer
  - `z-50`: Detail Modals (Facility/Programs, Coaches War Council, Story Reader)
  - `z-[100]`: Fullscreen Intro Video Portal (`IntroPortal`)
- **Reduced Motion:** `prefers-reduced-motion: reduce` skips auto-blocking intro overlay and locks 3D Lion cleanly to static section-safe visibility without scrubbed camera/displacement motion.
