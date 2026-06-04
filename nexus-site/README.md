# ⚡ Nexus — Premium Digital Product Studio Website

A production-ready, full-featured company website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **10 Pages:** Home, About, Services, Portfolio, Pricing, Blog, Contact, FAQ, Privacy Policy, 404
- **Dark / Light mode** with `next-themes`
- **Smooth animations** via Framer Motion (scroll-triggered, staggered, hover)
- **Glassmorphism** UI with gradient meshes and glow orbs
- **Responsive** — Mobile-first, works on all screen sizes
- **SEO optimised** — Full metadata, Open Graph, Twitter cards, sitemap-ready
- **Sticky Navbar** with animated active indicator
- **Animated Hero** with floating stat cards
- **Stats section** with animated count-up numbers
- **Testimonials** auto-scrolling marquee
- **Pricing cards** with monthly/annual toggle
- **FAQ accordion** with search + category filter
- **Contact form** with react-hook-form validation
- **Portfolio grid** with animated category filter
- **Blog listing** with search + category filter
- **Custom 404** page
- **TypeScript** throughout — full type safety

---

## 🗂 Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (theme, fonts, nav, footer)
│   ├── page.tsx            # Home
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── portfolio/page.tsx
│   ├── pricing/page.tsx
│   ├── blog/page.tsx
│   ├── contact/page.tsx
│   ├── faq/page.tsx
│   ├── privacy/page.tsx
│   └── not-found.tsx       # 404
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── Stats.tsx
│   │   ├── Testimonials.tsx
│   │   ├── CTASection.tsx
│   │   ├── PricingCards.tsx
│   │   ├── FAQAccordion.tsx
│   │   └── ContactForm.tsx
│   └── ui/
│       ├── SectionHeader.tsx
│       └── BlogCard.tsx
├── hooks/
│   └── index.ts            # Custom React hooks
├── lib/
│   ├── data.ts             # All site content/data
│   └── utils.ts            # Utility functions (cn, formatDate, etc.)
├── styles/
│   └── globals.css         # Global styles + CSS variables
└── types/
    └── index.ts            # TypeScript interfaces
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/your-org/nexus-site.git
cd nexus-site
npm install          # or: yarn / pnpm install
```

### 2. Environment Variables

Create a `.env.local` file in the root:

```env
# (Optional) Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# (Optional) Contact form endpoint
NEXT_PUBLIC_FORM_ENDPOINT=https://your-form-handler.com/api
```

### 3. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel

### Option A — One-click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-org/nexus-site)

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option C — GitHub Integration

1. Push code to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository.
4. Vercel auto-detects Next.js — click **Deploy**.
5. Set environment variables under **Settings → Environment Variables**.

---

## 🎨 Customisation

### Branding & Content

All site content (nav, services, projects, pricing, blog posts, team members, FAQ, testimonials) lives in:

```
src/lib/data.ts
```

Edit that file to swap in your real content.

### Colors & Fonts

The design system is defined in:

- `tailwind.config.js` — colors, animations, shadows
- `src/styles/globals.css` — CSS variables, dark/light tokens
- `src/app/layout.tsx` — Google Fonts (Syne + DM Sans + JetBrains Mono)

### Adding a New Page

1. Create `src/app/your-page/page.tsx`.
2. Add the route to `NAV_ITEMS` in `src/lib/data.ts`.
3. Export a `metadata` object for SEO.

---

## 📦 Tech Stack

| Layer       | Technology                           |
|-------------|--------------------------------------|
| Framework   | Next.js 14 (App Router)              |
| Language    | TypeScript                           |
| Styling     | Tailwind CSS 3                       |
| Animations  | Framer Motion 11                     |
| Theme       | next-themes                          |
| Forms       | react-hook-form                      |
| Icons       | lucide-react                         |
| Images      | next/image (optimised)               |
| Scroll      | react-intersection-observer          |
| Count-up    | react-countup                        |
| Deployment  | Vercel (recommended)                 |

---

## 📄 License

MIT — free to use for personal and commercial projects.

---

Made with ☕ and care by **Nexus Studio**.
