# మన Abharanam

Premium One Gram Gold Jewellery — brand landing page for Women & Men.

A static, mobile-first website built with HTML5, CSS3, Bootstrap 5, JavaScript and jQuery. No build step required.

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Project structure

```
.
├── index.html        # All sections
├── css/style.css     # Styles
├── js/script.js      # Navbar, smooth scroll, scroll reveal
├── assets/logo.png   # Brand logo / favicon
├── images/           # SVG placeholders (fallback)
├── robots.txt
└── vercel.json       # Static hosting config
```

## Deploy to Vercel

This is a static site — no framework, no build command.

**Via dashboard:** Import the Git repo at [vercel.com/new](https://vercel.com/new). Leave Framework Preset as **Other**, Build Command empty, and Output Directory as root (`.`).

**Via CLI:**

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

## Before going live

- Update the canonical / Open Graph / Twitter domain in `index.html` (currently `https://www.manaabharanam.com/`).
- Replace the OG share image with a 1200×630 branded image.
- Swap the Unsplash stock photos for real product photography.

Designed and Developed by [itsmeramc](https://bikkina.vercel.app)
