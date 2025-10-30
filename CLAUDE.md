# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Muffin Dashboard** is a partnership transparency dashboard built for tracking multiple business entities, projects, finances, and activities. The application provides two user roles: admin (vikas) with full CRUD permissions, and partner with read-only access and the ability to comment on projects.

## Development Commands

```bash
# Setup
npm install                      # Install dependencies
cp .env.example .env.local       # Create environment file

# Development
npm run dev                      # Start Vite dev server (localhost:5173)
npm run build                    # Build for production (TypeScript + Vite)
npm run preview                  # Preview production build locally
npm run lint                     # Run ESLint

# Database
# Run database-schema.sql in Supabase SQL Editor to create tables
```

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom black (#0A0A0A) and pink (#EC4899) theme
- **UI Components**: Custom components in `src/components/ui/`
- **Backend**: Supabase (PostgreSQL + Auth)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Deployment**: Netlify (build command: `npm run build`, publish: `dist`)

## Architecture

### Application Structure

The app uses a protected route pattern where all authenticated pages are wrapped in `<AppLayout>` which provides navigation. Routes are defined in `src/App.tsx` and include:
- `/login` - Authentication page (unprotected)
- `/` - Dashboard overview (protected)
- `/projects` - Project tracking (protected)
- `/entities` - Business entity management (protected)
- `/finances` - Financial snapshots (protected)
- `/activity` - Activity log (protected)

### Key Architectural Patterns

**Entity-Centric Design**: All major features (projects, finances, income pipeline) are linked to `business_entities`. This parent-child relationship is central to the data model.

**Activity Logging System**: The application maintains a complete audit trail through:
1. Database triggers (in `database-schema.sql`) that automatically log changes to projects, finances, and pipeline items
2. The `logActivity()` helper function in `src/lib/supabase.ts` for manual logging
3. All significant actions should be logged to maintain transparency

**Role-Based Access Control**: Implemented via Supabase RLS policies:
- `vikas` role: Full CRUD on all tables
- `partner` role: Read all data, write to `projects.partner_notes` and `projects.partner_priority` only
- All users can insert into `activity_log`

**Mobile-First Navigation**: The `AppLayout` component switches between bottom navigation (mobile) and top navigation (desktop) based on screen size. This ensures thumb-friendly navigation on mobile devices.

### Database Schema

7 main tables with Row Level Security enabled:

1. **profiles** - Extends `auth.users` with `role` field ('vikas' | 'partner')
2. **business_entities** - Parent entities (Personal, JustProtect Inc., Metafan LLC, Honored Coffee, IntakePal)
3. **financial_snapshots** - Monthly financial data per entity (cash_balance, money_in, money_out)
4. **income_pipeline** - Revenue opportunities with stages (prospect → proposal → contracted → paid)
5. **projects** - Work tracking with status (in_progress, blocked, ready_to_ship, revenue_generating, completed)
6. **activity_log** - Complete audit trail (auto-populated by triggers + manual logging)
7. **conversations** - Q&A system between users (Phase 2 feature)

All tables with `updated_at` fields have automatic triggers to update timestamps on modification.

### Type System

TypeScript types are generated from the database schema in `src/lib/types.ts`. The `Database` interface uses Supabase's type pattern with `Row`, `Insert`, and `Update` types for each table. When making database changes:

1. Update `database-schema.sql`
2. Manually update `src/lib/types.ts` to match
3. Update any components using the modified types

### Authentication Flow

1. User logs in via `src/pages/Login.tsx` using Supabase Auth
2. `useAuth` hook (in `src/hooks/useAuth.ts`) manages auth state and fetches user profile
3. `ProtectedRoute` wrapper checks auth state and redirects to `/login` if needed
4. User role is available throughout the app via the auth context

## Development Guidelines

### When Adding New Features

1. **Link to entities**: If the feature involves tracking something over time, link it to `business_entities` via a foreign key
2. **Add activity logging**: Use `logActivity()` for user-initiated actions or add database triggers for automatic logging
3. **Update RLS policies**: Add appropriate policies in SQL for new tables (consider vikas vs partner permissions)
4. **Mobile-first**: Design UI components mobile-first, then enhance for desktop
5. **Follow theme**: Use black primary (#0A0A0A), pink accent (#EC4899), green for revenue/success, red for blocked/urgent, amber for warnings

### Database Modifications

1. Modify `database-schema.sql` with the schema change
2. Update `src/lib/types.ts` to reflect the change
3. Add RLS policies for the new table/columns
4. Add triggers for `updated_at` if needed
5. Add activity logging triggers if the change should be audited
6. Test that both roles (vikas and partner) have appropriate access

### Activity Logging Best Practices

Log these types of activities:
- Creating/updating/deleting major entities (projects, business entities, etc.)
- Status changes (project status, pipeline stage)
- Financial updates
- User comments/notes

Don't log:
- Read operations
- Minor UI state changes
- Failed operations (log errors to console instead)

### Component Patterns

- UI components in `src/components/ui/` are generic and reusable (Button, Card, Badge, Input)
- Layout components in `src/components/layout/` handle structure (AppLayout with navigation)
- Page components in `src/pages/` are route-specific and fetch/display data
- Use Supabase client directly in components (no separate API layer)

## Environment Variables

Required in `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Important Context

### User Accounts

The application is designed for exactly 2 users:
- Vikas (vikasbhatiauk@gmail.com) - Admin role
- Jennifer (jenniferlbhatia@gmail.com) - Partner role

User accounts are created in Supabase Auth dashboard, then profiles are inserted into the `profiles` table with appropriate roles.

### Business Entities

The default entities are:
- Personal (household finances)
- JustProtect Inc. (cybersecurity consulting LLC)
- Metafan LLC (technology venture)
- Honored Coffee (AI project)
- IntakePal (AI project)

### Phase 1 vs Phase 2

Phase 1 (current implementation):
- Core CRUD operations via SQL Editor
- Basic dashboard views
- Activity logging
- Authentication and RLS

Phase 2 (planned):
- In-app CRUD forms
- Conversations/Q&A feature
- Email notifications
- Slack integration
- Real-time subscriptions
- Calendar integration
