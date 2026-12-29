# SIGNAL / SYSTEMS — Master Design System

**Project:** Mrinmoy Mukherjee — Developer Portfolio  
**Direction:** Dark Mode (OLED) Engineering Editorial, Terminal & Systems Aesthetics  
**Sources:** `ui-ux-pro-max` Dark Mode (OLED) guidance + explicit user brand tokens (override default slate palette).

## Color Tokens

| Token | Hex | Role |
|---|---|---|
| `--bg-primary` | `#090B10` | Primary canvas background |
| `--bg-secondary` | `#10141C` | Alternating section & header/footer surface |
| `--bg-card` | `#151B25` | Card, panel, editor & terminal surface |
| `--border` | `#252D3A` | Subtle structural borders & hairline dividers |
| `--text-primary` | `#F4F6FA` | Primary headings & high-contrast body text |
| `--text-secondary` | `#9AA5B5` | Secondary prose, metadata, muted labels |
| `--accent-blue` | `#69A7FF` | Primary interactive accent, active nav, links |
| `--accent-cyan` | `#64D8D0` | Secondary data/system accent, highlights |
| `--accent-green` | `#8BE09A` | Terminal prompt, status indicators, CLI accents |

## Contrast Verification (Dark Mode)

- `#F4F6FA` on `#090B10`: ~18.1:1 (AAA)
- `#F4F6FA` on `#151B25`: ~15.8:1 (AAA)
- `#9AA5B5` on `#090B10`: ~7.8:1 (AAA)
- `#9AA5B5` on `#151B25`: ~6.4:1 (AA+)
- `#69A7FF` on `#090B10`: ~7.8:1 (AAA)
- `#64D8D0` on `#090B10`: ~11.6:1 (AAA)
- `#8BE09A` on `#090B10`: ~12.4:1 (AAA)

## Typography

- **Headings:** `Space Grotesk` (500, 600, 700) — tight tracking, crisp geometric authority
- **Body:** `Inter` (400, 500, 600) — high readability, relaxed measure (`max-w-[65ch]`)
- **Technical / Code / Terminal:** `JetBrains Mono` (400, 500, 600) — section kickers, CLI, code snippets, metadata

## Layout & Spacing

- Max container width: `1200px` (`max-w-7xl` with generous horizontal padding)
- Sticky top bar height: `72px` with `scroll-padding-top: 84px` (WCAG 2.2 Focus Not Obscured)
- Section rhythm: `py-24 md:py-32`
- Subtle hairlines and crisp `rounded-xl` / `rounded-2xl` panels; minimal shadow/glow, zero excessive neon or glassmorphism

## Motion Principles

- Respect `prefers-reduced-motion` globally via CSS and `<MotionConfig reducedMotion="user">`
- Subtle scroll reveals (`opacity: 0 -> 1`, `y: 14 -> 0`, `0.4s`, `viewport={{ once: true, amount: "some" }}`)
- Crisp hover transitions (`150–250ms`)
- Mouse-responsive hero workspace tilt + gentle scroll-linked parallax on desktop only

## Iconography

- Vector SVG icons via `lucide-react` (consistent stroke weight)
- Custom official vector marks for GitHub, LinkedIn, and LeetCode
- Zero emojis as structural UI icons
