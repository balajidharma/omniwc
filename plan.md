# Implementation Plan: `omniwc` (`@omniwc/progress`)

## Goal Description
Create a standalone, zero-dependency, open-source Web Component library at `https://github.com/balajidharma/omniwc`, starting with **`@omniwc/progress`** (MUI-style `Top`, `Linear`, and `Circular` progress Web Components + `nprogress`-compatible API + optional `./next` App Router adapter), structured as a pnpm monorepo so additional `@omniwc/*` UI components can be added later.

---

## Repository Structure (`omniwc`)

```text
omniwc/
├── .github/
│   └── workflows/
│       ├── ci.yml                # Typecheck, test, build on PR/push
│       └── publish.yml           # Changesets / npm publish workflow
├── .changeset/
│   └── config.json               # Changesets config for @omniwc/*
├── packages/
│   └── progress/                 # @omniwc/progress
│       ├── src/
│       │   ├── index.ts          # Exports & auto-registers <omni-progress>, <omni-linear>, <omni-circular>
│       │   ├── controller.ts     # NProgress-compatible API (start, done, set, inc, configure)
│       │   ├── top-element.ts    # <omni-progress> (fixed top loader + auto-links/auto-fetch)
│       │   ├── linear-element.ts # <omni-linear> (determinate, indeterminate, buffer, label slot)
│       │   ├── circular-element.ts # <omni-circular> (SVG determinate, indeterminate, label slot)
│       │   └── next.tsx          # Optional ./next App Router <ProgressProvider>
│       ├── tests/
│       │   └── progress.test.ts  # Vitest + happy-dom unit tests
│       ├── package.json          # Zero runtime deps; exports: ".", "./linear", "./circular", "./next"
│       ├── tsconfig.json
│       └── tsup.config.ts        # ESM + CJS + .d.ts + IIFE/CDN bundle
├── demo/
│   └── index.html                # Interactive playground for Top, Linear, Circular & Buffer modes
├── package.json
├── pnpm-workspace.yaml
├── LICENSE                       # MIT
└── README.md
```

---

## Key Features of `@omniwc/progress`

1. **`<omni-progress>` (Top Route/Page Loader)**:
   - GPU-composited `transform: scaleX()` inside Shadow DOM (no layout reflow, no CSS import).
   - Concurrent `start()` / `done()` ref-counting, configurable `delay` (prevents flash on fast loads), `auto-links`, and `indeterminate` mode.
   - CSS variables: `--progress-color`, `--progress-height`, `--progress-z-index`, `--progress-speed`.
2. **`<omni-linear>` (Inline Linear Bar)**:
   - Supports `determinate` (`value`), `indeterminate`, `buffer` (`value` + `buffer`), `height`, `radius`, and a label `<slot>`.
3. **`<omni-circular>` (Inline SVG Ring)**:
   - Supports `determinate` (`value`), `indeterminate` (Material-style arc sweep), `size`, `thickness`, and centered `<slot>` for percentage labels.
4. **Optional `./next` Export**:
   - `<ProgressProvider>` for Next.js App Router (`usePathname` + `useSearchParams` + internal `<a>` click & `popstate` interception).

---

## Verification Plan

### Automated Tests
```bash
pnpm install
pnpm test        # Vitest + happy-dom unit tests
pnpm typecheck   # tsc --noEmit
pnpm build       # tsup ESM/CJS/IIFE + .d.ts
```

### Manual Verification
1. Open `demo/index.html` in a browser to test `<omni-progress>`, `<omni-linear>`, and `<omni-circular>` across all modes.
2. Push to `https://github.com/balajidharma/omniwc`.
