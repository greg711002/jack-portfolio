# Jack — 3D Creator Portfolio

A dark-themed 3D creator portfolio landing page built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Google Fonts — Kanit (weights 300–900)

## Project Structure

```
jack-portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/                        # Static assets
├── src/
│   ├── components/               # Reusable components
│   │   ├── AnimatedText.tsx      # Scroll-driven character reveal
│   │   ├── ContactButton.tsx     # Gradient pill button
│   │   ├── FadeIn.tsx            # Scroll-triggered fade wrapper
│   │   ├── LiveProjectButton.tsx # Ghost/outline project link
│   │   └── Magnet.tsx            # Mouse-magnetic hover effect
│   ├── sections/                 # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── MarqueeSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   └── ProjectsSection.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── netlify.toml                  # Netlify config
├── vercel.json                   # Vercel config
└── README.md
```

## Admin Panel (Decap CMS)

Edit the portfolio content without touching code — at `https://<site>.netlify.app/admin`.

### Content model

- **Projects** — `content/projects/*.json` (number, category, title, 3 images)
- **Services** — `content/services/*.json` (number, title, description)
- **Site Settings** — `content/settings/about.json`, `content/settings/hero.json`

### First-time setup (one-time, in Netlify panel)

1. Open your site in the [Netlify dashboard](https://app.netlify.com) → **Site settings**.
2. **Identity** → Enable Netlify Identity. Add yourself as a user (or enable registration/one-click with email).
3. Under Identity → **Services** → check **Git Gateway** is enabled (Netlify sets it up automatically).
4. Open `/admin` and click "Login with Netlify Identity".

Changes made in the CMS are committed straight to the GitHub repo (`main`), which triggers a new Netlify deploy. No rebuild needed locally.

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### GitHub Pages (recommended)

1. Push this repo to GitHub.
2. Go to **Settings → Pages → Build and deployment**.
3. Select **GitHub Actions** as the source.
4. The included workflow (`.github/workflows/deploy.yml`) will build and deploy automatically on every push to `main`/`master`.

> **Note:** If your repo name is not the root page (e.g. `username.github.io/repo-name/`), update `base: '/repo-name/'` in `vite.config.ts`.

### Netlify

1. Import your repo on [Netlify](https://netlify.com).
2. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. SPA redirects are already configured.

### Vercel

1. Import your repo on [Vercel](https://vercel.com).
2. Framework preset: **Vite**
3. Build settings are auto-detected from `vercel.json`.

### Any Static Host

Run `npm run build` and upload the contents of the `dist/` folder.

## Design Specs

- **Background:** `#0C0C0C`
- **Primary text:** `#D7E2EA`
- **Gradient heading:** `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)`
- **Font:** Kanit, sans-serif
- **Border radius (services section):** 40px / 50px / 60px responsive

## Sections

1. **Hero** — Fullscreen intro with magnetic portrait, navbar, and staggered fade-in animations.
2. **Marquee** — Two rows of 21 GIFs that scroll horizontally based on page scroll.
3. **About** — Corner decorative 3D images with scroll-driven character-by-character text reveal.
4. **Services** — White rounded-top section with 5 service items.
5. **Projects** — Dark cards with project descriptions and a contact CTA.

## License

MIT
