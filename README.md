# Small business site samples

Three sample websites for invented small businesses, plus a page that links to them.

| Path | Sample |
| --- | --- |
| `/restaurant/` | Mesa Mazorca, a restaurant |
| `/barber/` | Tallow & Tine, a barber shop |
| `/landscaper/` | Marlbrook Yard Co., a landscaper |

The businesses, people, prices and addresses are made up. The forms check what you type, then tell you nothing was sent.

Built with Vite, Vue 3, TypeScript and plain CSS. Every page works in English and Spanish.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev
```

`npm run build` checks types and writes the site to `dist/`. Pushing to `main` deploys it to GitHub Pages.

## Layout

- `shared/`: banner, language toggle, form, SEO tags and base styles
- `landing/`: the page that links to the samples
- `restaurant/`, `barber/`, `landscaper/`: one folder per site

Photo and font sources are in [CREDITS.md](CREDITS.md).
