# Mahmoud Karem — Personal Portfolio

A modern personal portfolio built with Angular, showcasing Mahmoud Karem Mahmoud's work, experience, technical stack, and full-stack projects.

## Stack

- Angular 19 (standalone components, signals, new control flow)
- TypeScript
- SCSS
- Angular Router
- Reactive/Template-driven form validation

## Run locally

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

## Production build

```bash
npm run build
```

## GitHub setup

This repository intentionally does **not** include `node_modules` or Angular build output. They are excluded by `.gitignore`.

For a fresh repository:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/mahhmoudkarem/Portfolio.git
git push -u origin main
```

If Git reports that `.git/index.lock` already exists, close other Git/VS Code operations and remove the stale lock file before retrying.

## Projects showcased

- Axxodia — rental & hospitality platform (ASP.NET Core API + Angular dashboard)
- ElZainhom — poultry, feed & veterinary platform (Angular SSR + ASP.NET Core)
- BENZED OS — agency management system (Angular, Supabase, Gemini)
- K Commerce — multi-tenant e-commerce SaaS (Angular SSR, Supabase)
- MSC Documents System — offline business PWA (Angular, IndexedDB, jsPDF)
- E-Commerce Web API — ASP.NET Core (.NET 9), Redis, Stripe
- Black Rock & Emad Hassan Stone Craft — corporate websites (Angular SSR)
- Student Management System — .NET 8 client/server desktop app

Project cards expose the appropriate GitHub repository and, where available, a live/demo link.
