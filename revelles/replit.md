# Rafael Revelles Abogados - IRPH Claims Landing Page

## Overview

This project is a professional landing page designed to capture leads for IRPH (Índice de Referencia de Préstamos Hipotecarios) mortgage claims. The application targets Spanish clients who may be entitled to financial recovery from their IRPH-indexed mortgages. It features a conversion-optimized design, lead capture forms with file upload capability, email notifications, and SEO optimization to attract organic and paid traffic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and data fetching

**UI Component System**
- **Shadcn UI** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Design system follows "New York" style variant with custom color palette
- Professional legal service aesthetic inspired by established law firm websites

**Design Tokens**
- Primary accent color: Gold (#C5A447) from firm logo, used sparingly for CTAs
- Neutral color palette emphasizing trust and professionalism
- Custom spacing, typography (Inter, Merriweather), and shadow systems
- Dark mode support via CSS custom properties

**Key Page Components**
- `Header`: Sticky navigation with logo, click-to-call phone number, and primary CTA
- `Hero`: Above-fold section with SEO-optimized headline and primary conversion action
- `ContactForm`: Lead capture with react-hook-form validation, file upload support, and RGPD consent
- `WhyReclaim`: Educational section explaining IRPH claims with trust signals
- `Calculator`: Preview calculator with email capture gate to unlock full results
- `FAQ`: Accordion-based frequently asked questions with structured data markup
- `Testimonials`: Social proof with anonymized client success stories
- `Footer`: Complete contact information with click-to-call and WhatsApp integration

**Form Handling Strategy**
- React Hook Form with Zod schema validation for type-safe form validation
- File uploads limited to PDF, JPG, PNG formats (10MB max)
- Client-side validation before submission to reduce server load
- Optimistic UI updates with error handling via toast notifications

**Analytics Integration**
- Google Analytics 4 via gtag.js
- Custom event tracking for conversion funnel analysis (form submissions, calculator usage, CTAs)
- Page view tracking with client-side routing integration

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for REST API endpoints
- ESM module system throughout the codebase
- Custom middleware for request logging and error handling

**API Design**
- `POST /api/lead/irph`: Lead submission endpoint
  - Accepts multipart/form-data for file uploads
  - Validates input using shared Zod schemas
  - Stores lead data and sends email notification
  - Returns success/error responses with appropriate HTTP status codes

**File Upload Handling**
- **Multer** middleware for multipart/form-data processing
- File type validation (PDF, JPG, PNG only)
- Unique filename generation with timestamp and random suffix
- Uploads stored in `uploads/` directory on server filesystem
- 10MB file size limit enforced at middleware level

**Email Notification System**
- **Nodemailer** for transactional email delivery
- SMTP configuration via environment variables (HOST, PORT, USER, PASS)
- Default Gmail SMTP configuration for quick setup
- Email sent to `administracion@revellesabogados.es` on lead submission
- Email includes lead details and attachment if provided

**Development Environment**
- Vite middleware integration for development with HMR
- Static file serving for production builds
- Environment-based configuration (NODE_ENV)

### Data Storage Solutions

**Storage Strategy**
- In-memory storage implementation (`MemStorage` class) for development/MVP
- Interface-based design (`IStorage`) allows easy migration to persistent database
- Drizzle ORM configured for PostgreSQL migration path

**Data Models**
- **IrphLead**: Contact information, mortgage details, optional file attachment, RGPD consent, timestamp
- **CalculatorEmail**: Email addresses captured from calculator preview feature
- **User**: Basic user authentication schema (not currently used in MVP)

**Database Migration Path**
- Drizzle Kit configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts` for type-safe database operations
- Migration files output to `./migrations` directory
- Ready for Neon Database or other PostgreSQL providers via `DATABASE_URL` environment variable

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI**: Accessible, unstyled UI primitives (accordion, dialog, checkbox, etc.)
- **Lucide React**: Icon library for consistent iconography
- **date-fns**: Date manipulation and formatting
- **cmdk**: Command palette component (installed but not actively used)

**Build & Development Tools**
- **TypeScript**: Type safety across frontend, backend, and shared code
- **ESBuild**: Fast bundling for production server code
- **PostCSS** with Autoprefixer: CSS processing pipeline
- **Tailwind CSS**: Utility-first CSS framework

**Email Service**
- SMTP-based email delivery via Nodemailer
- Configurable for Gmail, SendGrid, or custom SMTP providers
- Environment variables: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

**Analytics Platform**
- Google Analytics 4 (GA4)
- Configuration via `VITE_GA_MEASUREMENT_ID` environment variable
- Client-side event tracking and page view measurement

**SEO & Metadata**
- Structured data (JSON-LD) for LegalService schema
- Open Graph and Twitter Card meta tags
- Canonical URLs and sitemap.xml support
- Favicon and PWA manifest for mobile installation

**Session Management**
- `connect-pg-simple`: PostgreSQL session store (configured but not actively used)
- `express-session`: Session middleware (infrastructure in place for future authentication)