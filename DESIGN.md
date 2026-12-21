---
version: alpha
name: Net Visualized Design System
description: Editorial isometric-diagram learning workspace inspired by OS Visualized, combining warm charcoal/parchment surfaces, terracotta accent, crisp SVG isometric scenes, and strict typographic clarity.
colors:
  accent: "#cf7b57"
  accent-strong: "#c46c48"
  accent-dark: "#d6744a"
  accent-dark-strong: "#e8865a"
  semantic-concept: "#8a5a33"
  semantic-how: "#36628c"
  semantic-depth: "#64539f"
  semantic-example: "#3c7440"
  semantic-problem: "#ab3f35"
  semantic-tradeoff: "#8c5f12"
  light:
    background: "#fef4ec"
    surface: "#fef6f0"
    surface-sunken: "#f8e9dd"
    line: "#e9ded5"
    line-soft: "#f1e5dc"
    card-line: "#ecdcd2"
    ink: "#1d1c1b"
    ink-strong: "#0f0e0d"
    ink-muted: "#66625f"
    ink-faint: "#7a7875"
    accent-wash: "#fad4be"
    accent-ink: "#6d2615"
  dark:
    background: "#1a1817"
    surface: "#211e1c"
    surface-sunken: "#282422"
    line: "#2f2b28"
    line-soft: "#2a2624"
    card-line: "#37312e"
    ink: "#ebe4de"
    ink-strong: "#f6f1ec"
    ink-muted: "#a69d96"
    ink-faint: "#8f8680"
    accent-wash: "#4a2a1d"
    accent-ink: "#f5bd9c"
typography:
  brand:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.025em
  h1:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  h2:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.022em
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.008em
  meta:
    fontFamily: Inter
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  code:
    fontFamily: JetBrains Mono
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0em
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  full: 999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  sidebar: 276px
  rail: 360px
  header: 64px
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  step-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  packet-flow:
    duration: 1600ms
    delay: 0ms
    timingFunction: linear
---

# Design System: Net Visualized

## Overview

**Net Visualized** is an interactive educational web application for *Computer Networking: A Top-Down Approach* (Chapters 1–5). Inspired by the editorial clarity and warm architectural aesthetic of *OS Visualized*, it opens immediately into a three-column learning studio without marketing hero bloat. Warm charcoal surfaces in dark mode and warm cream-parchment surfaces in light mode establish a calm, book-like reading atmosphere while terracotta accents and crisp isometric SVG diagrams direct attention straight to how packets, protocols, and layers operate.

## Colors

The palette avoids cold sterile grays and harsh neon glows, pairing warm tactile neutrals with a single earthy terracotta interaction color and restrained semantic tints reserved strictly for step pedagogy categories (`Concept`, `How it works`, `In depth`, `Example`, `Problem`, `Trade-off`, `Recap`) and network layer encoding inside isometric diagrams.

- **Warm Charcoal (`#1a1817`) / Warm Parchment (`#fef4ec`):** Root canvas background with high readability for long study sessions.
- **Elevated Surface (`#211e1c` / `#fef6f0`) & Sunken Well (`#282422` / `#f8e9dd`):** Tonal separation for cards, code snippets, tables, and inactive step pills.
- **Terracotta Accent (`#d6744a` dark / `#cf7b57` light):** Reserved for active navigation state, primary Next/action button, active step pill, active packet beams, and progress indicators.
- **High-Contrast Ink (`#f6f1ec` / `#0f0e0d`) & Muted Ink (`#a69d96` / `#66625f`):** Exceeds WCAG AA `4.5:1` contrast across both schemes.

## Typography

Two typefaces serve distinct roles with Vietnamese diacritic perfection:

- **Inter** (UI, headings, narrative prose, tabular counts via `font-variant-numeric: tabular-nums`): Geometric-humanist clarity across weights `400`, `500`, `600`, and `700`.
- **JetBrains Mono** (IP addresses, CIDR masks, binary CRC/checksum bits, HTTP/SMTP commands, Python sockets, formulas): Crisp technical precision exclusively for protocol syntax and numeric tables.
- **Body Scale Discipline:** Consistent `14px` body prose and lists, `19px` card headings, and `12.5px` metadata/table cells; lesson `<h1>` commands `30px` architectural scale. Sentence case everywhere—no tracked-out all-caps micro-labels.

