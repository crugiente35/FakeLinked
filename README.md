# FakeLinked · Job-hunt simulator for juniors

A web game that simulates a browser with two tabs:

- **FakeLinked** – a LinkedIn parody portal full of absurd job offers (and the occasional good one).
- **PigeonMail** – your fake mailbox, with a **random email address** generated when you start. Job offers write to you there when you apply.

Built with **React + TypeScript + Vite** and **i18next** (internationalization).

## Features

- 🌐 **Multi-language**: translatable UI and content (includes `es` and `en`). Adding a language = adding a JSON file.
- 📂 **Offers by folder**: drop a `.json` file into `src/content/offers/` and it shows up in the portal. See [`src/content/README.md`](src/content/README.md).
- ✉️ **Offers send emails** to the player's fake address (with configurable delay).
- 💾 **Automatic session saving** in `localStorage` (email, applications, inbox, language).
- 👋 Welcome message on the first visit ("Welcome to the junior job hunt").
- ↺ Menu ⋮ → "Restart game" generates a new email address.

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # generates dist/
npm run preview
```

## Publish to GitHub Pages

1. Create a repository on GitHub and push the project to the `main` branch:
   ```bash
   git init && git add . && git commit -m "First commit"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every `push` to `main` runs `.github/workflows/deploy.yml` and publishes the game at
   `https://<user>.github.io/<repo>/`.

(`vite.config.ts` uses `base: './'`, so it works with any repository name.)

## Structure

```
src/
  content/
    offers/      ← one offer per .json file
    emails/      ← standalone emails (welcome, spam…)
  locales/       ← one file per interface language
  lib/           ← catalog (folder loading), random identity, saving, translation
  store/         ← game state + email delivery clock
  components/    ← BrowserFrame, JobsApp, MailApp, WelcomeModal
```

## Updating the game

- **New offers/emails/languages**: JSON files only (no code changes).
- **Save format changes**: bump `version` in `src/lib/storage.ts` and `src/types.ts` to invalidate old saves.
- **Dependencies**: `npm update` (or Dependabot/Renovate on GitHub).

> The game's email domains use `.example`, which is reserved for examples: they are never real addresses.

## Disclaimer
This game was made as a joke (everything except this message was created by Claude) while I'm playing the real version of job hunting.
Feel free to fork it and add new offers, languages, etc.