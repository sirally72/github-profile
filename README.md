# GitHub Profile

GitHub Profile is a client-side public profile lookup tool. Enter any GitHub username and the app fetches their public profile from the GitHub REST API (`https://api.github.com`, no API key required) and renders a profile card with avatar, bio, company, location, stats, and a list of their most recently updated public repositories. It also generates a markdown badge snippet you can copy into your own README.

## Features

- **Profile lookup** — public profile data from the GitHub API: avatar, name, bio, company, location, email, public repos, followers, following, and join date.
- **Recent repositories** — up to 10 of the user's most recently updated public repos with stars, forks, language, and links.
- **Markdown badge** — copy-and-paste snippet to embed your profile link in a README.
- **Recent searches** — usernames are remembered in localStorage (client-side only; no server, no accounts).
- **Error handling** — clear messages for invalid usernames, not-found profiles, and GitHub API rate limits.
- **Dark mode** — system-aware dark/light theme with a toggle, built on CSS design tokens.
- **Responsive** — works on mobile, tablet, and desktop.

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Run the test suite
npx vitest run

# Type check and lint
npx tsc --noEmit
npx oxlint .

# Production build
npm run build
```

## How it works

The app calls the public, unauthenticated GitHub REST API directly from the browser (HTTPS only). Unauthenticated requests are subject to GitHub's rate limits (60 requests per hour per IP). If you hit the limit, the app shows an error message and suggests trying again later.

No data is sent to any server other than api.github.com. Search history is stored in your browser's localStorage only.

## Tech stack

- React 19 with TypeScript (strict)
- Vite
- Tailwind CSS
- wouter (client-side routing)
- Vitest (unit tests)
- oxlint (linting)

## License

MIT — see LICENSE.
