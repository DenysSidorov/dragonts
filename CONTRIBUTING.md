# Contributing to DragonTS

Thank you for helping! You can [send a solution](#send-a-solution) without installing anything. For the rest, see [Run the site](#run-the-site).

Solutions and texts are published under CC BY 4.0, site code under MIT.

## Send a solution

**The first one for a challenge.** Open a challenge from the "Unexplored" part of the site and solve it. The site then offers to open a pull request on GitHub with the file filled in. No access to this repository is needed: GitHub makes a fork for you. After review and merge, the challenge moves onto the climb by itself.

**Another one.** The site offers the same after you solve a challenge that already has a solution. It adds one file per person, code only: `content/alternatives/<challenge>/<your GitHub login>.ts`. Names appear on the wall of authors after the merge.

## Add or improve an explanation

Explanations live in `content/solutions/<language>/<challenge>.md`: front matter, a section with the task, then a section with the explanation. The last code block should be the full solution. One-sentence ideas for the first hint are in `src/translations/locale/hints/<language>.json`.

Solutions listed in `content/known-failures.json` no longer pass the current tests. Fixing one is a good first contribution: remove it from the list in the same pull request.

## Run the site

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

Accounts work locally out of the box: `npm run dev` keeps a private database in `.data/`. Delete that folder to start over. `npm run start:local` does the same for a production build.

To use your own Postgres, copy `.env.example` to `.env`, fill it in, and run `node --env-file=.env scripts/migrate.ts` once. GitHub and Google sign-in work when their two variables are set; there are no passwords and no mail server.

## Check your changes

```bash
npm run check:content     # structure of the content
npm run check:solutions   # every solution against its tests
npm test
npm run typecheck
npm run build && npm run check:api
```

## Languages

Every change to a text or a feature goes into all languages in the same pull request. The compiler and `npm test` catch missing interface texts; `npm run check:content` lists challenge texts that still wait for a translation. If you cannot translate something, say so in the pull request.

To add a language:

1. Add it to `src/lib/locales.ts` and `src/lib/seo.ts`, and to `directionOf` in `locales.ts` if it is read from right to left.
2. Translate the interface: `src/translations/locale/<language>.ts`, `names.ts` there, and `hints/<language>.json`.
3. Translate `content/challenges/*/statement.<language>.md` and `content/solutions/<language>/`.

`/` opens the language picked in the menu (cookie `dragonts_lang`, also saved in the account), then the first supported one from the browser's list, then English. Addresses with a language never redirect.

## Design

The interface follows the shadcn/ui conventions on Tailwind CSS and Base UI; design tokens are at the top of `src/app/globals.css`.

The dragon is a 3D model built in code (`src/lib/dragon-model.ts`), bent along its flight path in `src/lib/dragon-render.ts`. The mountains are drawn in `src/lib/mountain.ts`. The logo is `public/logo.svg`. All of it is original artwork.

## How pull requests are reviewed

`.github/workflows/check.yml` tests every pull request with read-only access and no secrets. `scripts/check-pr.mjs` makes sure that people publish solutions only under their own name and points out changes outside `content/`. A maintainer always makes the decision.

What contributions can do is limited on purpose. The site never sends anything itself. Raw HTML and `javascript:` links in explanations are dropped when pages are built, and `npm run check:content` rejects large files, hidden characters and files in the wrong place. Solutions are only type-checked, never run.

## Deploy

On Vercel the `vercel-build` script updates the database and builds the site. Set the variables from `.env.example` for Production only: preview builds then run without a database and without accounts. `BETTER_AUTH_URL` is also the address used in the sitemap and in link previews.
