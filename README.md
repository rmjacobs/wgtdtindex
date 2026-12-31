# WGTDT Index

A listener-made index of links, books, tools, community projects, and AI prompts mentioned on [We Get To Do This](https://www.wgtdt.com/) with Adam Curry and Pastor Jimmy Pruitt.

Made by a listener. Not affiliated with or run by We Get To Do This.

The site is static. It is meant for GitHub Pages at [wgtdtindex.com](https://wgtdtindex.com). It is not published yet.

## Data

`src/data/resources.json` is the single source of truth. `src/data/resources.schema.json` validates it.

Each linked entry has:

- `title`, `url`, `description`
- `category` (the research category) and `display_category` / `category_slug` (the site category)
- `episodes` with episode number, post title, and date
- `sources` pointing back to the show notes
- `mentioned_or_created_by`
- `slug`, the stable permalink key
- `updated`
- prompt fields when the entry is a prompt: `prompt_slug`, `prompt_file`, `prompt_local`, `prompt_text`, `prompt_summary`, `prompt_pages`

`unlinked_mentions` holds things the show named when no URL was found. They render in the index and are marked as named without a link.

Prompt text lives in `src/data/prompts/`. The gratitude journal prompt is also stored as `prompt_text` in the JSON, because it was printed in the show notes.

Research categories map onto the site like this:

| Research category | Site category |
|---|---|
| Prompts | Prompts |
| Community Projects | Community Projects |
| Bible & Prayer Tools | Bible & Prayer Tools |
| Scripture links | Bible & Prayer Tools |
| Books | Books |
| Podcasts & Shows | Podcasts & Shows |
| Organizations & Ministries | Organizations & Ministries |
| Supporter & Listener Businesses | Supporter & Listener Businesses |
| Meetups & Community | Meetups & Community |
| From the Hosts | From the Hosts |
| Articles, Videos & Clips | News & Clips |

## Add or edit an entry

1. Edit `src/data/resources.json`.
2. Give a new entry a unique `slug` of lowercase letters, numbers, and hyphens. Do not change an existing slug; that is the permalink.
3. Set `display_category` and `category_slug` to one of the site categories above.
4. If the entry is a prompt with a text file, put the file in `src/data/prompts/` and set `prompt_slug` and `prompt_local`.
5. Update `generated` and, if the public count changes, `total_resources`. The validator currently expects 98 linked entries.
6. Run `npm run validate`.

## Build

```bash
npm install
npm run validate
npm run build
npm run preview
```

`npm run build` validates the JSON, then writes the static site to `dist/`.

Useful generated files:

- `/llms.txt` and `/llms-full.txt`
- `/index.json`
- `/sitemap.xml`
- `/robots.txt`
- `/feed.xml`
- `/prompts/<slug>.txt` for prompts whose text is in the dataset

## Deploy later

The workflow in `.github/workflows/pages.yml` builds the site and deploys it with `actions/deploy-pages`. It runs only when started by hand (`workflow_dispatch`).

When you are ready to publish:

1. Put this repository on GitHub.
2. In the repository settings, set Pages to GitHub Actions, and set the custom domain to `wgtdtindex.com`.
3. Keep the `CNAME` file. It contains `wgtdtindex.com`.
4. Run the “Deploy to GitHub Pages” workflow by hand.
5. Point the domain’s DNS at GitHub Pages.

Do not turn on automatic deploys until the design is approved.

## Local notes

- Light mode is the default. The theme toggle follows `prefers-color-scheme` until a choice is saved.
- There are no tracking scripts.
- [GetToNation’s shelf](https://gettonation.com/shelf/) is a companion list. Overlap is fine. This site’s job is the index.
