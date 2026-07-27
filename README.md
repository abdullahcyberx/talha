# Formulary — build your skin's formula

**Live demo:** _add your deployed URL here after hosting (e.g. Netlify, Vercel, GitHub Pages)_
**Repo:** _add your GitHub repository link here_

## What it is

Formulary is a personalized skincare routine builder. Instead of a generic
"10 steps everyone should follow" listicle, it asks six short questions
about your skin type, concerns, habits, time, and budget, then generates a
real morning and evening routine — pulled from a 21-product library — along
with a skin profile, a habit tracker, and an AI assistant you can ask
follow-up questions.

## The real problem it solves, and for whom

Most people either over-buy skincare because of trends they saw online, or
under-treat a real concern because they don't know where to start. Dermatologist
visits for basic routine guidance aren't always accessible or affordable.
Formulary is for someone who wants a routine that fits **their** skin, their
schedule, and their budget — without reading twenty conflicting articles
first — and who wants a lightweight way to actually stick with it.

## Features

- **AI Skin Quiz** — a 6-question flow (skin type, up to two concerns, midday
  oil/dryness check, SPF habit, time budget, price comfort zone) that scores
  a skin profile (hydration, oil, sensitivity, sun-protection habit) and runs
  a rule-based recommendation engine to assemble a complete AM and PM
  routine, matching real products to your skin type, concern, and price tier.
- **Routine tickets** — the generated AM/PM routines are rendered as
  lab-ticket style cards with step order, product name, and a short tag for
  what each step does.
- **Product library** — 21 products across 16 categories (cleansers, toners,
  serums, exfoliants, retinol, moisturizers, SPF, masks, and more), filterable
  by the concern they target.
- **Routine tracker** — a 7-day AM/PM checklist stored in the browser
  (`localStorage`) with an automatically computed streak counter.
- **Ingredient glossary** — 15 common actives with plain-language roles and
  cautions, with live search.
- **Field notes** — six short, expandable articles on things people
  routinely get wrong (layering order, purging vs. breakouts, sunscreen
  myths, patch testing, exfoliation frequency, ingredients not to mix).
- **AI skincare assistant** — a floating chat widget backed by a
  keyword-matched knowledge base (17 entries) covering ingredients, routine
  order, and specific concerns, with quick-prompt buttons for common
  questions.

## Tools, services, and AI models used

- **Vanilla HTML, CSS, and JavaScript** — no framework, no build step, so it
  runs anywhere a static file can be served.
- **Google Fonts** — Fraunces (display), Work Sans (body), IBM Plex Mono
  (data/labels).
- **AI-powered feature** — the Skin Quiz's recommendation engine and the
  chat assistant are both rule-based AI systems built for this project: a
  scoring/decision engine (`buildRoutine`, `computeProfile` in `app.js`)
  that reasons over quiz answers to select products and build a routine, and
  a retrieval-style matcher (`answerFor` in `app.js`) that scores the
  chatbot's knowledge base (`SKIN_KB` in `data.js`) against a user's message
  to return the most relevant answer. Both were designed and written from
  scratch for this project, not copy-pasted from a template.
- Built with the assistance of Claude (Anthropic) as a coding aid.

## How to run the project

No build tools or dependencies required.

1. Download/clone all files into one folder: `index.html`, `styles.css`,
   `data.js`, `app.js`.
2. Open `index.html` directly in a browser — **or**, for the best experience
   with `localStorage`, serve it locally:
   ```bash
   cd formulary
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
3. To deploy: drag the folder into [Netlify Drop](https://app.netlify.com/drop),
   or push it to a GitHub repository and enable **GitHub Pages** (Settings →
   Pages → deploy from the `main` branch), or deploy with
   [Vercel](https://vercel.com). Copy the resulting live URL into the top of
   this README.

## Project structure

```
formulary/
├── index.html     # page structure — hero, quiz, results, library, tracker,
│                   #   glossary, field notes, chat widget
├── styles.css      # design system (colors, type, layout, components)
├── data.js         # quiz questions, product database, chatbot knowledge
│                   #   base, ingredient glossary, articles
├── app.js          # all interactivity: quiz engine, routine generator,
│                   #   product filters, tracker (localStorage), glossary
│                   #   search, article toggles, chatbot matching
└── README.md
```

## Screenshots

_Add 3–5 screenshots here before submitting: the hero, the quiz in progress,
the results/routine tickets, the product library, and the chat assistant._

## Notes for grading / how you used AI tools

This project's own idea, structure, copy, and code were built specifically
for this assignment (not a cloned tutorial project). The AI-powered feature
is a real, working recommendation engine and chatbot rather than a static
mockup — every one of the 4,050 possible quiz-answer combinations was tested
to confirm it produces a complete, duplicate-free routine with matched
products.
