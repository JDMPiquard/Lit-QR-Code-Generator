# Overview

This is a full-stack web application built with React and Express that generates printable flyers with QR codes for Literati wishlists. The application accepts wishlist links via query parameters and displays them as scannable QR codes on a branded, print-optimized flyer design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for the UI layer
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight React Router alternative)
- TanStack Query (React Query) for server state management
- Tailwind CSS with custom theme variables for styling
- shadcn/ui component library (Radix UI primitives with Tailwind)

**Design Decisions:**
- **Component Library Choice**: Uses shadcn/ui which provides unstyled, accessible components built on Radix UI. This gives full control over styling while maintaining accessibility standards.
- **Routing Strategy**: Wouter was chosen over React Router for its minimal bundle size (~1.5KB), which is appropriate for this simple single-page application.
- **State Management**: TanStack Query handles server state with custom query functions that include credential handling and error management. No global client state management is needed.
- **Styling Approach**: Tailwind CSS with CSS variables allows for theme customization. Custom color scheme includes "literati-purple", "literati-light", "literati-dark", and "literati-green" brand colors.

## Backend Architecture

**Technology Stack:**
- Node.js with Express.js for the HTTP server
- TypeScript with ES modules
- Drizzle ORM for database interactions
- In-memory storage implementation with interface-based design

**Design Decisions:**
- **Storage Abstraction**: The `IStorage` interface in `server/storage.ts` defines CRUD operations, with `MemStorage` providing an in-memory implementation. This allows easy swapping to a database-backed implementation without changing route logic.
- **Middleware Strategy**: Custom request logging middleware captures API response times and JSON payloads (truncated to 80 characters for readability).
- **Development Setup**: Vite middleware is integrated into Express during development for hot module replacement, while production serves static files from the build directory.
- **Type Safety**: Shared TypeScript types between client and server via the `shared/` directory ensure API contract consistency.

## Data Storage Solutions

**Current Implementation:**
- In-memory storage using JavaScript Maps for user data
- UUID-based user identification using Node's crypto module

**Database Schema (Drizzle ORM):**
- PostgreSQL dialect configured via `@neondatabase/serverless`
- Users table with UUID primary key, unique username, and password fields
- Schema defined in `shared/schema.ts` using Drizzle's declarative API
- Zod schema integration via `drizzle-zod` for runtime validation

**Migration Strategy:**
- Drizzle Kit configured to output migrations to `./migrations` directory
- Schema changes pushed via `npm run db:push` command
- Database URL required via `DATABASE_URL` environment variable

## Authentication and Authorization

**Prepared Infrastructure:**
- User schema includes username and password fields
- Storage interface provides `getUserByUsername` and `createUser` methods
- No authentication middleware currently implemented (routes in `server/routes.ts` are empty)
- Session infrastructure available via `connect-pg-simple` package (PostgreSQL session store)

**Design Consideration:**
- The application appears to be a template/starter with authentication scaffolding but no active implementation. Routes need to be defined in `registerRoutes` function.

## External Dependencies

**Core Infrastructure:**
- **Neon Database**: Serverless PostgreSQL via `@neondatabase/serverless` package
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect

**Frontend UI Libraries:**
- **Radix UI**: Comprehensive set of unstyled, accessible component primitives (accordion, dialog, dropdown, tooltip, etc.)
- **shadcn/ui**: Pre-styled components built on Radix UI following the "New York" style variant
- **Lucide React**: Icon library for consistent iconography
- **qrcode.react**: QR code generation for wishlist links

**Development Tools:**
- **Replit Plugins**: Custom Vite plugins for error overlay, cartographer (code navigation), and dev banner
- **esbuild**: Fast JavaScript bundler used for server-side code compilation
- **tsx**: TypeScript execution engine for development server

**Styling and Utilities:**
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx/tailwind-merge**: Conditional class name utilities
- **date-fns**: Date manipulation library

**Form Handling:**
- **React Hook Form**: Form state management via `@hookform/resolvers`
- **Zod**: Schema validation integrated with Drizzle and React Hook Form