# E-store with Data Loading

A Vite + React + React Router project that demonstrates data loading from a local JSON API, category navigation, and product details.

**Live demo:** https://pafuluofu-dev.github.io/react-router-data-loading-ii/

In production the loaders read static `categories.json` / `products.json` files served from `public/`; in local dev they hit the `json-server` API instead (see below).

## 🚀 Project overview

- Uses `react-router-dom` v7 with `createBrowserRouter` and route loaders
- Fetches categories and products from a local `json-server` API
- Displays category cards on the home page
- Loads category products and navigates to product detail pages with route state
- Includes an error boundary for route loader failures

## 📁 What’s included

- `src/App.jsx` — React Router setup with nested routes
- `src/loaders/categoryLoader.js` — category data loader
- `src/loaders/productsLoader.js` — products data loader
- `src/pages/Home.jsx` — categories list UI
- `src/pages/Category.jsx` — filtered product list by category
- `src/pages/ProductDetails.jsx` — product details page using route state
- `data/data.json` — local JSON data for categories and products
- `.github/workflows/pages.yml` — GitHub Pages deployment workflow
- `vite.config.js` — Vite config with dynamic base path for Pages

## 🧪 Run locally

1. Install dependencies

```bash
npm install
```

2. Start the local JSON server

```bash
npm run start:api
```

3. Start the Vite app

```bash
npm run dev
```

4. Open the app in your browser

```
http://localhost:5173
```

## 🌐 GitHub Pages deployment

This project is configured to deploy from `dist/` using GitHub Actions on push to `main`.

1. Create a GitHub repository for this project.
2. Push this folder to the repo.
3. The workflow will automatically build and publish to GitHub Pages.

## ⚠️ Notes

- The app expects the JSON server to run on `http://localhost:9000`
- If you rename the repository, update `vite.config.js` or set `GITHUB_REPOSITORY` in GitHub Actions

## 💡 Tips

- Use `npm run build` to verify production build locally
- If images do not load, verify they are present in the `public/` folder and have correct paths
