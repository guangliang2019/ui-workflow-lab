# UI Workflow Lab

A Next.js workspace for extracting reusable UI design workflows independently of a specific business domain.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- pnpm

## Getting Started

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

Start editing the app from `src/app/page.tsx`.

## shadcn/ui

Add components with:

```bash
npx shadcn@latest add <component>
```

The project uses `components.json` with `@/components`, `@/lib`, and `@/components/ui` aliases.

## UI Guidelines

See [docs/ui-technology.md](docs/ui-technology.md) for UI technology choices and development rules.
