# Theme Installation (Tailwind v3 and v4)

## 1) Detect Tailwind version
- Run `npm ls tailwindcss` (or `pnpm/yarn` equivalent).
- If the version starts with `3.` → follow v3 steps. If `4.` → follow v4 steps.

## 2) Initialize shadcn/ui with this registry
```bash
npx shadcn@latest init --registry https://raw.githubusercontent.com/4rt3miy/ui-registry-lite/main/registry/index.json
npx shadcn@latest add theme
```

## 3) Apply Tailwind config
- **Tailwind v3**: Merge `theme/tailwind.config.v3.snippet.js` into `tailwind.config.js|ts|mjs` under `theme.extend`.
- **Tailwind v4**: Import or inline `theme/tailwind.config.v4.snippet.css` in your Tailwind v4 config entry (CSS).

## 4) Apply global CSS
- **Tailwind v3**: Append `theme/globals.css` to your global stylesheet (e.g., `app/globals.css` or `src/index.css`).
- **Tailwind v4**: Append `theme/globals.v4.css` to your global stylesheet.

## 5) Verify
- Primary color: `#22c55e` with foreground `#052e16`.
- Base font: Quicksand (loaded from Google Fonts).
- If unchanged, clear your framework/bundler cache and restart dev server.

## 6) Troubleshooting
- Font not applied: confirm the `@import` for Google Fonts is present and CSP allows it.
- Colors not applied: ensure the correct version snippet (v3 vs v4) was used and cached CSS is cleared.
- Tailwind v4: ensure your config entry processes the `@theme` block (import it in the v4 config pipeline).
