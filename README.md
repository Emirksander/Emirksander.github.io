# Emirksander Monteiro — Portfolio

Personal portfolio website. React + TypeScript + Vite + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy

This site is deployed with **GitHub Pages**. The repository is named
`Emirksander.github.io`, so the live site is https://emirksander.github.io/.

Every push to `main` runs the workflow in `.github/workflows/deploy.yml`,
which installs dependencies, builds the site and publishes it automatically.
No separate hosting account is needed.

## Updating content

Almost everything lives in `src/App.tsx`:
- `skills` array at the top — skill groups
- Project cards in the Projects section — add a new card when a project is finished
- The CV download is `public/Emirksander-Monteiro-CV.pdf` — replace that file to update the CV everywhere

Rule for this site: a project only gets a card when it is finished, documented, and demoable. No "coming soon" cards.
