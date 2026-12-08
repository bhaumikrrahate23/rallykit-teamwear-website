# RALLYKIT — Premium Custom Teamwear Website

Built with **React**, **Vite**, **React Router DOM**, **Lucide React**, and **CSS3** for the Creo Elements LLP frontend development assignment.

## Brand & Visual System

- **Brand:** RALLYKIT (`BUILT FOR YOUR TEAM.`)
- **Palette:** Black (`#111111`), Dark Charcoal (`#191919`), Neon Lime (`#D7FF38`), Warm White (`#F5F4F0`), Light Grey (`#E9E8E1`)
- **Typography:** Oswald / Bebas Neue (display headings) & Inter (body)

## Routes & Features

- **`/` (Home):** Hero section, neon-lime highlight strip, filterable product collection (`All Gear`, `Jerseys`, `Track Pants`, `Caps`) with inline colour/size selection and Add-to-Bag, Quick View product modal, 3-step Custom Teamwear overview + **Interactive Custom Jersey Studio** (Front/Back SVG preview, 4 styles, 5 colourways, team/player name & number personalisation), About overview, and Contact inquiry builder.
- **`/about` (About Page):** Brand story, teamwear philosophy, quality pillars, and production benchmarks.
- **`/contact` (Contact Page):** Dedicated custom order inquiry form with client-side validation, personalisation requirements, automatic prefill from product modal and jersey designer CTAs, and frontend email draft (`mailto:` + clipboard copy) generation.
- **`/checkout` (Order Summary & Demo/Inquiry Checkout):** Connected shopping bag order summary and itemized team inquiry brief builder (no real payments collected).
- **`*` (404 Page):** Branded fallback route with direct navigation back to `/` and `/contact`.
- **SPA Routing:** Includes `vercel.json` rewrite rules so direct refreshes on `/about` or `/contact` resolve cleanly on Vercel.

## Project Structure

```text
src/
  assets/         # Local bundled photography & product imagery
  components/     # Navbar, Hero, HighlightStrip, Collection, ProductCard, ProductModal, CustomTeamwear, About, Contact, Footer
  data/           # Product catalog data (products.js)
  pages/          # HomePage, AboutPage, ContactPage, NotFoundPage
  App.jsx
  main.jsx
  index.css
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## GitHub Setup Instructions

```bash
git init
git add .
git commit -m "feat: build RALLYKIT custom teamwear website"
git branch -M main
git remote add origin https://github.com/<your-username>/rallykit-teamwear.git
git push -u origin main
```

## Vercel Deployment Instructions

1. Push the project to a public GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Keep the default **Vite** framework preset (`npm run build`, output directory `dist`).
4. Click **Deploy**. `vercel.json` is preconfigured so `/about` and `/contact` refresh cleanly without 404 errors.

## Image Credits

All bundled stock photography is sourced under permissive licenses from Pexels, Unsplash, and Wikimedia Commons.
