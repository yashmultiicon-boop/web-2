# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Digital Marketing Agency (`artifacts/digital-marketing`)
- **Type**: react-vite, served at `/`
- **Design**: Dark theme (#0f0f0f bg) + lime green (#c6f135) accent, Space Grotesk display font
- **Sections**: Hero, Scrolling Ticker (×2), Stats Counter, Case Studies, Services Accordion, About+Process, Testimonials, Team, Blog, Client Logos Parallax, Contact CTA, Contact Form, Footer
- **Animations**: framer-motion scroll-triggered reveals, 3D card tilt (useMotionValue), count-up stats, marquee ticker, parallax on scroll, AnimatePresence service accordion
- **SEO**: react-helmet-async with title, meta description, Open Graph, JSON-LD LocalBusiness schema
- **Custom cursor**: framer-motion spring-animated dot cursor
- **Responsive**: full mobile-first with hamburger nav on mobile

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
