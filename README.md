# AWRU Website

The official website for AWRU, built with [Next.js](https://nextjs.org) 16, [React](https://react.dev) 19, and [Tailwind CSS](https://tailwindcss.com) v4.

---

## Tech Stack

| Technology | Version | Role |
|---|---|---|
| [Next.js](https://nextjs.org) | 16.3.1 | Full-stack React framework |
| [React](https://react.dev) | 19.2.8 | UI library |
| [TypeScript](https://www.typescriptlang.org) | ^5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | ^4 | Utility-first CSS |
| [pnpm](https://pnpm.io) | 10.33.0 | Package manager |

---

## Prerequisites

- **Node.js** ≥ 18
- **pnpm** 10.33.0 — install with `npm install -g pnpm@10.33.0`

---

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

The page hot-reloads automatically as you edit files.

---

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Create an optimised production build |
| `pnpm start` | Serve the production build locally |
| `pnpm lint` | Run ESLint across the project |

---

## Project Structure

```
website/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata)
│   ├── page.tsx          # Home page
│   ├── globals.css       # Global styles
│   └── favicon.ico       # Site favicon
├── public/               # Static assets (images, SVGs, etc.)
├── next.config.ts        # Next.js configuration
├── tsconfig.json         # TypeScript configuration
├── eslint.config.mjs     # ESLint configuration
└── package.json          # Dependencies and scripts
```

---

## Deployment

The easiest way to deploy is via the [Vercel Platform](https://vercel.com/new).

1. Push your changes to a Git repository.
2. Import the project on Vercel.
3. Vercel will automatically detect Next.js and configure the build settings.

For other platforms, run `pnpm build` to generate a production bundle and serve the `.next/` output accordingly.

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router guide](https://nextjs.org/docs/app)
- [Tailwind CSS v4 docs](https://tailwindcss.com/docs)
- [React 19 release notes](https://react.dev/blog/2024/12/05/react-19)
