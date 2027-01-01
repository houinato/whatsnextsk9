# What's Next SK9

An independent Friday newsletter and website for parents and teens in Wilmslow, Handforth, Alderley Edge and Styal (SK9, Cheshire). It covers career choices, local opportunities, and safe, practical use of AI for study and careers.

The site is a Next.js app. It is meant to deploy on Vercel with no extra configuration. A new issue is one Markdown file.

What's Next SK9 is not affiliated with Wilmslow High School, Cheshire East Council, or any college, university or employer, and it is not official careers advice.

## Develop locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

The build succeeds when `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` are missing. The sign-up form then shows a friendly message and stores nothing.

## Publish an issue

Publish an issue by committing **one** Markdown file. Do not edit any other file. The home page, `/issues`, the issue page, the sitemap, the RSS feed (`/feed.xml`) and `/llms.txt` all pick the file up on the next build.

Until that folder has an issue file, the home page and `/issues` show: "The first issue goes out on Friday 4 December 2026."

### Path and filename

```text
content/issues/YYYY-MM-DD.md
```

- `YYYY-MM-DD` is the date the issue goes out. The first issue is Friday 4 December 2026, so its file is `content/issues/2026-12-04.md`.
- Use the date only. Do not add a slug or any other words to the filename.
- The filename date and the frontmatter `date` must be the same day.
- The public page is `/issues/YYYY-MM-DD` (for example `/issues/2026-12-04`).
- One file per issue. The archive lists them newest first.

### Frontmatter

Start the file with this frontmatter. Use these field names. Quote `title`, `date` and `preview`. Leave `number` as an integer.

```yaml
---
title: "What's Next SK9 — 4 December 2026"
date: "2026-12-04"
number: 1
preview: "One or two sentences. This is the preview on the home page, the archive and the RSS feed."
---
```

| Field | Required | What to put |
| --- | --- | --- |
| `title` | Yes | The issue title. This is also the email subject line. |
| `date` | Yes | The issue date as `YYYY-MM-DD`. Quote it so it stays a string. It must match the filename. |
| `number` | Yes | The issue number, a positive integer. `1` is the first issue. Do not reuse a number. |
| `preview` | Yes | A short preview for the home page, the archive, search results and the RSS description. |

### Body

Write the issue in Markdown under the frontmatter.

- Do not repeat the title or the date at the top. The page already shows the title, the issue number, the date, and a note that the details were checked on that date and should be confirmed on the official pages.
- Use `##` for sections and `###` for individual items. Up to five `###` headings are shown as highlights on the home page.
- Keep the links readers should follow. Use full `https://` URLs.
- Do not put logos of schools, colleges, councils or employers in an issue.

Commit that file. No other change is required.

## Environment variables

Copy `.env.example` to `.env.local` for local work. On Vercel, add the same names in the project settings. Do not commit real keys.

| Name | Required to take sign-ups | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Resend API key. Used only to store a contact. The site does not send email. |
| `RESEND_AUDIENCE_ID` | Yes | The Resend **segment** id for the newsletter list. Resend renamed audiences to segments. Create a segment in the Resend dashboard and paste its id here. |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL, with no trailing slash, for canonical links, Open Graph, the sitemap, RSS and `/llms.txt`. Defaults to `https://whatsnextsk9.co.uk`. Set the real domain before sharing the site. |

If either Resend variable is missing or empty, `POST /api/subscribe` returns a friendly “sign-up isn’t open yet” message and does not call Resend.

The form asks for an email, an optional first name, and an explicit consent tick. A hidden honeypot field catches simple bots. People can unsubscribe later; see the privacy page.

The privacy notice names Frederic Houinato as the data controller. Contact and privacy requests go to houinato@gmail.com. The site does not publish a postal address or a phone number.

## Pages

- `/` — pitch, sign-up, latest issue, what arrives each Friday
- `/issues` — archive
- `/issues/YYYY-MM-DD` — one issue, for example `/issues/2026-12-04`
- `/directory` — searchable local business directory for Wilmslow and SK9
- `/directory/[category]` — one directory category, for example `/directory/food-and-drink`
- `/directory/business/[slug]` — one business listing
- `/groups` — guide to local Facebook groups
- `/apprenticeships` — local employers offering apprenticeships and/or work experience
- `/apprenticeships/work-experience` — work experience listings
- `/apprenticeships/[slug]` — one employer, provider or scheme
- `/careers-quiz` — careers-match quiz for young people
- `/about` — what the project is
- `/privacy` — UK GDPR and PECR notice
- `/feed.xml` — RSS
- `/llms.txt` — short summary for AI tools
- `/sitemap.xml` and `/robots.txt`

## Deploy

Push the repository to GitHub and import it in Vercel. The framework is detected as Next.js. Leave the build command as `npm run build`. Add the environment variables above, then deploy. No `vercel.json` is required.

Set `NEXT_PUBLIC_SITE_URL` to the production domain and redeploy so the sitemap and feed use that address.
