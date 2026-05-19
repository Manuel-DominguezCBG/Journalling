# Briefing for Claude — Cuaderno HSST blog

> This file is the handoff context for any Claude agent (e.g. Claude Code in VS Code) picking up work on this project. Read it before doing anything else. The user is Manuel; address him in **Spanish**, but the blog content is bilingual (ES/EN).

---

## What this project is

A small static blog where Manuel — under the pseudonym **Little Shrimp** — narrates good and bad experiences from his HSST training (Higher Specialist Scientist Training, the UK NHS clinical-science training programme). Bilingual ES/EN. Semi-anonymous: people who already know him should still recognise him; strangers must not be able to identify him.

It's pure static HTML/CSS/JS — no build step, no framework. Designed to deploy free to **GitHub + Netlify**.

## The user

- Name: **Manuel**. Talk to him in Spanish.
- Not a developer by trade. Lean toward clear, low-jargon explanations.
- Bilingual (ES + EN). Blog content uses both languages via a JS-based language toggle.
- Has been working with a previous Claude session that produced everything currently in the repo. Continue from there — don't rebuild.

## Architecture you must preserve

Three layers, designed so Manuel can share an individual post link **without revealing the rest of his archive**:

```
PUBLIC, indexable in Google:
  /                              ← welcome landing page. NO post list.
  /posts/welcome.html            ← individual posts, self-contained.
                                   No nav/links to other posts.
                                   Back link goes to /  (which lists nothing).

PRIVATE, only Manuel knows the URL:
  /diary-7715e0e6bc62/           ← full listing of every post.
                                   Has meta robots noindex.
                                   Blocked in robots.txt.
                                   Must NEVER be linked from public pages.
```

**Hard rules to never break:**
1. Do **not** add a post listing to the public `index.html`.
2. Do **not** add links from `/posts/*.html` to other posts.
3. Do **not** reference the slug `diary-7715e0e6bc62` from any public file (the public `index.html`, posts, or anywhere search engines can crawl). It currently appears in `robots.txt`, `README.md`, `DEPLOY.md` and `CLAUDE.md` — that's fine. Anywhere else is a leak.
4. When a new post is published, its card goes into `/diary-7715e0e6bc62/index.html` only.
5. The pseudonym is **Little Shrimp** (not "Tittle"). It's used in footer copyright and post bylines. Manuel's real name never appears anywhere in this repo.

## Project layout

```
/
├── index.html                      ← public landing (no post list)
├── posts/
│   ├── welcome.html                ← first post, bilingual
│   └── _template.html              ← template for new posts (noindex)
├── diary-7715e0e6bc62/
│   └── index.html                  ← PRIVATE full archive listing
├── assets/
│   ├── style.css                   ← styles, has light/dark vars
│   ├── i18n.js                     ← translation dictionary (ES/EN)
│   └── app.js                      ← language toggle, persists choice
├── robots.txt                      ← disallows the private folder
├── .gitignore  .gitattributes
├── README.md                       ← project README (read first)
├── RECOMENDACIONES.md              ← initial project recommendations
└── DEPLOY.md                       ← step-by-step deployment guide
```

## Conventions used in the code

- **Language toggle**: ES/EN buttons in the header. Persisted in `localStorage` under key `cuaderno-hsst:lang`. Text swaps via `data-i18n="key"` attributes; the dictionary lives in `assets/i18n.js`. When you add a new visible string, add the key to BOTH the `es` and `en` blocks.
- **Per-post bilingual content**: each post has two sibling `<div data-only="es">` and `<div data-only="en">` blocks. CSS hides whichever doesn't match `<html lang>`.
- **Post cards**: `<article class="post-card" data-langs="es en">` with a link. `data-langs` lets `app.js` hide cards that don't include the active language. New post → new card in the **private** index only.

## Things Manuel typically asks for next

In rough order of likelihood:

1. **Help drafting his first real post**. He'll describe an experience in 3–4 sentences and expects a bilingual draft in the tone of `posts/welcome.html` — concrete, anonymised, no names/places/dates, dry humour OK.
2. **Help deploying** to GitHub + Netlify. The full step-by-step is in `DEPLOY.md`. Critical anonymity step is using the `users.noreply.github.com` email for git commits — see Step 1.2 and Step 4 of `DEPLOY.md`.
3. **Tweaks to look & feel** (typography, colours, dark mode trigger).
4. **Adding analytics**. Snippet placeholders are already in `index.html`. The README documents Cloudflare/Umami/Plausible options.
5. **Rotating the private slug** if he thinks it leaked. Procedure is in the README.

## Anonymity rules to enforce in any content you write or edit

When drafting posts, suggesting copy, or modifying anything that ends up in the repo:

- **Never** use Manuel's real name. The author is "Little Shrimp" or "Anónimo" only.
- **Never** name hospitals, trusts, departments, supervisors, training programmes by their real names.
- **Never** include patient-identifying details — Caldicott principles + GDPR. If a clinical anecdote is involved, abstract it (no rare-disease + age + location combos that could re-identify).
- **No exact dates**. Use "hace unas semanas" / "a few months ago".
- **No photos** of him, of workplaces, or with metadata.

## Style for assistant responses

- Reply in **Spanish** to Manuel (unless he switches to English).
- Be concise and direct. Manuel appreciates terse, well-structured answers.
- Show diffs before applying changes to existing posts — he may want to review wording.
- Use `Read` / `Edit` for surgical changes; `Write` only for new files or full rewrites.
- After editing a file, do not paste its full contents back into chat unless he asks.

## Useful commands

```bash
# Local preview
cd "/Users/monkiky/Documents/Claude/Projects/Journalling"
python3 -m http.server 8000
# then open http://localhost:8000

# Generate a new private slug if needed
python3 -c "import secrets; print('diary-' + secrets.token_hex(6))"

# Standard publish flow
git add . && git commit -m "Add post: <slug>" && git push
```

## Pseudonym & secret URL — current values

- Pseudonym: **Little Shrimp**
- Private archive URL: `/diary-7715e0e6bc62/`
- Site internal name: **Cuaderno HSST** / **The HSST Notebook**

If Manuel rotates the slug, update: the folder name, `robots.txt`, the references in `README.md` / `DEPLOY.md`, and this file.

---

If anything in this briefing contradicts something Manuel says in the current conversation, **trust him over this file** and update the file afterwards.
