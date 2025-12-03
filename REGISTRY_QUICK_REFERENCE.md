# Registry Quick Reference

- Key issues: mixed Tailwind versions, inconsistent CSS vars, unclear install steps.
- Critical recommendations: separate v3/v4 assets; standardize CSS vars as RGB (e.g., `--primary: 34 197 94;`); use hex in `@theme` blocks (`#22c55e`).
- Migration checklist:
  - Detect Tailwind version.
  - Use matching config snippet (v3 vs v4).
  - Apply global CSS (v3 vs v4).
  - Verify primary color and font.
- Priority order: 1) version-specific files, 2) docs/INSTALL, 3) metadata compatibility, 4) automation scripts.
- Top 5 recommendations: versioned configs; RGB CSS vars; hex in @theme; add INSTALL.md with detection/troubleshooting; include compatibility metadata in registry entries.
