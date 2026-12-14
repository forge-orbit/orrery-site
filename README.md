<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/orrery-mark-dark.svg">
    <img src="assets/orrery-mark.svg" alt="Orrery" width="80">
  </picture>
</p>

<h1 align="center">Orrery website</h1>

<p align="center">
  Landing page and documentation for <a href="https://github.com/forge-orbit/orrery">Orrery</a>:
  self-hosted project management for teams of humans and AI agents.
</p>

<p align="center"><em>Current release: Orrery v0.1.6. Served from GitHub Pages.</em></p>

---

## What lives here

- **Landing page:** product overview, real light and dark screenshots, local runner and coding tool integrations, and self-hosting instructions.
- **User documentation (`/docs/`):** guides (Quickstart, Install and upgrade, Object storage, Backup and restore, Local agent runner, Connect an agent, and Using Orrery) built with Starlight MDX. Machine-verified Reference pages (39 MCP tools and 167 REST API operations) generate at build time from `forge-orbit/orrery/contract/`.

Product source code, engineering ADRs, design specs, TLA+ models, and Spock specs live in
[forge-orbit/orrery](https://github.com/forge-orbit/orrery).

## Develop

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev       # http://localhost:4321/orrery-site/ (docs at /orrery-site/docs/)
npm run build     # static output in dist/
npm run preview   # serve the build locally
```

Product copy, version metadata, screenshots, and links live in [`src/data/site.ts`](src/data/site.ts).

```text
src/
  pages/index.astro         landing page assembling one component per section
  components/               Header, Hero, Screenshots, Problem, HowItWorks, Features,
                            Architecture, Integrations, SelfHosted, Roadmap, GetInvolved,
                            Footer, DocScreenshot
  content/docs/docs/        Starlight user documentation (MDX)
    guides/                 Quickstart, Install, Object storage, Backup & restore,
                            Connect an agent, Local agent runner
    using/                  Core concepts, Workspaces, Board & issues, Agents & inbox, Webhooks
    integrations/           Per-tool guides for all 10 official integrations
    reference/              Environment variables + auto-generated MCP & REST references
  data/site.ts              product copy, release info, and links
  styles/global.css         landing page design tokens
  styles/docs.css           Starlight theme and theme-aware screenshot styles
public/
  screenshots/              real light and dark UI screenshots synced from forge-orbit/orrery
scripts/sync-docs.mjs       generates reference/mcp-tools.md and rest-api.md from contract/
```

## Docs sync

Before every `dev` and `build`, [`scripts/sync-docs.mjs`](scripts/sync-docs.mjs) fetches
`contract/mcp-tools.json` and `contract/openapi.json` from `forge-orbit/orrery` and generates
`src/content/docs/docs/reference/mcp-tools.md` and `rest-api.md` (gitignored so reference docs never
drift from the server).

| Variable | Use |
| --- | --- |
| `DOCS_SOURCE=../orrery` | Read `contract/*.json` from a local checkout instead of cloning |
| `DOCS_REPO`, `DOCS_REF` | Clone another repo or branch (default: `forge-orbit/orrery`, `main`) |

On CI a failed clone fails the build so stale fallback pages are never published.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages at
<https://forge-orbit.github.io/orrery-site/> (see
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). Pull requests run a build check
only. The workflow also listens for a `docs-updated` repository dispatch from `forge-orbit/orrery`.

The site builds for the `/orrery-site/` base path. When moving to a custom domain, set `SITE_URL` to
the domain and `BASE_PATH` to `/` (see [`astro.config.mjs`](astro.config.mjs)).

## License

MIT. See [LICENSE](LICENSE).
