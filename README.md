
# Kenakata

A Bangladesh-first marketplace built with modern web technologies.

## Project Overview

Kenakata is a marketplace project designed for the Bangladesh market.

The project is being developed from a clean foundation with a focus on maintainability, scalability, security, and real-world engineering practices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React | UI development |
| TypeScript | Static type safety |
| Tailwind CSS | Styling and design system |
| ESLint | Code quality |
| pnpm | Package management |

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

```bash
pnpm install
```

### Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm exec tsc --noEmit` | Check TypeScript |

## Project Structure

```text
kenakata/
├── public/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Current Development Status

The project is currently at its initial foundation stage.

Implemented:
- Fresh Next.js setup
- TypeScript configuration
- Tailwind CSS setup
- Global application layout
- Minimal homepage

Not implemented yet:
- Admin dashboard
- Authentication and authorization
- Database and backend APIs
- Customer storefront features
- Vendor management
- Order and payment management

## Development Principles

- Build features incrementally.
- Understand the implementation before adding code.
- Use real implementations instead of demo data.
- Keep responsibilities separated.
- Prioritize security, maintainability, and scalability.

---

**Project:** Kenakata  
**Status:** Initial Foundation
