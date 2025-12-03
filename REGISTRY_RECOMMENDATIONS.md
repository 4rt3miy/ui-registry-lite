# Registry Recommendations

Focus: theme-first shadcn/ui registry, consumable via CLI and MCP, with clear versioning and Tailwind v3/v4 compatibility.

## Registry structure improvements
- Keep `registry/index.json` flat, but group files under `registry/<component-or-theme>/`.
- Add `type`, `description`, `files`, `dependencies`, and `compatibility` metadata per entry.
- Provide versioned folders or tags (e.g., `v1/`) when publishing to raw GitHub to avoid breaking consumers.

## Tailwind CSS v4 compatibility
- Ship separate assets for v3 and v4 to avoid conflicts:
  - `tailwind.config.v3.snippet.js` (module/JS) and `globals.css`
  - `tailwind.config.v4.snippet.css` (using `@theme` blocks) and `globals.v4.css`
- Detect Tailwind version in install script (if provided) and pick the right files.
- For v4, prefer inline `@theme` definitions and CSS vars in `rgb` space-separated format.

## CSS variable format standardization
- Use RGB space-separated for CSS vars: `--primary: 34 197 94;`
- Use hex for `@theme` inline blocks and Tailwind theme tokens: `#22c55e`.
- Document the mapping (vars → Tailwind colors) to avoid drift.

## Documentation templates
- Add `INSTALL.md` per registry version with:
  - Version detection steps
  - Commands to add components/theme
  - Where to paste Tailwind config and global CSS
  - Troubleshooting (missing font, conflicting colors, cache issues)
- Keep a quick reference with top issues and priority actions.

## Metadata improvements
- Include `compatibility` object per entry:
  ```json
  {
    "name": "theme",
    "type": "theme",
    "compatibility": { "tailwind": ["v3", "v4"] }
  }
  ```
- Add `targets` or `install` hints describing where files should land (e.g., `app/globals.css`, `tailwind.config.*`).

## CLI integration suggestions
- Provide a tested init/add command snippet in README (ready to paste).
- If scripting installs, auto-detect Tailwind version and apply the matching snippet.
- Publish both local (`./registry/index.json`) and remote raw URLs for offline and online use.
