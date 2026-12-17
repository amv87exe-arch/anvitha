# DESIGN.md: The Line Home

## World
A night-time metro map. Anvitha's seven subjects are transit lines running from **Forlì** to **Bengaluru**. Each topic is a station, and a station lights up once she scores 8/10 or more on its quiz. The dark "midnight" ground is a deep-space sky with soft aurora glows (blue, violet, teal) and a faint star-dot grid; the header carries a seven-colour transit stripe. Tracks glow like neon, but text never uses gradients. Learning happens on bright **porcelain platforms** (panels), and each platform carries its line colour as a 6px stripe across the top.

## Colour
| Token | Value | Use |
|---|---|---|
| `--ground` / `-2` / `-3` | `#0b1a3a` / `#12244d` / `#1a3062` | Page background, chips, hover |
| `--board` | `#050e24` | Departure-board panels (countdown, stats) |
| `--porcelain` | `#f6f8fc` | Platforms (all reading and practice surfaces) |
| `--ink` / `--ink-soft` | `#0b1a3a` / `#3c4a6b` | Text on porcelain |
| `--on-ground` / `-soft` | `#e9eefb` / `#a9b6d6` | Text on midnight |
| `--led` | `#ffc340` | Departure-board numbers, timers |

**Line colours** (each also has an `-ink` shade for text, at least 4.5:1 on porcelain, and a `-tint` for soft fills):

| Line | Colour | Ink |
|---|---|---|
| Maths (M) | `#ff4b5c` | `#c81d32` |
| Kannada (ಕ) | `#ffb020` | `#9a5b00` |
| Hindi (क) | `#1fc58e` | `#0b7a55` |
| Science (S) | `#3b82f6` | `#1e40af` |
| General Knowledge (G) | `#b78af5` | `#6b21a8` |
| English (E) | `#32b9b0` | `#0f6963` |
| Social Studies / EVS (EV) | `#ee9842` | `#874708` |
| Parents | `#5b8cff` | `#2f5fd6` |

How the line colour is applied:
- `body[data-line]` sets `--line`, `--line-ink` and `--line-tint` for the current page.
- Subject classes override them locally on mixed pages (home, control room).
- Buttons use the line colour as the background with **ink** text, never white.

## Type
- **Lexend** for all UI text: readable for early readers, with wide letterforms.
- Kannada and Hindi fall back per glyph to **Baloo Tamma 2** and **Baloo 2** through the `--indic` stack.
- Headings use weights 800/700; numbers use `tabular-nums`.

## Components
- **Station strip:** a vertical route on each line page, with ring states for not visited, practising, mastered, and "here".
- **Transit map:** a seven-line SVG on a faint holo grid, with 112-unit lane spacing so labels never collide. Station names sit in dark rounded chips outlined in the line colour (gold once mastered). Each line's round badge is a link to that line and carries a "Name · Class N" tag. A row of seven line tickets above the map does the same job in HTML. The map scrolls sideways on narrow screens and auto-scrolls to the next Maths stop.
- **Quiz:**
  - A route of 10 (or 5) stops along the top.
  - Big answer buttons with number-key shortcuts.
  - A feedback strip with the worked answer.
  - At the end, a **ticket** with a stamp.
- **Games:** Tables Express, Number-line hop, Memory match and Word builder.
- **Control room:** a departure board of stats, the lines table, a tabbed syllabus map, a 16-week core plan plus a flexible subject rotation, a teaching guide, and data backup.
- **Phones (≤680px):** the nav becomes a fixed bottom tab bar. The header loses `backdrop-filter` there so `position: fixed` stays relative to the screen.

## Motion
There is one authored motion: the pulsing **"here"** ring at the next station (`arrive`). Everything else is short state feedback only: button press, the `shake` on a wrong word-builder tile, and toast fades. All of it switches off under `prefers-reduced-motion`. Don't animate layout properties.

## Rules
- Contrast is at least 4.5:1 everywhere.
- No gradient text, no eyebrow labels, and no side-stripe borders thicker than 1px.
- Grids appear only where they mean something (the base-ten hundreds block).
- The Indian number format (`1,347`) is used throughout, with a note on how it differs from the Italian `1.347`.
