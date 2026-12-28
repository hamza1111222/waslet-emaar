<div align="center">
  <img src="public/logo.png" alt="Waslet Emaar Logo" width="180" />

  <h1>وصلة إعمار — Waslet Emaar</h1>

  <p>
    <strong>إعمار أسهل، بفضل التواصل الأقوى</strong><br />
    An Arabic-first (RTL) pre-launch landing page &amp; interactive waitlist for <strong>Waslet Emaar</strong> — a digital ecosystem connecting property owners, engineers, contractors, workshops, execution companies, and material suppliers across the construction sector.
  </p>

  <p>
    <a href="https://waslet-emaar.vercel.app">
      <img src="https://img.shields.io/badge/Live_Demo-waslet--emaar.vercel.app-0F172A?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Layout-Arabic_RTL-F97316" alt="Arabic RTL" />
  </p>
</div>

---

## Overview

**Waslet Emaar (وصلة إعمار)** addresses fragmentation and lack of transparency in the construction and renovation industry by bringing all project stakeholders into one structured platform:

- **Property Owners (`مالك عقار`)** — post construction, renovation, or finishing projects and compare verified quotes.
- **Engineers (`مهندس`)** — offer architectural/structural design and site supervision.
- **Contractors (`مقاول`) & Execution Companies (`شركة تنفيذ`)** — bid on vetted projects transparently.
- **Workshops (`ورشة`) & Material Suppliers (`مورد مواد`)** — reach active projects directly with reliable pricing and supply.

---

## Key Features

- **Arabic-First RTL Design:** Native `dir="rtl"` layout with Arabic typography (`IBM Plex Sans Arabic` & `Tajawal` via `next/font/google`) and responsive mobile-first grids.
- **Interactive Ecosystem Hero:** Animated node-based visual highlighting how all construction roles connect around a single project.
- **Interactive Product Preview:** Tabbed UI prototype demonstrating core workflows — **Post a Project (`نشر مشروع`)**, **Quotes (`عروض الأسعار`)**, **Contractor Comparison (`مقارنة المقاولين`)**, and **Suppliers (`الموردين`)**.
- **Comprehensive Landing Architecture:** Structured narrative covering *Problem*, *Solution*, *Target Audience*, *How It Works (4-step flow)*, *Integrated Services (8 verticals)*, *Why Choose Us*, *Future Vision*, and *Role-Based CTAs*.
- **Smart Dynamic Waitlist:** Role-aware registration form that dynamically adapts its follow-up specialization question based on the selected account type, connected to Google Sheets via Google Apps Script webhook.
- **Smooth Motion & Micro-Interactions:** Scroll-triggered animations, animated tab transitions, and accessible UI primitives built with Framer Motion, Radix Slot, and Tailwind CSS v4.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **UI Library** | [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) + `clsx` + `tailwind-merge` + `class-variance-authority` |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Icons & Primitives** | [Lucide React](https://lucide.dev/) & `@radix-ui/react-slot` |
| **Waitlist Backend** | Google Apps Script Webhook → Google Sheets |
| **Deployment** | [Vercel](https://waslet-emaar.vercel.app) |

---

## Project Structure

```text
waslet-emaar/
├── public/
│   └── logo.png                       # Brand logo
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # RTL root layout, metadata & Arabic Google Fonts
│   │   ├── page.tsx                   # Landing page composition
│   │   ├── globals.css                # Tailwind v4 theme tokens & utilities
│   │   └── favicon.ico
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             # Sticky header & responsive mobile menu
│   │   │   └── Footer.tsx             # Brand info, quick links & contact details
│   │   ├── sections/
│   │   │   ├── Hero.tsx               # Headline, CTAs & animated ecosystem visual
│   │   │   ├── Problem.tsx            # Construction market pain points
│   │   │   ├── Solution.tsx           # Platform value proposition
│   │   │   ├── TargetAudience.tsx     # Stakeholder cards by role
│   │   │   ├── HowItWorks.tsx         # 4-step workflow overview
│   │   │   ├── ProductPreview.tsx     # Interactive 4-tab platform UI preview
│   │   │   ├── Services.tsx           # 8 construction & engineering service verticals
│   │   │   ├── WhyChooseUs.tsx        # Pre-launch core values & upcoming capabilities
│   │   │   ├── FutureVision.tsx       # Long-term platform roadmap
│   │   │   ├── RoleCTA.tsx            # Role-specific call-to-action banner
│   │   │   └── Waitlist.tsx           # Dynamic role-based waitlist form
│   │   └── ui/
│   │       ├── button.tsx             # CVA-powered reusable button
│   │       └── card.tsx               # Reusable card primitives
│   └── lib/
│       └── utils.ts                   # `cn()` class-name merge helper
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

> **Prerequisites:** Node.js `18.18+` (or `20+`) and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/hamza1111222/waslet-emaar.git
cd waslet-emaar

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## Deployment

The project is deployed on **Vercel** at **[waslet-emaar.vercel.app](https://waslet-emaar.vercel.app)** with automatic deployments from `main`.
