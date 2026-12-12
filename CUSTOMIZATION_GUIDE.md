# IRON EDGE FITNESS — Customization & Deployment Guide

## 1. Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2. Where to Edit Gym Details

All primary business content is centralized in `src/data/gymData.js`:

- **Gym Name, Tagline, Address, Phone, WhatsApp, Email, Instagram, Hours:** Update `SITE_CONFIG` at the top of `src/data/gymData.js`.
  - Set `whatsappNumber` using country code + digits only (for example, `919876543210`).
- **Membership Prices & Features:** Update the `MEMBERSHIP_PLANS` array (`Monthly`, `Quarterly`, `Half-Yearly`, `Yearly`).
- **Images:** Replace image files in `src/assets/images/` (keeping filenames, or updating imports at the top of `src/data/gymData.js`, `src/components/Hero.jsx`, and `src/components/About.jsx`).
- **Trainers & Gallery:** Update `TRAINERS` and `GALLERY_ITEMS` in `src/data/gymData.js`.
- **SEO Title & Description:** Edit `<title>` and `<meta name="description">` in `index.html`.
- **Google Maps Embed:** Replace the placeholder card in `src/components/Contact.jsx` with your Google Maps `<iframe>` embed code when ready.

## 3. Vercel Deployment

1. Push the repository to GitHub.
2. Import the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is pre-configured for SPA routing.
