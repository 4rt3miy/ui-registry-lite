# Theme: Green + Quicksand

This entry provides Tailwind and CSS snippets to set a green primary palette and the Quicksand font.

## How to apply
1) Merge `tailwind.config.snippet.js` into your Tailwind config (or spread the `theme.extend` block).
2) Add `globals.css` contents to your global stylesheet (or import it directly).
3) Run `npx shadcn@latest add theme` pointing to the registry index.

## Expected tokens
- Tailwind `primary` color: `#22c55e` with `foreground` `#052e16`.
- Base font: `Quicksand`, falling back to system sans.
