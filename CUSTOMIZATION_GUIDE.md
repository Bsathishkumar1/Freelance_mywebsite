# WEBFORGE STUDIO — Customization & Deployment Guide

## 1. Local Development & Build

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2. Where to Edit Agency Brand, Contact Details & Pricing

All studio branding, contact details, services, pricing packages, FAQs, and demo card metadata live in `src/data/agencyData.js`:

- **Brand Name, Logo Mark, Phone, WhatsApp, Email & Social Links:** Update `STUDIO_CONFIG` at the top of `src/data/agencyData.js`.
  - Set `whatsappNumber` using country code + digits only (e.g., `919876543210`).
- **Pricing Packages (INR):** Update `PRICING_PACKAGES` (`STARTER WEBSITE`, `BUSINESS WEBSITE`, `PREMIUM WEBSITE`).
- **Services, Process & FAQs:** Edit `SERVICES`, `PROCESS_STEPS`, and `FAQS` in `src/data/agencyData.js`.
- **SEO Metadata:** Edit `<title>`, `<meta name="description">`, and Open Graph tags in `index.html`.

## 3. Customizing or Adding Industry Demos

- **Gym & Fitness Demo (Iron Edge Fitness):** Edit `src/data/gymData.js` and components in `src/demos/iron-edge-fitness/`.
- **Other 5 Industry Demos (MediCare Pharmacy, TimberCraft Interiors, SpaceCraft Interiors, Urban Bites, TrendZone):** Edit `src/data/demosData.js` and the demo pages under `src/demos/`.
- **Adding a New Industry Demo:**
  1. Create a new component under `src/demos/<your-demo>/`.
  2. Add a `<Route path="/demos/<your-demo>" element={<YourDemo />} />` in `src/App.jsx`.
  3. Add an entry to `INDUSTRY_DEMOS` in `src/data/agencyData.js`.

## 4. Vercel Deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is pre-configured with SPA rewrites so all `/demos/*` routes work directly on refresh.
