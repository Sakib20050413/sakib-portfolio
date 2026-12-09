# DESIGN.md — Sakib Portfolio (Atelier Editorial)

## 1. Visual Philosophy & Positioning
- **Direction:** **Atelier Editorial** — inspired by viral, human-crafted software engineer & design-engineer portfolios (`dennissnellenberg.com`, `rauno.me`, `emilkowal.ski`, `paco.me`, Awwwards SOTD / Godly.website editorial craft).
- **Why This Beats "AI Slop":**
  - Warm print paper canvas (`#F6F5F0`) with subtle paper grain texture as the default experience, paired with an equally refined Warm Charcoal dark toggle (`#111110`).
  - Zero neon cyan/lime/purple glow gradients, zero background gridlines, zero synthetic 3D toy shapes, zero boxed card-soup, zero fake percentage meters, and zero emoji icons.
  - Real shipped work takes center stage: museum-mat framed screenshots for the top 4 flagships (`#E9E7DF`), a Dennis Snellenberg spring-damped floating cursor preview ledger for Projects 05–09, a magazine split spread for Experience & Credentials, a Swiss typographic ledger for honestly scoped Capabilities, a `⌘K` quick command palette, a slide-over editorial Case Study Sheet, and a signature deep-charcoal `#141413` closing contact stage with a magnetic terracotta `#C84B28` orb.
- **Visitor Modes:**
  - *Read & Explore Mode* on `/` (`atelier_editorial.css`).
  - *Print / ATS Mode* on `/cv/` (clean single-column white-paper résumé).
  - *Operate Mode* on hidden `/studio-7f3k/` Django Admin CMS (`/admin/` returns `404`).

## 2. Color System (WCAG 2.2 AA/AAA Verified)
### Light Mode (Default — Warm Editorial Paper)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#F6F5F0` | Warm architectural paper canvas |
| `--surface` | `#FFFFFF` | Elevated sheets, search input, command palette |
| `--mat` | `#E9E7DF` | Museum gallery framing mat around project previews |
| `--ink` | `#111110` | Primary headlines, proficient skills, primary buttons |
| `--ink-2` | `#52524D` | Editorial prose & descriptions |
| `--ink-3` | `#767670` | Monospace metadata, indices, dates, labels |
| `--accent` | `#C84B28` | Terracotta editorial highlight (live links, verified dates, contact orb) |
| `--rule` | `rgba(17, 17, 16, 0.10)` | Hairline Swiss ledger dividers |

### Dark Mode (Optional — Warm Charcoal)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#111110` | Warm charcoal ink canvas (never harsh `#000` or bluish slate) |
| `--surface` | `#191917` | Elevated sheets & command dialog |
| `--mat` | `#1E1E1B` | Gallery framing mat |
| `--ink` | `#F4F2EC` | Warm ivory headings & primary text |
| `--ink-2` | `#A8A69E` | Secondary prose |
| `--ink-3` | `#78766E` | Metadata & dates |
| `--accent` | `#E0633F` | Warm terracotta highlight for dark backgrounds |

### Signature Closing Stage (Always Deep Charcoal)
- `--dark-stage: #141413` with `--dark-ink: #F4F2EC`, `--dark-ink-2: #A6A49C`, and terracotta magnetic orb (`#C84B28`) so the contact section lands with dramatic typographic authority.

## 3. Typography & Layout Rhythm
- **Editorial Serif Accent:** `Instrument Serif` (italic emphasis on single key words in display headings).
- **Grotesque Display & Body:** `DM Sans` (`400–700`, tight `-0.04em` display tracking).
- **Technical Monospace:** `IBM Plex Mono` (`400–500`, indices `01`–`09`, live Dhaka UTC+6 clock, stack tags, dates).
- **Container:** `.wrap` (`width: min(92vw, 1380px)`) balancing generous editorial breathing room with wide visual gallery scale and `0px` horizontal overflow from `360px` mobile to `1920px` desktop.

## 4. Interactive Micro-Craft & Accessibility
- **Smooth Motion:** `Lenis` inertial scrolling, spring-damped floating cursor preview on desktop archive rows (`pointer: fine`), magnetic terracotta CTA orb, slide-over Case Study Sheet with live upvote API, and `⌘K` Quick Command Palette.
- **Smart Filtering:** Category filters auto-collapse empty gallery/archive sub-sections; capability search auto-collapses empty ledger rows.
- **Accessibility:** Full keyboard operability (`Enter`/`Space` on cards, `Esc` closes modals/drawers, `⌘K`/`Ctrl+K` opens palette), `>=44px` mobile tap targets, zero broken `<img>` elements, and full `prefers-reduced-motion: reduce` support.
