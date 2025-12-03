# ui-registry-light

Public shadcn/ui registry focused on a green primary palette and the Quicksand font. It is set up to be easy to consume via the shadcn CLI and via MCP resources.

## Registry URL
- Raw (hosted on GitHub): `https://raw.githubusercontent.com/4rt3miy/ui-registry-lite/main/registry/index.json`
- Local clone: `./registry/index.json`

## Use with shadcn/ui
1) `npx shadcn@latest init --registry <registry-url>`
2) `npx shadcn@latest add theme`
3) Merge `registry/theme/tailwind.config.snippet.js` into your Tailwind config and import `registry/theme/globals.css` into your global stylesheet.

## Theme details
- Primary: `#22c55e` with foreground `#052e16`
- Font: Quicksand (Google Fonts) set as the base sans stack

## MCP consumption
- `mcp/resources.json` lists the registry index and theme files as MCP resources.
- With a filesystem MCP server, point the server root at this repo; the resources will resolve as `file://` URIs from `mcp/resources.json`.
- If you mirror the repo to GitHub, you can swap the URIs to raw GitHub URLs for remote MCP clients.

## Setup prompt (for vibecoders)
Copy/paste this into your vibecoder to initialize with the theme:
```
Please initialize shadcn/ui using this registry:
https://raw.githubusercontent.com/4rt3miy/ui-registry-lite/main/registry/index.json
Then run: npx shadcn@latest add theme
Detect Tailwind version (npm ls tailwindcss). If v3: merge registry/theme/tailwind.config.v3.snippet.js into tailwind.config.* and import registry/theme/globals.css. If v4: import registry/theme/tailwind.config.v4.snippet.css in your Tailwind v4 config and import registry/theme/globals.v4.css in your global stylesheet (e.g., app/globals.css or src/index.css).
Primary color should be green (#22c55e) and the base font should be Quicksand.
```

## Additional docs
- `REGISTRY_RECOMMENDATIONS.md`: structure, metadata, and versioning recommendations (v3/v4).
- `REGISTRY_EXAMPLES/`: enhanced index metadata, Tailwind v3/v4 snippets, globals, and INSTALL template.
- `REGISTRY_QUICK_REFERENCE.md`: quick issues/priorities/migration checklist.
