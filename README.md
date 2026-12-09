# design-system-next-ts

[![CI](https://github.com/mahimdevx/design-system-next-ts/actions/workflows/ci.yml/badge.svg)](https://github.com/mahimdevx/design-system-next-ts/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A design system for React and Next.js: accessible components, design tokens and dark mode,
built with Tailwind CSS v4 and Radix UI.

> **Status: early development.** The foundation is in place; components are being built.
> APIs will change until the first release.

## Stack

| Area      | Choice                                                                           |
| --------- | -------------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack, React Compiler), React 19                     |
| Language  | TypeScript 6, strict mode                                                        |
| Styling   | Tailwind CSS v4, tailwind-variants, OKLCH color tokens, fluid type and spacing   |
| Tooling   | pnpm, ESLint 9, Prettier (import and Tailwind class sorting)                     |
| Testing   | Vitest + Testing Library; Playwright + axe in three browsers                     |
| CI        | GitHub Actions per PR: typecheck, lint, format, unit tests, build, browser tests |

## Components

| Component                      | Use it for                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| `Button`                       | Actions. 8 variants, 6 sizes, icon-only (requires a label), `asChild` for links    |
| `Badge`                        | Short labels: status, category, count. 9 variants, pill shape, `asChild` for links |
| `Alert`                        | Page messages with icon, title, description and action. 9 variants                 |
| `Card`                         | Content surface with header, action, content and footer. 2 sizes, `asChild`        |
| `Avatar`                       | A person or brand's image with a fallback for loading and errors. 2 sizes          |
| `Calendar`                     | Pick a day, several days or a range (DayPicker). Keyboard and screen-reader ready  |
| `Breadcrumb`                   | Where the page sits: link, page, ellipsis parts; CSS separator (chevron, slash)    |
| `Tooltip`                      | Short label on hover and focus (Radix): `content` shortcut; `TooltipRoot` parts    |
| `DropdownMenu`                 | Menu of actions from a button (Radix): icons, shortcuts, checkbox/radio, submenus  |
| `Popover`                      | Rich content from a button (Radix): title and description name it, focus moves in  |
| `Dialog`                       | Modal window (Radix): traps focus, scrolls in the backdrop when tall, close button |
| `Toaster`, `toast()`           | Brief notices (sonner): `<Toaster />` once in the layout, `toast()` from anywhere  |
| `Tabs`                         | Panels shown one at a time (Radix): pill or line look, horizontal or vertical      |
| `Label`, `Input`               | Form fields: text-entry `type`s only, 4 sizes that match Button heights            |
| `Textarea`                     | Multi-line text with Input's look and sizes; grows as you type, then scrolls       |
| `Checkbox`, `Radio`, `Switch`  | Native choices (no client JS): post with forms, keyboard and labels built in       |
| `Select`                       | Native drop-down with Input's look and sizes; opens the browser's own list         |
| `Icon`                         | Lucide or custom SVG icons; decorative by default, labelled with `aria-label`      |
| `Heading`                      | Headings: `as` sets the level (h1–h6), `size` the look                             |
| `Text`                         | Running text: lead, p, small, caption, overline, label                             |
| `Link`                         | Links with typed routes; `inline` (underlined) or `subtle`                         |
| `Container`                    | Page width and fluid side padding                                                  |
| `Section`                      | Vertical spacing between page sections                                             |
| `Stack`                        | Flex layout: column or row, gap, alignment                                         |
| `Grid`                         | Grid layout: fixed `columns`, or `minItemWidth` for a self-responsive grid         |
| `ThemeProvider`, `ThemeToggle` | Light, dark and system theme                                                       |

```tsx
import { Button } from "@components/button";
import { Container } from "@components/container";
import { Grid } from "@components/grid";
import { Heading } from "@components/heading";
import { Section } from "@components/section";

<Section aria-labelledby="features">
  <Container>
    <Heading as="h2" id="features">
      Features
    </Heading>
    <Grid minItemWidth="16rem" gap="6">
      {/* 4 columns on desktop, 1 on a phone, no breakpoints */}
    </Grid>
    <Button>Get started</Button>
  </Container>
</Section>;
```

Run `pnpm dev` to see every component in light and dark mode on the showcase page (`/`).

`/demo` lists showcase pages: complete pages with dummy data (a portfolio, an esports
apparel store home page and Card examples) built
only from these components and the system's own theme, without changing the system.

## Getting started

Requirements: Node.js 24.15+ and pnpm (`npm install -g pnpm`).

```bash
git clone https://github.com/mahimdevx/design-system-next-ts.git
cd design-system-next-ts
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `pnpm dev`       | Dev server + live type checking (same terminal) |
| `pnpm build`     | Production build                                |
| `pnpm check`     | Typecheck, lint, format check, unit tests (CI)  |
| `pnpm typecheck` | Generate route types, then run `tsc`            |
| `pnpm lint`      | ESLint, zero warnings allowed                   |
| `pnpm format`    | Format everything with Prettier                 |
| `pnpm test`      | Unit tests once (`test:watch`, `test:coverage`) |
| `pnpm test:e2e`  | Browser and accessibility tests (Playwright)    |

## Project structure

```
e2e/                        # Browser tests (Playwright): accessibility, layout, theming
src/
├── app/                    # Next.js routes: the showcase (/) and demo pages (/demo)
├── components/
│   ├── button/             # One folder per component:
│   │   ├── button.tsx      #   the component
│   │   ├── button.styles.ts#   its variants (tv)
│   │   ├── button.test.tsx #   behavior tests (Vitest)
│   │   ├── button.test-d.tsx#  type tests (pnpm typecheck)
│   │   └── index.ts        #   public exports
│   └── …                   # alert, avatar, badge, breadcrumb, calendar, card, container,
│                           # checkbox, dialog, dropdown-menu, grid, heading, icon, input,
│                           # label, link, popover, radio, section, select, stack, switch,
│                           # tabs, text, textarea, theme-toggle, theme-provider, toaster,
│                           # tooltip
├── assets/
│   └── icons/              # Custom SVG icons as React components (imported per file)
├── styles/                 # Global foundations: globals.css, tokens.css, fonts.ts
└── utils/                  # cn() and the shared tv() setup
```

Imports use per-folder aliases: `@components/*`, `@assets/*`, `@styles/*`, `@utils/*`
(and `@hooks/*`, reserved for shared hooks in `src/hooks/`).
Import a component through its folder (`@components/button`), never its internal files.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community standards. Report security issues
privately as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Mahim Farhad
