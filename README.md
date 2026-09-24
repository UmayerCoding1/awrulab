# AwruLab

AwruLab is a modern digital agency and workspace platform built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**. It features a high-conversion marketing showcase and a multi-workspace administrative dashboard system.

---

## Highlights & Features

### 🌟 Marketing Platform
- **Hero & Value Proposition**: Engaging typography, call-to-actions, and interactive components.
- **Partner Showcase**: Infinite marquee featuring trusted brands and partner companies.
- **Service & Project Portfolios**: Interactive project showcases and feature cards highlighting capabilities.
- **Testimonials & Inside Look**: Client feedback carousels and detailed feature breakdowns.
- **Theme Support**: Seamless light and dark mode toggling powered by `next-themes`.

### ⚡ Dashboard & Workspace System
- **Multi-Workspace Switcher**: Persistent workspace state management (`awrulab` and `careeros`) powered by Zustand.
- **Categorized Sidebar Navigation**: Collapsible desktop sidebar and mobile drawer navigation with structured groups:
  - **Main**: Workspace overview & analytics
  - **Sales**: Leads pipeline, proposals, clients, services
  - **Delivery**: Projects, tasks, automations, AI agents, file manager, support
  - **Store**: User directory, design templates, orders
  - **Finance**: Invoices, payments, subscription management
  - **System**: Messages, analytics, settings
- **Leads Management (`/dashboard/leads`)**:
  - Metric counters and conversion statistics
  - Real-time search and multi-criteria filtering (status, source, value)
  - Interactive table view with custom status badges
  - Detailed slide-over drawer for lead profiles and activity history

---

## Tech Stack

| Layer | Technology | Details |
|---|---|---|
| **Framework** | [Next.js](https://nextjs.org) 16.3.1 | App Router, Server & Client Components |
| **Library** | [React](https://react.dev) 19.2.8 | Latest React features and concurrency |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) v4 | Fast, zero-config styling engine |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs) 5 | Lightweight persistent workspace storage |
| **Animation** | [Motion](https://motion.dev) 13 | Fluid micro-interactions and transitions |
| **UI Primitives** | Base UI & Radix | Accessible primitive components |
| **Icons** | [Lucide React](https://lucide.dev) | Crisp, scalable iconography |
| **Theme** | [next-themes](https://github.com/pacocoursey/next-themes) | Theme provider with dark mode support |
| **Language** | [TypeScript](https://www.typescriptlang.org) 5 | End-to-end type safety |
| **Package Manager** | [pnpm](https://pnpm.io) 10.33.0 | Fast, disk space efficient package manager |

---

## Project Structure

```
awrulab/
├── app/
│   ├── (dashboard)/             # Authenticated dashboard route group
│   │   ├── dashboard/           # Overview, leads, and workspace views
│   │   └── layout.tsx           # Dashboard shell with responsive sidebar & navbar
│   ├── favicon.ico              # Application favicon
│   ├── globals.css              # Global styles and Tailwind v4 theme configuration
│   ├── layout.tsx               # Root application layout and providers
│   └── page.tsx                 # Public marketing homepage
├── components/
│   ├── card/                    # Custom presentation cards
│   ├── dashboard/               # Dashboard widgets, navbar, sidebar, and lead tables
│   ├── icons/                   # Custom SVG icons and brand assets
│   ├── ui/                      # Base reusable interface components
│   ├── hero.tsx                 # Homepage hero section
│   ├── navbar.tsx               # Global public navigation bar
│   ├── project.tsx              # Project showcase section
│   ├── service.tsx              # Services list section
│   ├── Testimonials.tsx         # Customer reviews and testimonials
│   ├── theme-toggle.tsx         # Dark/light theme switcher button
│   └── trusted-company.tsx      # Infinite scrolling company logos
├── lib/
│   ├── lead-mock-data.ts        # Mock dataset for leads CRM
│   ├── mock-data.ts             # Workspace dataset
│   ├── route-data.ts            # Route definitions and dashboard navigation mapping
│   ├── technologies.tsx         # Technology badge definitions
│   └── utils.ts                 # Shared utility functions (e.g. cn)
├── provider/
│   └── theme-provider.tsx       # NextThemes provider wrapper
├── public/                      # Static assets and media files
├── store/
│   └── Workspace.store.ts       # Zustand store with persistent workspace selection
├── next.config.ts               # Next.js build configuration
├── package.json                 # Project dependencies and script runner
├── postcss.config.mjs           # PostCSS Tailwind plugin config
└── tsconfig.json                # TypeScript compiler configuration
```

---

## Prerequisites

- **Node.js**: `v18.18.0` or higher (Node 20+ recommended)
- **pnpm**: `v10.33.0` (install via `npm install -g pnpm@10.33.0` or corepack)

---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/awrulab.git
cd awrulab
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Run development server
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app supports hot module reloading during development.

---

## Available Scripts

| Script | Command | Purpose |
|---|---|---|
| `dev` | `pnpm dev` | Starts local development server on port 3000 |
| `build` | `pnpm build` | Compiles optimized production bundle |
| `start` | `pnpm start` | Runs the production build locally |
| `lint` | `pnpm lint` | Runs ESLint checks across the codebase |

---

## Deployment

The application is optimized for deployment on the [Vercel Platform](https://vercel.com).

1. Push your changes to your Git repository (GitHub / GitLab / Bitbucket).
2. Import the project into Vercel.
3. Vercel automatically detects Next.js, configures caching, and handles the deployment.

For custom servers or Docker environments, run `pnpm build` and launch with `pnpm start` or export via standalone Next.js server configuration.
