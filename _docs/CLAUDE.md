# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Muffin Dashboard** - A partnership transparency dashboard built with React, TypeScript, Vite, Tailwind CSS, and Supabase. Based on documentation found in the repository, this was originally conceived as a "Partnership Dashboard" for tracking business entities, projects, finances, and activities.

## Development Commands

### Setup
```bash
npm install              # Install dependencies
cp .env.example .env.local   # Create environment file (add Supabase credentials)
```

### Development
```bash
npm run dev             # Start development server (Vite on port 5173)
npm run build           # Production build
npm run preview         # Preview production build locally
```

### Testing
```bash
npm run lint            # Run linter (if configured)
```

## Architecture

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Netlify (configured via netlify.toml)

### Directory Structure
```
src/
├── components/
│   ├── ui/              # shadcn/ui components (Button, Card, etc.)
│   ├── layout/          # AppLayout with navigation
│   ├── dashboard/       # Dashboard-specific components
│   ├── forms/           # Data entry forms
│   └── activity/        # Activity/calendar components
├── lib/
│   ├── supabase.ts      # Supabase client & helpers
│   ├── types.ts         # TypeScript types
│   └── utils.ts         # Utility functions
├── hooks/               # Custom React hooks
├── pages/
│   ├── Login.tsx        # Authentication page
│   ├── Dashboard.tsx    # Home/overview
│   ├── Projects.tsx     # Projects tracking
│   ├── Finances.tsx     # Financial details
│   ├── Entities.tsx     # Business entities
│   └── Activity.tsx     # Activity log/calendar
├── App.tsx              # Main app with routing
├── main.tsx             # Entry point
└── index.css            # Global styles with Tailwind
```

### Database Schema
The application uses Supabase with the following tables:
- **profiles** - User information and roles (vikas/partner)
- **business_entities** - Business entities/projects being tracked
- **financial_snapshots** - Monthly financial data per entity
- **income_pipeline** - Revenue opportunities with stages
- **projects** - Work projects with status tracking
- **activity_log** - Complete changelog of all updates
- **conversations** - Q&A system between users

Row Level Security (RLS) is enabled on all tables with role-based access policies.

### Key Design Patterns

**Activity Logging**: All significant actions should use the `logActivity()` helper function to create audit trail entries in the activity_log table.

**Entity-Centric Architecture**: Most features are organized around business entities, with projects, finances, and pipeline items all linked to a parent entity.

**Mobile-First Design**: The UI uses a bottom navigation pattern on mobile (thumb-friendly) and top navigation on desktop. All components should be responsive and touch-friendly.

**Theme**: Black (#0A0A0A) primary with Pink (#EC4899) accent, plus semantic colors (green for success/revenue, red for blocked/urgent, amber for attention).

### Environment Variables
Required in `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Important Context

### User Roles
- **vikas** - Admin role with full create/edit permissions
- **partner** - Can view all data, add comments to projects, set priorities

### Security
- All database access uses Row Level Security (RLS) policies
- Authentication is handled via Supabase Auth
- Activity logging provides complete audit trail

### Deployment
Netlify configuration is set up for automatic deployments:
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variables must be configured in Netlify dashboard

## Development Guidelines

### When Adding Features
1. Consider mobile-first responsive design
2. Add activity logging for significant actions
3. Link features to business entities where appropriate
4. Follow the established color scheme and theme
5. Ensure RLS policies are updated for new tables

### Database Changes
1. Update SQL schema in `database-schema.sql`
2. Add corresponding TypeScript types in `src/lib/types.ts`
3. Update RLS policies as needed
4. Add activity logging triggers for audit trail

### Known Limitations (Phase 1 MVP)
- Data entry currently via SQL Editor (CRUD forms planned for Phase 2)
- Real-time subscriptions are architected but not yet implemented
- Email notifications and Slack integration are Phase 2 features
