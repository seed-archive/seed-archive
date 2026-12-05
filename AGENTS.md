# Seed Archive portal

The portal of https://seedarchive.gg: the domain's root, the list of games, the pages of the whole archive, and the
routing that hands `/<slug>/*` to each game's own Next.js app (Multi-Zones). How the games and the portal fit
together is `.claude/rules/architecture.md` and, with every reason behind it, `docs/architecture.md`; how to work here
is `.claude/rules/`, written by the archive's shared kit. Base branch: `dev` (`docs/releases.md`).

## Parts

| Part | What it is |
|---|---|
| `app/[lang]` | the portal's own pages, each address naming its language (D20): the home page, `release-notes`, `credits`, `privacy`, `terms`, `support`; published languages in `lib/languages.ts` |
| `app/robots.ts`, `app/sitemap.ts` | `robots.txt` of the whole domain (every section's sitemap) and the portal's own sitemap |
| `components` | the footer, the home page's Telegram banner, the legal pages' layout, the release notes list, the support page's wallets |
| `lib/telegram.ts` | the address of the author's Telegram channel, which the banner and the footer link to |
| `lib/games.ts` | the games: each released game's slug, name, zone (the deployment its section is forwarded to) and cover; games still to come |
| `lib/languages.ts`, `lib/locales.ts` | the archive's languages, the portal's published ones, its page list, and the helpers that put a language into a link |
| `lib/releaseNotes.ts` | reads `content/release-notes/<slug>.md`, one file a section, into one list, newest first |
| `next.config.ts` | redirects to the page's language and the rewrites that forward each game's section to its zone |
| `content/release-notes` | the release notes, one hand-written Markdown file a section; each game writes only its own |
| `test` | Vitest: release notes, addresses, routing, crawling (`README.md` → Checks) |
| `docs` | architecture, releases, SEO, monitoring, analytics, languages and the rest, listed in `README.md` |

## Run

```bash
npm ci
cp .env.sample .env.local   # once; fill the local Supabase key and the Google client id
npm run dev        # the portal on localhost:5001
npm run typecheck
npm test
npm run build
npm start          # the built portal on localhost:5002
```

Under the Node of `.nvmrc`. A game's section is not served locally by the portal: `/<slug>/*` is forwarded to the
zone named in `lib/games.ts`.

## Configuration

By name only; the values live in each Vercel environment.

- `NEXT_PUBLIC_BASE_URL`: the address in `robots.txt`, the sitemap and canonical links; the local port without it.
- `NO_MANS_SKY_ZONE`, `VALHEIM_ZONE`: override a game's zone; the production alias without them.
- `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`: Sentry, on production only
  (`docs/monitoring.md`).

## Gotchas

- A new game's section needs its entry in `GAMES`, a cover in `public/games/`, its slug in the Vercel routing rule
  that drops `x-robots-tag` (`docs/seo.md`), and a file in `content/release-notes`.
- Any path the portal has no page for falls back to the No Man's Sky zone, which knows the old addresses of its
  section (`next.config.ts`, `fallback`).
- The release notes accept only their own format (`lib/releaseNotes.ts`): a heading `## <day Month year>` with an
  optional `: version <n>`, an optional line, then a list. Anything else fails the build, and so does one version on
  two days.