## Layout

- **Opening View:** Immediate live learning studio (`height: 100dvh` on desktop) with a compact `64px` top header (`Net Visualized` brand, 4 mode tabs `Tutorials / Playground / Exercises / Reference`, `Ctrl+K` search button, `VI/EN` language switcher, Light/Dark scheme toggle).
- **Desktop 3-Column Grid (`>= 1280px`):** `276px` left chapter accordion sidebar + `minmax(0, 1fr)` center isometric SVG stage + `360px` right explanation & learning-objectives rail, anchored by a sticky `60px` bottom step navigation bar spanning center + right columns.
- **Tablet (`900px – 1279px`):** Left sidebar converts to a native `<dialog>` slide-over navigation drawer; top mode tabs remain accessible; center stage + right rail stay side-by-side.
- **Mobile (`<= 899px`):** Stacks cleanly into single column: lesson header → responsive SVG stage (`clamp(260px, 46svh, 460px)`) → step card → objectives → sticky bottom step controls.

## Elevation & Depth

Hierarchy relies on **tonal layering and hairline `1px`–`1.5px` borders** rather than drop shadows. Isometric SVG diagrams create depth through layered translucent isometric planes (`30°` projection), subtle radial-masked diamond gridlines, and soft glow filters exclusively on active packets or highlighted nodes.

## Shapes

- **Cards & Modals:** `16px` (`--r-lg`) soft architectural rounding.
- **Interactive Controls & Step Pills:** `12px` (`--r-md`) for primary buttons and inputs; `8px` (`--r-sm`) for compact step indices and sidebar lesson items; `999px` (`--r-full`) for semantic step-kind indicator pills and progress bars.

## Motion & Micro-interaction

- **Explicit Transitions Only:** Always transition named properties (`transform`, `opacity`, `background-color`, `border-color`) over `180ms–240ms` with `cubic-bezier(0.22, 1, 0.36, 1)`. Never use `transition: all`.
- **Synchronized Stage & Narrative:** Advancing steps animates SVG entity highlight states, packet flow (`stroke-dashoffset` dash-run), and a gentle directional slide-in on the step card.
- **Accessibility:** Honor `@media (prefers-reduced-motion: reduce)` by disabling packet motion loops and sliding animations while keeping instant state visibility.

## Voice & Content Strategy

- **Bilingual Clarity (VI default / EN toggle):** Vietnamese prose is natural, direct, and textbook-accurate, keeping canonical English networking terms (`Packet switching`, `CIDR`, `DHCP`, `TCP cwnd`, `Dijkstra`, `CSMA/CD`, `ARP`) intact so students map cleanly to Kurose & Ross exams.
- **Action-First Labels:** Buttons name outcomes (`Tiếp theo`, `Bài kế tiếp`, `Chạy mô phỏng`, `Kiểm tra đáp án`).

## Components

- **Top Header Bar:** Single-line compact bar with clear brand prominence, connected mode switcher, search modal trigger (`Ctrl+K`), language toggle, and scheme toggle.
- **Chapter Accordion Sidebar:** Single-open or multi-open chapter list with per-chapter completion fraction (`2/4`) and persistent bottom progress meter (`X / 20`).
- **Isometric Stage (`svg.stage-svg`):** Vector isometric projection with grid backdrop, edge-fade CSS mask, animated links/packets, and optional floating metric badge.
- **Step Explanation Card:** Top meta row (`Bước X / Y` + semantic kind indicator), `<h2>` title, prose paragraphs, and modular content blocks (formula box, comparison table, sequence steps, protocol code/message block, callout insight/warning, stat highlight).
- **Native `<dialog>` Search Modal:** Top-layer modal with `overscroll-behavior: contain`, light-dismiss (`closedby="any"` + fallback), IME-safe Enter handling for Vietnamese typing, and instant keyboard navigation.

## Do's and Don'ts

- **Do** preserve `<meta name="color-scheme" content="light dark">` + FOUC-prevention inline script so light/dark preference renders with zero flash.
- **Do** maintain >= `4.5:1` contrast and >= `44px` tap targets on mobile navigation and step controls.
- **Don't** place a marketing hero banner in front of the learning studio.
- **Don't** stack decorative badges, fake telemetry dots, or nested card-inside-card cages.
