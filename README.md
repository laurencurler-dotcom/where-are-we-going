# Trip Survey ✈️

A one-minute, phone-friendly "vibe check" quiz for planning a trip **for** someone else.
The planner sends a link; the traveler taps through a few this-or-that questions,
crowns the 1–2 answers that matter most, adds any special requests, and texts the
results back. The planner keeps the final call.

Plain HTML/CSS/JS. No build step, no dependencies, no backend, no data stored.

## Customize it (edit one file)

Everything you'd want to change lives in **[`config.js`](config.js)**:

| What | Where in `config.js` |
|---|---|
| Your name / pronoun (used in "Now send it to …") | `host` |
| Browser tab title | `pageTitle` |
| Headline, e.g. "Your 40th, your vibe", emoji, intro line | `header.title`, `header.titleEmoji`, `header.lede` |
| Boarding-pass fields (From / To / When) | `header.stub` |
| Questions and answer options | `questions` |
| Priority step (icon, how many picks, wording) | `priorities` |
| Results screen and copied-text wording | `results` |
| Colors (light and dark mode) | `theme` |

`{host}` in any text is replaced with `host.name`. In the priority text, `{icon}`, `{max}` and `{n}` also work.

**Questions:** add, remove or reorder entries in `questions`. Each needs a unique `id` (no spaces),
a short `key` (shown on the results), a `title`, an optional `hint`, and `options` (`t` = label,
`d` = optional description, or `null`). The progress bar and step counts adjust automatically.

## Run locally

Open `index.html` in a browser. That's it.
(Or `python3 -m http.server` in this folder and visit http://localhost:8000.)

## Publish on GitHub Pages

1. Create a new GitHub repo and push this folder to its `main` branch.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) deploys on every push.
   Your link will be `https://<username>.github.io/<repo-name>/`.

## How answers come back

There's no server: the traveler taps **Copy my answers** and pastes them into a text.
Nothing is saved; refreshing the page starts fresh. Want automatic collection instead?
Swap the copy button for a form service (e.g. Formspree, Google Forms) in `app.js` → `renderDone()`.

## Files

```
index.html   page skeleton
config.js    ← all editable content
app.js       quiz logic (no edits needed)
styles.css   layout and styling
```

## License

MIT. See [LICENSE](LICENSE).
