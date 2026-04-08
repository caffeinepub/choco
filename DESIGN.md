# Design Brief

## Direction

**Choco** — High-energy social messaging platform combining Instagram feed, WhatsApp chat, and Snapchat stories with a distinctive hot pink aesthetic.

## Tone

Playful Pop with confidence and energy — rounded shapes, vibrant gradients, smooth animations, designed to feel approachable yet modern and premium.

## Differentiation

Full-bleed pink gradient header with custom "Choco" wordmark, animated heart reactions on posts, progress-bar story viewer, and a minimalist bottom tab navigation with active hot pink highlight.

## Color Palette

| Token          | OKLCH         | Role                                   |
| -------------- | ------------- | -------------------------------------- |
| background     | 0.08 0.02 315 | Dark charcoal base (#1a0f1a equivalent) |
| foreground     | 0.92 0.01 315 | Light text on dark                     |
| card           | 0.12 0.025 315 | Card/modal backgrounds                 |
| primary        | 0.62 0.27 315 | Hot pink buttons & interactive elements |
| accent         | 0.72 0.23 332 | Brighter magenta for highlights        |
| muted          | 0.2 0.03 315  | Secondary surfaces                     |
| destructive    | 0.55 0.22 25  | Error/delete states                    |

## Typography

- **Display**: Space Grotesk — modern, geometric, tech-forward for headers and branding
- **Body**: Plus Jakarta Sans — friendly, rounded, playful for UI labels and body copy
- **Scale**: hero `text-5xl font-bold`, h2 `text-3xl font-bold`, labels `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Subtle layered shadows (shadow-subtle for cards, shadow-elevated for modals) create depth without heaviness. Dark background ensures pink elements stand out.

## Structural Zones

| Zone       | Background                | Border           | Notes                                |
| ---------- | ------------------------- | ---------------- | ------------------------------------ |
| Header     | gradient-primary          | none              | Full pink gradient bar with Choco    |
| Content    | background (alternating)  | subtle            | Cards with shadow-subtle             |
| Bottom Nav | card                      | border-top       | Active tab: accent color highlight  |

## Spacing & Rhythm

Spacious layout (md gap, lg section margins) with 12px card radii for friendly rounded corners. Micro-spacing (2–4px) on text labels maintains breathing room.

## Component Patterns

- **Buttons**: gradient-primary, rounded-lg, shadow-elevated on press
- **Cards**: bg-card, rounded-lg, shadow-subtle, border-border
- **Bottom Nav**: fixed bottom, bg-card with border-top, pill-shaped active indicator in accent

## Motion

- **Entrance**: fade-in 0.3s on page load, slide-up for modals
- **Hover**: smooth scale & opacity on buttons, brief brighten on interactive elements
- **Decorative**: heart-pulse 0.4s on like interactions, progress-fill 5s on story progress bars

## Constraints

- No gray neutrals — use pink hue throughout (H: 315–332)
- Mobile-first responsive design (320px+)
- Dark mode primary — no light mode implementation
- Maximum 2 font families (Space Grotesk + Plus Jakarta Sans)

## Signature Detail

Custom "Choco" wordmark in header using Space Grotesk with full-bleed pink gradient — acts as instant brand recognition and visual anchor.
