# Harshit Pal — Developer Portfolio

React + Vite portfolio configured for the GitHub Pages repository `itsharshitpal.github.io`.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

1. Push this project to the `main` branch of `itsharshitpal/itsharshitpal.github.io`.
2. In GitHub, open **Settings → Pages**.
3. Set the build and deployment source to **GitHub Actions**.
4. The included workflow builds and deploys the site on every push to `main`.

## Personalise before publishing

Search `src/App.jsx` for:
- `YOUR_EMAIL@example.com`
- `YOUR_LINKEDIN`

Replace these placeholders with your real contact details. Add repository/demo URLs to project cards only when those links are public and ready.

The project deliberately does not use `lucide-react`, avoiding the missing named-export issue encountered in the earlier local setup.
