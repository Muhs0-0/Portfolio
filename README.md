# Muhsin Hassan — Portfolio

Personal site of Muhsin Hassan: co-founder and CEO of QAF and CTO of Ubora AI, Amaan Solution and COVA Connect.

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and React Router. Deployed on Vercel.

## Pages

| Route        | What's on it                                           |
| ------------ | ------------------------------------------------------ |
| `/`          | Intro, companies, selected client work, services       |
| `/ventures`  | The four companies and my role at each                 |
| `/projects`  | Client websites and platforms, with live links         |
| `/about`     | Bio, roles, how I work, skills                          |
| `/contact`   | Email and social links                                  |

## Editing content

Almost everything lives in plain data files, so most updates don't touch components:

- `src/config/site.ts`: name, headline, email and social links
- `src/data/ventures.ts`: companies, roles, status and links
- `src/data/work.ts`: client projects. Copy an entry to add one; `featured: true` shows it on the home page (first 4). Screenshots are optional.
- `src/data/skills.ts`, `src/data/improving.ts`, `src/data/services.ts`

Images live in `public/`: the portrait (`me.webp`), company logos (`logos/`), project screenshots (`work/`, 1200×750) and the social preview card (`og-image.jpg`, 1200×630). Original, full-size images are kept in `src/assets/` and aren't shipped.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
```

`vercel.json` rewrites every path to `index.html`, so routes like `/projects` work on refresh.
