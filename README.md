# CoachSync Website

Marketing website for the CoachSync mobile app, built with Astro, TypeScript, and Tailwind CSS.

Live site: [coachsync.rgsoft.org](https://coachsync.rgsoft.org)

## Pages

- `/` — Homepage with features, app previews, and download CTAs
- `/privacy/` — Privacy Policy
- `/terms/` — Terms of Use
- `/support/` — Support / Contact
- `/delete-account/` — Account deletion instructions

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

## Updating Content

- **Site config** (support email, store links): `src/data/site.ts`
- **Features & homepage copy**: `src/data/features.ts`
- **Legal pages**: `src/pages/privacy/`, `src/pages/terms/`, etc.
- **Images**: add files to `public/images/`

When App Store and Google Play links are ready, set `appStoreUrl` and `playStoreUrl` in `src/data/site.ts`.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In repository **Settings → Pages**, set source to **GitHub Actions**.
3. Push to the `main` branch — the workflow in `.github/workflows/deploy.yml` builds and deploys automatically.
4. Add a DNS **CNAME** record for your domain:
   - Host: `coachsync`
   - Target: `<your-github-username>.github.io`
5. In GitHub Pages settings, set custom domain to `coachsync.rgsoft.org`.

The `public/CNAME` file is included for custom domain support.

## Design Reference

See [design.md](design.md) for the full visual and content brief.
