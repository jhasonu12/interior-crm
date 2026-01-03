# Mint CRM (Vite + React)

This is a minimal Vite + React starter app intended to be used as an admin/CRM for the Mint frontend and backend.

Quick start:

```bash
cd mint-crm
npm install
npm run dev
```

The dev server runs on `http://localhost:5173` by default.

Tailwind setup:

1. Install the Tailwind dev dependencies (already added to package.json):

```bash
cd mint-crm
npm install
```

2. Start the dev server. Vite picks up `postcss.config.cjs` and `tailwind.config.cjs` automatically:

```bash
npm run dev
```

3. `src/styles.css` already includes the Tailwind directives (`@tailwind base; @tailwind components; @tailwind utilities;`).
