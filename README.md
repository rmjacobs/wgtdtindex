# WGTDT Index

A listener-made hub for what the [We Get To Do This](https://www.wgtdt.com/) community builds and shares: sites and apps, AI prompts, projects, listener businesses, and meetups.

Made by a listener. Not affiliated with or run by We Get To Do This.

The site is static and hosted on GitHub Pages at [wgtdtindex.com](https://wgtdtindex.com).

## What belongs here

An item belongs if it is plugged in the show’s donation or supporter section, or if Adam or Jimmy say a listener or producer built or shared it.

News clips, general books, other people’s podcasts, organizations, host projects, and Scripture links stay out unless they meet that rule.

## Data

`src/data/community.json` is the single source of truth. `src/data/community.schema.json` validates it.

Each linked item has:

- `id`, a stable slug of lowercase letters, numbers, and hyphens
- `title`, `url`, `description`. A working `url` may be an `http`/`https` page, or a `mailto:` address when the only public contact is email.
- `type`: `Site/App`, `Prompt`, `Project`, `Listener Business`, or `Community/Meetup`
- `creator`
- `first_episode`, or `null` when the item was not named on air
- `source`, the show-notes post, or `null` when no post exists
- `url_check` when a link has been checked
- prompt fields when the item is a prompt: `prompt_text`, and `prompt_file_url` or `prompt_page` when an original is known

The site and its exports (`/index.json`, `/llms.txt`, `/llms-full.txt`, `/feed.xml`) publish only items with a working link, including `mailto:` contacts. `unlinked_mentions` is optional and keeps research notes on things the show named when no link is known. Those entries, and any item whose `url_check.result` is `error`, stay hidden. To publish one, put it in `items` with a working `url` and update or remove its `url_check`.

## How to add an item

1. Open `src/data/community.json`.
2. Add one object with a working `url` to `items`.
3. Give it a unique `id`. Do not change an existing `id`; prompt pages use it.
4. Set `type` to one of the five types above.
5. If it is a prompt, paste the full text into `prompt_text`.
6. Set `total_items` to the number of objects in `items`.
7. Run `npm run validate`.

Keep one entry per item. A later weekly pass can propose new objects in the same shape.

The Last updated date on the site and in the exports follows the latest commit that changed `src/data/community.json`. You do not need to edit `generated` or `src/lib/site.ts` when you add an item. `generated` is a fallback if git history is unavailable at build time.

The site invites listeners to send in items at [wgtdtindex.com/submit/](https://wgtdtindex.com/submit/). The Suggest a link button opens an email with the subject `WGTDT Index suggestion: <title>` and fields for the title, URL, creator, what it is, and the episode where it was mentioned, if known. The address is assembled in the browser so it is not published as plain text.

The same suggestion can also be filed with the GitHub issue template [`suggest-a-link.yml`](https://github.com/rmjacobs/wgtdtindex/issues/new?template=suggest-a-link.yml).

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
- `/prompts/<id>.txt` for each prompt

## Deploy

The workflow in `.github/workflows/pages.yml` builds the site and deploys it with `actions/deploy-pages` on every push to `main`. It can also be started by hand (`workflow_dispatch`). The checkout step fetches full git history so the build can set Last updated from the latest catalog commit.

The repository’s Pages settings use GitHub Actions as the source and `wgtdtindex.com` as the custom domain. The domain’s DNS is managed in Cloudflare and points at GitHub Pages.

## Local notes

- Light mode is the default. The theme toggle follows `prefers-color-scheme` until a choice is saved.
- There are no tracking scripts.
- [GetToNation](https://gettonation.com/) is a companion listener site. This site’s job is the community hub.
