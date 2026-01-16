# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** with App Router (Server Components by default)
- **React 19** for UI
- **TypeScript 5** with strict mode
- **Tailwind CSS 4** via PostCSS
- **Geist** font family (sans and mono)

## Architecture

This is an e-commerce demo site for Perfumes Macedon, a perfume retailer.

### Directory Structure

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with metadata and fonts
  - `page.tsx` - Home page
  - `globals.css` - Global styles with Tailwind import
- `public/` - Static assets (product images)

### Path Aliases

- `@/*` maps to the project root for absolute imports

## Project Context

**Brand:** Perfumes Macedon (@perfumesmacedon) - 23-year-old perfume retailer

**Design System:**
- Primary colors: Gold (#D4AF37, #C5A572) and Black (#000000, #1a1a1a)
- Style: Elegant, premium, sophisticated

**Key Features to Implement:**
- Shopping cart with WhatsApp checkout integration
- Product catalog grid (responsive)
- Wholesale section ("Compras al Mayor")
- Trust indicators (105K followers, 23 years experience)

Detailed requirements are in `prompt_perfumes_macedon.md`.
