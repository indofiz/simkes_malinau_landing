# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 healthcare landing page project (simkes_landing_page) built with TypeScript and modern web technologies. The project uses the App Router architecture and is configured with shadcn/ui components for a consistent design system.

## Development Commands

- **Start development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build for production**: `npm run build` (uses Turbopack)
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Components**: shadcn/ui (configured with "new-york" style)
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Component Variants**: class-variance-authority (CVA)

## Project Structure

```
/app                 # Next.js App Router pages and layouts
  /layout.tsx        # Root layout with font configuration
  /page.tsx          # Home page
  /globals.css       # Global styles with Tailwind
/components          # Reusable React components
  /ui                # shadcn/ui components (Button, etc.)
/lib                 # Utility functions
  /utils.ts          # cn() utility for className merging
/public              # Static assets
```

## Component Architecture

- **shadcn/ui Integration**: Fully configured with shadcn/ui components
- **Alias Configuration**: Uses `@/` imports for clean imports
  - `@/components` → components directory
  - `@/lib` → lib directory
  - `@/components/ui` → UI components
- **Styling Approach**: Uses `cn()` utility (clsx + tailwind-merge) for conditional className merging
- **Component Variants**: Uses CVA for component variant management

## Key Configuration Files

- **components.json**: shadcn/ui configuration with "new-york" style, RSC enabled
- **tsconfig.json**: TypeScript config with `@/*` path mapping
- **eslint.config.mjs**: ESLint with Next.js core-web-vitals and TypeScript rules
- **postcss.config.mjs**: PostCSS with Tailwind CSS v4 plugin

## Development Guidelines

- All components use TypeScript with proper typing
- shadcn/ui components are located in `/components/ui/`
- Use the `cn()` utility for conditional className merging
- Follow Next.js App Router conventions for file organization
- ESLint is configured for Next.js and TypeScript best practices