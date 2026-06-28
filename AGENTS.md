<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## UI implementation rules

- Follow `docs/ui-technology.md` for UI technology decisions.
- Use Tailwind CSS as the default styling method.
- Do not create component-specific CSS files. Keep CSS limited to Tailwind entrypoints, theme variables, and necessary global base styles.
- Before hand-building a new interactive component, check whether shadcn/ui already provides an appropriate component.
- Prefer shadcn/ui components and semantic theme tokens over one-off styles.
