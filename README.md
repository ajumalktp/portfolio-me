# Muhammed Ajumal T — Portfolio

A production-ready personal portfolio built with React + Vite.

## Tech Stack
- **React 18** + **Vite 5**
- Pure CSS with CSS custom properties (no UI framework)
- Google Fonts: Syne (display), DM Mono (code), Inter (body)

## Project Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css              ← Global styles, CSS variables, animations
│   ├── assets/
│   │   └── profile.jpg        ← Your photo
│   └── components/
│       ├── Navbar.jsx / .css
│       ├── Hero.jsx / .css
│       ├── Skills.jsx / .css
│       ├── Projects.jsx / .css
│       ├── Experience.jsx / .css
│       ├── Contact.jsx / .css
│       └── Footer.jsx / .css
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Customization

- **Colors** — Edit CSS variables in `src/index.css` (`:root` block)
- **Content** — Each section component holds its own data arrays at the top of the file
- **Photo** — Replace `src/assets/profile.jpg` with any image
- **Add GitHub links** — In `Projects.jsx`, add `github` / `live` fields to each project object and render them in the card

## Deployment

Works out of the box on **Vercel**, **Netlify**, or any static host:

```bash
npm run build
# Deploy the generated /dist folder
```
