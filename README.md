# Nikhita Kowtharapu – Portfolio

Modern, responsive personal portfolio built with React + Vite + Tailwind CSS + Framer Motion.

## Tech Stack
- **React 18** + **Vite 5**
- **Tailwind CSS** – utility-first styling
- **Framer Motion** – animations & scroll effects
- **React Icons** – icon library
- **React Type Animation** – typing effect

## Features
- Dark / Light mode (persisted in localStorage)
- Smooth scroll animations (Framer Motion `useInView`)
- Typing effect on hero section
- Glassmorphism cards
- Gradient backgrounds & text
- Lazy-loaded sections (code splitting)
- Fully responsive (mobile-first)
- SEO meta tags, Open Graph, Twitter Cards
- `sitemap.xml` & `robots.txt`
- Accessible (semantic HTML, ARIA labels, keyboard nav)

## Project Structure
```
nikhita-portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── resume.js
│   ├── hooks/
│   │   └── useDarkMode.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push repo to GitHub
2. Go to https://vercel.com → New Project → Import repo
3. Framework: **Vite** (auto-detected)
4. Click **Deploy**

## Deploy to GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Set `base` in `vite.config.js` to your repo name: `base: '/nikhita-portfolio/'`
4. Run: `npm run deploy`

## Adding Your Resume PDF

Place your resume as `public/resume.pdf` — the Download Resume button will serve it automatically.
