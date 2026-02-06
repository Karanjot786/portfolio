# 🚀 Modern Developer Portfolio

A stunning, highly customizable portfolio template built with Next.js 15, React 19, and Tailwind CSS 4. Features beautiful animations, dark mode, MDX blog, and a fully configurable design system.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC)](https://tailwindcss.com/)

![Portfolio Preview](/public/og-image.png)

## ✨ Features

- ⚡ **Next.js 16** with App Router & Turbopack
- 🎨 **Tailwind CSS 4** with custom design system
- 🌙 **Dark Mode** optimized design
- ✍️ **MDX Blog** powered by Velite
- 🎭 **Framer Motion** animations throughout
- 📱 **Fully Responsive** mobile-first design
- 🔧 **Easy Configuration** - edit one file to customize
- 🎯 **SEO Optimized** with meta tags & sitemap
- 📊 **GitHub Contributions** calendar integration
- 🎵 **Spotify Now Playing** widget (optional)
- ⌨️ **WakaTime Stats** integration (optional)
- 🎪 **Easter Eggs** - Konami code & more!

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 16, React 19 |
| Styling | Tailwind CSS 4, CSS Variables |
| Animation | Framer Motion, GSAP |
| Content | MDX, Velite |
| UI Components | Radix UI, shadcn/ui |
| 3D | Three.js, React Three Fiber |
| Icons | Lucide, React Icons |

## 🚀 Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
# or
pnpm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys (all optional).

### 4. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio!

## ⚙️ Configuration

All configuration is centralized in the `/config` directory. Edit these files to customize your portfolio:

### 📝 Site Configuration

```typescript
// config/site.config.ts
export const siteConfig = {
    name: "Your Name",
    title: "Your Name - Full Stack Developer",
    description: "Your bio here",
    social: {
        github: "https://github.com/yourusername",
        twitter: "https://twitter.com/yourusername",
        linkedin: "https://linkedin.com/in/yourusername",
        email: "you@example.com",
    },
    // ... more options
};
```

### 📁 Configuration Files

| File | Purpose |
|------|---------|
| `config/site.config.ts` | Site info, author, social links |
| `config/seo.config.ts` | SEO metadata, Open Graph |
| `config/navigation.config.ts` | Header/footer navigation |
| `config/features.config.ts` | Toggle features on/off |
| `config/data/projects.ts` | Your projects |
| `config/data/experience.ts` | Work experience |
| `config/data/skills.ts` | Skills & technologies |

## 📝 Adding Blog Posts

Create MDX files in `content/blog/`:

```mdx
---
title: "My First Post"
excerpt: "A brief description"
publishedAt: "2024-01-01"
tags: ["React", "Next.js"]
featured: true
---

Your content here...
```

## 🎨 Customization

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
    --primary: 180 100% 50%;
    --accent: 265 100% 60%;
}
```

### Fonts

Update fonts in `app/layout.tsx`:

```typescript
const customFont = localFont({
    src: "./fonts/YourFont.woff2",
});
```

## 🌐 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GITHUB_TOKEN` | No | GitHub API for contributions |
| `GITHUB_USERNAME` | No | Your GitHub username |
| `SPOTIFY_CLIENT_ID` | No | Spotify API credentials |
| `SPOTIFY_CLIENT_SECRET` | No | Spotify API credentials |
| `SPOTIFY_REFRESH_TOKEN` | No | Spotify refresh token |
| `WAKATIME_API_KEY` | No | WakaTime API key |

## 📦 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/portfolio)

### Other Platforms

```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Credits

- Design inspired by modern portfolio trends
- Built with [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)

## ⭐ Star History

If you find this template helpful, please consider giving it a star!

---

Made with ❤️ by [Karanjot Singh](https://github.com/YOUR_USERNAME)
