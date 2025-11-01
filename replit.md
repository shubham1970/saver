# TimeArchive

## Overview

TimeArchive is a chronological file and text archive application that allows users to save files and text entries with automatic timestamps. The application organizes content by date and time, providing multiple views (Timeline, Grid, Calendar) for browsing archived entries. Built with a modern tech stack, it emphasizes rapid content access and clear visual hierarchy inspired by productivity tools like Linear, Notion, and Google Drive.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing
- Single-page application architecture with client-side navigation

**UI Component System**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui design system following the "new-york" style variant
- Tailwind CSS for utility-first styling with custom design tokens
- Custom color system supporting light/dark themes via CSS variables
- Component organization: shared UI components in `client/src/components/ui/`, feature components in `client/src/components/`

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Custom query client configured with disabled automatic refetching to reduce server load
- Local React state for UI interactions (modals, view selection, search)
- No global state management library - relies on React Query cache and component state

**Design System Principles**
- Typography: Inter or DM Sans font family via Google Fonts
- Spacing: Tailwind's spacing scale (2, 4, 6, 8, 12, 16, 20, 24)
- Information density balanced with breathing room
- Date/time as primary organizational axis
- Productivity-focused patterns with scannable timelines

### Backend Architecture

**Runtime & Framework**
- Node.js with Express.js for HTTP server
- TypeScript with ES modules (type: "module")
- Development: tsx for running TypeScript directly
- Production: esbuild for bundling server code

**API Design**
- RESTful API endpoints under `/api` prefix
- File upload handling via multer middleware with disk storage
- File size limit: 50MB maximum
- Comprehensive MIME type validation for security
- JSON request/response format with automatic validation

**Storage Strategy**
- In-memory storage implementation (`MemStorage`) for development/testing
- Interface-based storage design (`IStorage`) for easy swapping to persistent storage
- File uploads stored in `uploads/` directory on disk
- Entry metadata stored separately from file content

**Data Validation**
- Zod schemas for runtime type validation
- Drizzle-zod integration for database schema validation
- Schema-first approach with shared types between client and server

### Database Schema

**Technology**
- Drizzle ORM configured for PostgreSQL dialect
- Schema definition in `shared/schema.ts` for type sharing
- Database connection via Neon serverless driver (`@neondatabase/serverless`)

**Entries Table Structure**
- `id`: UUID primary key (auto-generated)
- `type`: Text field - entry type ("text" or "file")
- `title`: Text field - entry title
- `content`: Nullable text - for text entries
- `fileName`: Nullable text - original filename for file entries
- `fileSize`: Nullable integer - file size in bytes
- `fileType`: Nullable text - MIME type
- `filePath`: Nullable text - disk storage path
- `createdAt`: Timestamp with automatic default to current time

**Design Rationale**
- Single table design for simplicity (polymorphic entries)
- Nullable fields allow schema to accommodate both text and file entries
- Timestamp-first design aligns with chronological organization requirement
- UUID primary keys for distributed scalability

### Project Structure

```
client/
  src/
    components/     # Feature components (Header, TimelineView, etc.)
      ui/          # shadcn/ui components
      examples/    # Component examples for development
    pages/         # Route components (Home, NotFound)
    hooks/         # React hooks (use-toast, use-mobile)
    lib/           # Utilities (queryClient, utils)
server/
  index.ts        # Express server setup
  routes.ts       # API route handlers
  storage.ts      # Storage interface and implementations
  vite.ts         # Vite middleware integration
shared/
  schema.ts       # Shared database schema and types
```

## External Dependencies

### Core Framework Dependencies
- **React**: UI library (v18+)
- **Express**: Node.js web framework
- **Vite**: Build tool and dev server with React plugin
- **TypeScript**: Type system for JavaScript

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives (20+ component packages)
- **class-variance-authority**: Type-safe variant styling
- **lucide-react**: Icon library

### Data & State Management
- **TanStack Query**: Server state management and caching
- **Drizzle ORM**: TypeScript ORM for PostgreSQL
- **Zod**: Schema validation library
- **date-fns**: Date/time manipulation

### Backend Services
- **multer**: File upload middleware for Express
- **Neon Serverless**: PostgreSQL database driver for serverless environments
- **drizzle-kit**: Database migration and introspection tool

### Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production
- **Replit plugins**: Development tooling (error overlay, cartographer, dev banner)

### Database
- PostgreSQL database (expected via DATABASE_URL environment variable)
- Neon serverless connection for edge/serverless deployment compatibility

### File Storage
- Local filesystem for uploaded files (uploads/ directory)
- MIME type restrictions for security: images, documents, PDFs, spreadsheets, presentations, archives, video, audio
- 50MB file size limit enforced at middleware level