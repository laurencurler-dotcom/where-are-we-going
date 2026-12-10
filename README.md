# Tell me the vibe. I'll pick the place. ✈️

A one-minute, phone-friendly quiz for the person who always ends up planning the trip.

When the whole globe is on the table and your travel partner says "anywhere, you pick,"
send them this. They tap through a few this-or-that questions (weather, access, energy,
budget, lodging, dates), flag the 1–2 answers that matter most, add any special requests,
and text the results back. You get a focused brief to research from, and you still make the call.

**Scope:** a quick temperature check to agree on a destination, for one planner and one traveler.
It is not an itinerary builder or a group-voting tool.

Plain HTML/CSS/JS. No build step, no dependencies, no backend, no data stored.

## Customize it (edit one file)

Everything you'd want to change lives in **[`config.js`](config.js)**:

| What | Where in `config.js` |
|---|---|
| Your name / pronoun (used in "Now send it to …") | `host` |
| Browser tab title | `pageTitle` |
| Headline, emoji, intro line | `header.title`, `header.titleEmoji`, `header.lede` |
| Boarding-pass fields (From / To / When) | `header.stub` |
| Questions and answer options | `questions` |
| Priority step (icon, how many picks, wording) | `priorities` |
| Results screen and copied-text wording | `results` |
| Colors (light and dark mode) | `theme` |

`{host}` in any text is replaced with `host.name`. In the priority text, `{icon}`, `{max}` and `{n}` also work.

**Questions:** add, remove or reorder entries in `questions`. Each needs a unique `id` (no spaces),
a short `key` (shown on the results), a `title`, an optional `hint`, and `options` (`t` = label,
`d` = optional description, or `null`). The progress bar and step counts adjust automatically.

## Example: where this started

[`examples/40th-birthday.js`](examples/40th-birthday.js) is the original survey, built to plan
a friend's 40th-birthday trip. To try it:

```bash
cp examples/40th-birthday.js config.js
```

## Run locally

Open `index.html` in a browser. That's it.
(Or `python3 -m http.server` in this folder and visit http://localhost:8000.)

## Publish on GitHub Pages

1. Push this folder to the `main` branch of a GitHub repo.
2. In the repo: **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**,
   then set the branch to **main** and the folder to **/ (root)**, and click **Save**.
3. After a minute, the site is live at `https://<username>.github.io/<repo-name>/`.
   Every push to `main` updates it.

Live demo: https://laurencurler-dotcom.github.io/where-are-we-going/

## How answers come back

There's no server: the traveler taps **Copy my answers** and pastes them into a text.
Nothing is saved; refreshing the page starts fresh. Want automatic collection instead?
Swap the copy button for a form service (e.g. Formspree, Google Forms) in `app.js` → `renderDone()`.

## Files

```
index.html   page skeleton
config.js    ← all editable content (neutral default)
examples/    real-world configs to copy from
app.js       quiz logic (no edits needed)
styles.css   layout and styling
```

## What's next

- **Several travelers:** collect everyone's answers and show where they overlap or conflict.
  This needs a small backend, since copy-and-text doesn't scale past one person.
- **Planner view:** turn the answers into a shortlist of destination types.

## License

MIT. See [LICENSE](LICENSE).
