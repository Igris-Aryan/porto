# Aryan Kaushal — Engineering Portfolio & Space

> High-performance intelligent software, distributed systems, SCADA defense, and computer vision.

![Deployment Ready](https://img.shields.io/badge/Deployment-Ready-emerald?style=flat-square)
![React 19](https://img.shields.io/badge/React-19.0.1-blue?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178c6?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=flat-square)

---

## 🚀 1-Click Deployment Options

### Option 1: Vercel (Recommended — Free & Automatic Custom Domain)
1. Push this repository to your GitHub account (`git push origin main`).
2. Visit [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository.
4. Framework Preset: **Vite** (auto-detected).
5. Click **Deploy**. Vercel will give you a permanent URL (e.g. `aryankaushal.vercel.app`) with free SSL.

### Option 2: Netlify Drop (30 Seconds — Zero Git or CLI Required)
1. Extract the pre-built `portfolio-dist.zip` (or run `npm run build` to get the `dist` folder).
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `dist` folder directly onto the page.
4. Your permanent site goes live instantly at `https://<your-name>.netlify.app`.

### Option 3: GitHub Pages
This project includes `.github/workflows/deploy.yml`:
1. Push this repository to GitHub.
2. In your repo, go to **Settings** > **Pages** > **Build and deployment**.
3. Under **Source**, choose **GitHub Actions**.
4. Every time you push to `main`, GitHub Pages will automatically deploy your site!

---

## 🛠 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (runs on port 3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📦 Project Structure

```
├── public/                 # Static assets (images, zips, avatars, _redirects)
├── src/
│   ├── assets/             # Project high-resolution diagrams & images
│   ├── components/
│   │   ├── CommandPalette.tsx    # Cmd+K spotlight launcher
│   │   ├── TerminalDrawer.tsx    # Interactive Unix hacker console
│   │   ├── HolographicBadge.tsx  # 3D tiltable verified ID card
│   │   ├── ReadingProgressBar.tsx# Top scroll progress tracker
│   │   ├── Hero.tsx              # Digital twin 3D avatar & hero
│   │   ├── ProjectShowcase.tsx   # Flagship engineering architectures
│   │   ├── Skills.tsx            # Systems & software skills
│   │   ├── Resume.tsx            # Official CV document viewer
│   │   └── ...
│   ├── context/PhotoContext.tsx  # Global avatar photo management
│   └── utils/audio.ts            # Web Audio API tactile feedback
├── vercel.json             # SPA routing rewrite configuration
└── vite.config.ts          # Vite configuration
```

---

## 👤 Author

**Aryan Kaushal**  
- Email: [aryankaushal269@gmail.com](mailto:aryankaushal269@gmail.com)  
- Location: New Delhi, India
