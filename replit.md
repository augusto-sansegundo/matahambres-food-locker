# Food-Locker Application

## Overview
Food-Locker is a full-stack TypeScript web application designed for food delivery, enabling customers to browse products, manage their carts, and place orders with options for scheduled or express delivery. It also provides administrative tools for managing locations and products. The project aims to offer fresh, local products with convenience and quality, aligning with the MATAHAMBRES brand identity and vision to be a "Super-Restaurante 24/7."

## User Preferences
Preferred communication style: Simple, everyday language in Spanish (castellano).

## System Architecture
The application uses a monorepo structure, separating client, server, and shared code.

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query for server state
- **UI Components**: Radix UI primitives with shadcn/ui
- **Styling**: Tailwind CSS with CSS custom properties
- **Build Tool**: Vite
- **UI/UX Design**: Mobile-first vintage graffiti design inspired by Vespa colors (turquoise blue, cream, brown) with rotated cards, bold typography, and street art aesthetics. Features MATAHAMBRES FOOD-LOCKER branding, multi-layered text shadows, and animated gradient backgrounds. Main application screens use clean white backgrounds with minimal borders and shadows. All buttons follow a consistent "metal-button-primary" industrial design, and all text elements use brand-orange.

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses

### Database
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL (Neon Database)
- **Schema Management**: Drizzle Kit

### Key Architectural Decisions
- **Monorepo Structure**: Facilitates code sharing between client and server.
- **Type-Safe Database**: Drizzle ORM provides full TypeScript integration and runtime validation.
- **Component-Based UI**: Radix UI primitives ensure accessibility and consistent behavior.
- **Server State Management**: TanStack Query handles caching, synchronization, and optimistic updates.
- **Schema Validation**: Zod schemas are shared between client and server for data consistency.
- **Delivery System**: Supports express delivery (locker pickup/home delivery with pricing rules) and scheduled delivery (locker pickup with 10% discount/home delivery).
- **Product Management**: Enhanced admin panel for CRUD operations, grouping, searching, and availability management (global scheduled and location-specific express).
- **Dynamic Content**: Categories and groups load dynamically from the database, sorted by popularity.
- **User Experience Flows**:
    - A 4-step navigation (Location, Delivery Type, Category, Product) with distinct color theming.
    - Bocadillo and Menu Complement systems with automated, sequential modal selections for extras and beverages, including specific pricing logic.
    - Comprehensive checkout modal with order management.
    - Integrated Kitchen and User Management dashboards with advanced features like order cancellation and WhatsApp integration.
- **Performance Optimizations**: React Query caching, memoization, lazy loading, and mobile-first responsive design.
- **Visual Identity**: Emphasizes an industrial Food-Locker concept with scheduled pickup ("Programa HOY → Recoge MAÑANA").
- **Legal Information**: Fixed footer with GDPR compliance and company details.
- **Product Display**: Simplified text-only product display with unified "Ver | +" buttons for consistent interface design.
- **Mobile-First Design**: Comprehensive optimization for small devices, including compact header design and adaptive scaling.
- **Search and Cart**: Streamlined search query clearing, consistent add-to-cart button visibility, and direct cart additions.
- **Admin Deployment**: "Actualizar Web" button for administrators with deployment status tracking.
- **Kitchen Sound Notification System**: Audio alerts for new confirmed orders in the kitchen dashboard.
- **Dual Availability Management System**: Two complementary interfaces in Product Admin:
  - **Filtro Disponibilidad**: Batch management for quick availability changes across multiple products and locations
  - **Gestionar Disponibilidad**: Individual product management with detailed location-specific Express controls and global Locker Programado visibility
- **Smart Category Filtering**: Categories without available products are automatically hidden from regular users while remaining visible to administrators, improving user experience by showing only relevant options based on delivery type, location, and real product availability
- **Customer Data Collection**: Non-registered users and administrators can optionally provide customer information during checkout including name, phone number, and delivery address (address field only appears for home delivery), all fields are optional to reduce friction

## External Dependencies
- **UI Framework**: React ecosystem with Radix UI components
- **Database**: Neon Database (PostgreSQL)
- **ORM**: Drizzle ORM
- **Validation**: Zod
- **HTTP Client**: Native fetch API with TanStack Query wrapper
- **Payment Gateway**: Stripe