# Installation Guide (Template)

This template guides installing the theme for Tailwind v3 and v4. Replace paths as needed.

## 1) Detect Tailwind version
- Check package.json: `npm ls tailwindcss` or `pnpm ls tailwindcss`.
- If version starts with `3.x`, follow v3; if `4.x`, follow v4.

## 2) Add registry and theme
```bash
npx shadcn@latest init --registry https://raw.githubusercontent.com/4rt3miy/ui-registry-lite/main/registry/index.json
npx shadcn@latest add theme
```

## 3) Apply Tailwind config
- v3: merge `theme/tailwind.config.v3.snippet.js` into `tailwind.config.js|ts`.
- v4: add `REGISTRY_EXAMPLES/tailwind.config.v4.snippet.css` to your Tailwind v4 config (CSS form or inline `@theme`).

## 4) Apply global CSS
- v3: append `theme/globals.css` to your global stylesheet (e.g., `app/globals.css`).
- v4: append `REGISTRY_EXAMPLES/globals.v4.css` to your global stylesheet.

## 5) Verify
- Ensure primary color is `#22c55e` and foreground `#052e16`.
- Ensure base font is Quicksand.
- Run `npm run dev` and confirm UI uses the new theme.

## 6) Troubleshooting
- If colors unchanged, clear `.next/cache` or your bundler cache.
- If font missing, confirm the Google Fonts import is present and CSP allows it.
- If using Tailwind v4, ensure `@theme` block is loaded by your config entry point.
