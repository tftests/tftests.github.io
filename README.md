# tftests.github.io

Next.js-Teststand für die private TFSystem-Hauptseite.

## Scope

- `create-next-app`-Baseline mit Next.js App Router und TypeScript.
- Lokale LAN-Entwicklung vor jeder weiteren Veröffentlichung.
- Gitea und GitHub Pages dienen als Repository-/Preview-Stufen.
- Inhalte, Logo, Claims, rechtliche Angaben und externe Links bleiben vorläufig.

## Commands

```bash
npm run dev
npm run lint
npm run build
```

## Current structure

- `src/app/page.tsx` — TFSystem landing page
- `src/app/layout.tsx` — metadata and German document shell
- `src/app/globals.css` — visual direction based on the TFSystem logo draft
