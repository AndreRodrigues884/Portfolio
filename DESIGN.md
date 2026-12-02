# Design system

How the portfolio looks and why. Read this before adding a page, a component or a project.

## Principles

1. **Content first.** A recruiter should know who André is, what he built and how to reach him within one screen and one scroll.
2. **Show the engineering.** Projects are explained with real code and interactive architecture maps, not just screenshots.
3. **Quiet by default.** Neutral surfaces, one brand colour, motion only where it explains something (the architecture maps) or welcomes (the hero).
4. **Readable by people and agents.** Semantic HTML, real links, and a plain-text version of everything for AI agents.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Vue 3 (`<script setup>`), Vue Router (hash history, for GitHub Pages) |
| Styling | Tailwind CSS 4 |
| Components | [shadcn-vue](https://www.shadcn-vue.com) (style `new-york`, base colour `neutral`), built on Reka UI |
| Icons | [Lucide](https://lucide.dev) (`@lucide/vue`); brand logos from Simple Icons |

shadcn-vue components are copied into `src/components/ui/` and owned by this repo. Add more with:

```bash
npx shadcn-vue@latest add <component>
```

The CLI writes `import { cn } from "cn"` in new files: change it to `from "@/lib/utils"`.

## Themes

Light is the default. A toggle in the header switches to dark; the choice is saved in `localStorage` (`theme`) and applied by an inline script in `index.html` before the first paint. Dark mode is the `.dark` class on `<html>`.

All colours are CSS variables in `src/assets/main.css`, defined once for `:root` (light) and once for `.dark`. Never hard-code a colour in a component: use a token, so both themes keep working.

### Tokens

shadcn-vue tokens (use these in new code):

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `background` | `#fafafa` | `#0a0e14` | Page |
| `foreground` | `#0a0a0a` | `#edeff4` | Main text |
| `card` | `#ffffff` | `#10151f` | Cards, panels |
| `muted` | `#f4f4f5` | `#141a26` | Subtle fills, image placeholders |
| `muted-foreground` | `#6b6b6b` | `#8b93a7` | Secondary text, labels |
| `primary` | `#171717` | `#edeff4` | Primary buttons |
| `border` | `#e5e5e5` | teal at 16% | Borders, separators |
| `ring` | `#0d9488` | `#4fd8c4` | Focus rings |

Site tokens, kept as Tailwind utilities and mapped onto the ones above:

| Utility | Maps to | Use |
| --- | --- | --- |
| `text-teal`, `bg-teal` | `--brand` (`#0f766e` / `#4fd8c4`) | The one brand colour: links, section numbers, highlights |
| `text-amber` | `--highlight` (`#b45309` / `#e8a33d`) | Project category badges, "architecture map" hints |
| `text-dim` | `--text-dim` | Body text on cards |
| `text-faint` | `muted-foreground` | Mono labels |
| `border-line-strong` | `--border-strong` | Hover borders |
| `bg-bg`, `bg-surface`, `bg-raised`, `border-line`, `text-text` | `background`, `card`, `muted`, `border`, `foreground` | Older names, same values |

Every text colour meets WCAG AA (4.5:1) on its background in both themes. The brand teal is darker in light mode for that reason.

## Typography

| Role | Font | Utility | Typical size |
| --- | --- | --- | --- |
| Display (headings, names) | Space Grotesk | `font-display` | 28 to 64px, semibold/bold |
| Body | Inter | default | 14 to 16px, `leading-relaxed` |
| Labels, code, tags | JetBrains Mono | `font-mono` | 11 to 13px |

## Layout

- The page is a single centred text column: `body` has responsive side padding (`px-4` up to `xl:px-[350px]`).
- Two things may break out of the column when they need room: the architecture maps (`.map-bleed`, up to 1240px) and the hobby cards on the About page (`.hobbies-bleed`, up to 1100px).
- Sections are separated by `py-12` to `py-16`. Radius comes from `--radius` (`0.625rem`): `rounded-md` for small parts, `rounded-xl` for cards and panels.

## Components

### From shadcn-vue (`src/components/ui`)

| Component | Where | Variants used |
| --- | --- | --- |
| `Button` | Everywhere | `default` (one primary action per area), `outline` (secondary), `ghost` (nav, back links, icon buttons); sizes `sm`, `lg`, `icon-sm` |
| `Card` | Project cards, technical highlights, education, hobbies | Default |
| `Badge` | Project category, tags, tech stack, "open to" | `outline` (category, stack), `secondary` (tags) |
| `Separator` | Footer, Off duty header | Default |

Links styled as buttons use `as-child`:

```vue
<Button as-child variant="outline">
  <router-link to="/projects">See all projects <ArrowRight /></router-link>
</Button>
```

### Site components (`src/components`)

| Component | What it does |
| --- | --- |
| `Header` | Logo, navigation and the theme toggle |
| `Footer` | "Get in touch": GitHub, LinkedIn and email buttons, plus the CV |
| `ProjectCard` | One project in a list: thumbnail, category, summary, tags, links |
| `DeviceFrame` | Browser window or phone around a project's video or screenshot. The phone stays dark in both themes, like a real device |
| `ArchitectureMap` | Interactive map of a project's architecture with animated request walkthroughs. Data lives in `src/data/*Architecture.js` |
| `BrandIcon` | GitHub and LinkedIn logos in `currentColor` |

### Patterns

- **Section header:** a mono label, then a display heading.

  ```vue
  <p class="section-label mb-2.5">// 02 — Toolbox</p>
  <h2 class="font-display text-[28px] sm:text-[36px] font-semibold text-foreground">Tech stack</h2>
  ```

- **Inline link with arrow:** `class="mono-link"` (teal, mono, underline on hover).
- **Logos on any background:** wrap them in `.icon-tile`; for dark monochrome logos in plain contexts use `dark:invert`.

## Projects

All projects live in `src/data/projects.js`. The three main ones are listed by slug in `FEATURED`:

```js
export const FEATURED = ['cv_builder', 'saldo', 'treker_app']
```

They appear on the home page and first on the Projects page; everything else appears under "More projects". To add a project, add an entry to `projects` with at least `slug`, `title`, `subtitle`, `summary`, `tags`, `image`, `background_image`, `device`, `description` and `technologies`. Optional: `demoLink`, `externalLink`, `gallery`, `decisions`, `architectureMap`.

Images go in `src/assets/img`, never in `dist/` (it is rebuilt on every build).

## AI agents

`build/agent-ready.js` runs at build time and generates, from `src/data`:

- `llms.txt`: a Markdown summary (who, contact, projects, skills), following [llmstxt.org](https://llmstxt.org)
- `llms-full.txt`: every project's description, technical highlights and stack
- JSON-LD (schema.org `Person` and the project list) and a `<noscript>` summary inside `index.html`

Because everything is generated from the same data as the pages, there is nothing to update by hand. Keep project summaries self-contained: they are read out of context.

## Accessibility

- Every interactive element is a real `button` or link, with an `aria-label` when it only has an icon.
- Images have descriptive `alt` text; decorative ones use `alt=""` and `aria-hidden`.
- Motion respects `prefers-reduced-motion`: animations and the architecture map autoplay are turned off.
- Focus is always visible (`--ring`).
