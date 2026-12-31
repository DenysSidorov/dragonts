# DragonTS

Learn the TypeScript type system by solving type challenges in the browser, with step-by-step explanations in thirteen languages.

**[Open the site](https://dragonts.vercel.app)**

> ### ⭐ Every star keeps the dragon flying
>
> DragonTS is free, open source and made in spare time. Your star helps other developers find it and shows that the community needs it. Nothing gives more energy for new challenges and explanations.
>
> **It takes one click: the Star button at the top of this page.** Thank you for climbing with us!

- 78 challenges with a solution form the climb; 112 more wait for their first one. All are checked in the browser by the TypeScript compiler
- Explanations in English, Spanish, French, Brazilian Portuguese, Hindi, Bengali, Arabic, Urdu, Ukrainian, Chinese, Russian, Korean and Japanese. Corrections to any language are welcome
- A step-by-step view of how the compiler works out your own type, hints, a comparison of solutions, a skill map, ranks and rewards, and a challenge of the day
- Progress is kept in the browser, or synced across devices after signing in with GitHub or Google

## Run it

Requires Node.js 22.18 or newer.

    npm install
    npm run dev

Accounts work locally out of the box: `npm run dev` keeps a private database in `.data/`. Delete that folder to start over. `npm run start:local` does the same for a production build.

To use your own Postgres, copy `.env.example` to `.env`, fill it in, and run `node --env-file=.env scripts/migrate.ts` once. GitHub and Google sign-in work when their two variables are set; there are no passwords and no mail server.

The dragon is a 3D model built in code (`src/lib/dragon-model.ts`), bent along its flight path in `src/lib/dragon-render.ts`. The logo is `public/logo.svg`. The mountains are drawn in `src/lib/mountain.ts`. All of it is original artwork.

The interface follows the shadcn/ui conventions on Tailwind CSS and Base UI; design tokens are at the top of `src/app/globals.css`.

## Send the first solution

Open a challenge from the "Unexplored" part of the site and solve it. The site then offers to open a pull request on GitHub with the file filled in. No access to this repository is needed: GitHub makes a fork for you. Checks run in `.github/workflows/check.yml`, a maintainer reviews, and after the merge the challenge moves onto the climb by itself.

## Add another solution

One file per person: `content/alternatives/<challenge>/<your GitHub login>.ts`, code only. The site offers this after you solve a challenge that already has a solution. Names appear on the wall of authors after the merge.

What contributions can do is limited on purpose. The site never sends anything itself. Raw HTML and `javascript:` links in explanations are dropped when pages are built, and `npm run check:content` rejects large files, hidden characters and files in the wrong place. Solutions are only type-checked, never run.

## Add or improve an explanation

Explanations live in `content/solutions/<language>/<challenge>.md`: front matter, a section with the task, then a section with the explanation. The last code block should be the full solution. One-sentence ideas for the first hint are in `src/translations/locale/hints/<language>.json`.

    npm run check:content     # structure
    npm run check:solutions   # every solution against its tests

Solutions listed in `content/known-failures.json` no longer pass the current tests. Fixing one is a good first contribution: remove it from the list in the same pull request.

Other checks: `npm test`, `npm run typecheck`, and `npm run build && npm run check:api`.

## Languages

`/` opens the language picked in the menu (cookie `dragonts_lang`, also saved in the account), then the first supported one from the browser's list, then English. Addresses with a language never redirect.

To add a language: add it to `src/lib/locales.ts` and `src/lib/seo.ts` (and to `directionOf` in `locales.ts` if it is read from right to left), then translate the interface (`src/translations/locale/<language>.ts` and `names.ts` there), `src/translations/locale/hints/<language>.json`, `content/challenges/*/statement.<language>.md` and `content/solutions/<language>/`.

Every change to a text or a feature goes into all languages in the same pull request. The compiler and `npm test` catch missing interface texts; `npm run check:content` lists challenge texts that still wait for a translation.

## Reviews

`.github/workflows/check.yml` tests every pull request with read-only access and no secrets. `scripts/check-pr.mjs` makes sure that people publish solutions only under their own name and points out changes outside `content/`. CodeRabbit (`.coderabbit.yaml`) adds comments. A maintainer always makes the decision.

## Deploy

On Vercel the `vercel-build` script updates the database and builds the site. Set the variables from `.env.example` for Production only: preview builds then run without a database and without accounts. `BETTER_AUTH_URL` is also the address used in the sitemap and in link previews.

## License

Code is [MIT](LICENSE). Explanations are CC BY 4.0. Challenges are MIT, by Anthony Fu and contributors. See [ATTRIBUTION.md](ATTRIBUTION.md).
