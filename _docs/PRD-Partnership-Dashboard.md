# Partnership Dashboard - Product Requirements Document (PRD)

## Executive Summary
A private web application that provides Fuffa with real-time visibility into Vikas's finances, projects, and priorities. Built to restore trust through radical transparency and consistent communication.

---

## 1. THE PROBLEM

**Current State:**
- Fuffa is carrying the family financially
- She has zero visibility into Vikas's work or income prospects
- Communication gaps due to Vikas's ADHD and exhaustion
- She feels like the only responsible adult
- Trust is eroding ("freeloader" comment)

**Why Traditional Solutions Don't Work:**
- Vikas can't do 2-hour financial planning sessions (exhaustion + ADHD)
- Verbal updates get forgotten or delayed
- No shared source of truth
- Asynchronous communication styles (email vs Slack)

**The Solution:**
A dedicated dashboard that provides 24/7 transparency without requiring synchronous conversation.

---

## 2. USERS

### Primary User: Fuffa (Partner Role)
**Needs:**
- See where money is coming from (or not)
- Understand what Vikas is working on
- Know when income will arrive
- Feel included in decisions
- Ability to ask questions and provide input

**Usage Pattern:**
- Checks on mobile (iPhone)
- Wants email updates
- Needs non-technical language
- Wants to see daily updates

### Secondary User: Vikas (Admin Role)
**Needs:**
- Quick updates (5-10 min/day max)
- Works from laptop/desktop
- Prefers Slack integration eventually
- Needs to show accountability

**Usage Pattern:**
- Updates daily (9am routine)
- Responds to questions
- Manages all data entry

---

## 3. CORE FEATURES (Phase 1 - MVP)

### 3.1 Authentication
- Email/password login via Supabase Auth
- Two user accounts: Vikas & Fuffa
- Secure, private to just them
- Remember me / stay logged in

### 3.2 Financial Snapshot (Simplified MVP)
**Display (READ):**
- Current month financial overview **per entity**
- For each entity shows:
  - Cash balance (estimated)
  - Money in this month
  - Money out this month
  - Net position (+/-)
- Total across all entities
- Simple notes field

**Data Entry (Vikas only):**
- Quick update form per entity
- Fields: Cash balance, money in, money out, notes
- One-click update for current month

**Phase 2 (Week 2):** Detailed accounts, credit cards, debts, assets

### 3.3 Business Entities/Concerns
**Purpose:** Track the different business entities Vikas operates under

**Display (READ):**
- List of all business entities
- Each shows:
  - Entity name
  - Entity type (Consulting LLC, Project, Partnership, etc.)
  - Status (Active/Inactive)
  - Total revenue generated
  - Active projects count
  - Pipeline value

**Data Entry (Vikas only):**
- Add/edit business entities
- Activate/deactivate entities
- Associate projects and income to entities

**Examples:**
- JustProtect Inc.
- Kalki Consulting LLC
- Independent Consulting
- AI Project X
- Partnership with Y

### 3.4 Income Pipeline
**Display (READ):**
- Visual pipeline: Prospect → Proposal → Contracted → Paid
- Each opportunity shows:
  - Client name
  - **Associated business entity**
  - Estimated value
  - Probability (%)
  - Expected close date
  - Current stage
- Weighted total (sum of value × probability)
- **Filter by business entity**

**Data Entry (Vikas only):**
- Add new opportunities
- Select which business entity
- Update stage
- Edit value/probability/dates
- Mark as paid

### 3.5 Projects Board
**Display (READ):**
- Active projects only (not completed)
- Each project card shows:
  - Title & description
  - **Associated business entity**
  - Status (In Progress, Blocked, Ready to Ship, Revenue Generating)
  - Estimated revenue & timeframe
  - Hours invested
  - Blockers (if any)
  - Fuffa's notes (if any)
  - Priority (Vikas's + Fuffa's)
- **Filter by business entity**
- **Group by entity** (optional view)

**Data Entry:**
- Vikas: Create/edit projects, select entity, update status, add time
- Fuffa: Add comments/notes, set her priority

### 3.6 Dashboard Home
- Hero section: "Our Partnership Dashboard"
- **Business entity overview** (quick stats per entity)
- Quick stats cards:
  - Active projects count
  - Pipeline value
  - Projects in progress
  - Blocked projects count
- Financial snapshot (current month)
- Top 3 projects
- Top 3 pipeline items
- **Recent activity feed / changelog** (last 10 updates)

### 3.7 Activity Calendar & Changelog
**Purpose:** Track all updates so Fuffa can see what changed and when

**Display (READ - Both users):**
- Calendar view showing days with activity
- Click any day to see what happened that day
- Activity feed with filters:
  - All activity
  - Financial updates
  - Project updates
  - Pipeline updates
  - Entity changes
- Each activity shows:
  - Timestamp
  - Who made the change (Vikas/Fuffa)
  - What changed
  - Entity it relates to
  - Old value → New value (if applicable)

**Auto-tracked Activities:**
- Financial data updated
- Project created/updated/status changed
- Pipeline item moved/created/updated
- Entity created/updated
- Comments added
- Vikas logged in (daily presence indicator)

**Manual Activities (Vikas can add):**
- Quick note: "Had client call today"
- Milestone: "Signed new contract"
- Personal: "Working from home today"

**Benefits for Fuffa:**
- See exactly when Vikas last updated
- Track commitments ("He said he'd update pipeline on Monday")
- Historical record of changes
- No more "I forgot you told me that"

### 3.8 Navigation
**Desktop:**
- Top nav bar: Home, Finances, Projects, Entities, Activity, Conversations
- User menu (logout)

**Mobile:**
- Bottom nav bar (thumb-friendly): Home, Projects, Activity, More
- "More" menu contains: Finances, Entities, Conversations
- User menu for logout

---

## 4. NON-FUNCTIONAL REQUIREMENTS

### 4.1 Performance
- Initial load: < 2 seconds
- Mobile-first design (Fuffa's primary device)
- Responsive on all screen sizes
- Real-time updates (Supabase subscriptions)

### 4.2 Security
- Row Level Security (RLS) in Supabase
- Both users can READ all data
- Only Vikas can CREATE/UPDATE financial & pipeline data
- Only Vikas can CREATE projects
- Both can UPDATE projects (Vikas: all fields, Fuffa: notes/priority)
- HTTPS only (via Netlify)

### 4.3 Design
- Clean, modern, sophisticated aesthetic
- Colors:
  - **Primary: Black (#0A0A0A) / Dark Gray (#171717)** - Sophistication, clarity
  - **Accent: Pink (#EC4899 / #F472B6)** - Love, partnership, Fuffa's favorite
  - **Success: Green (#10B981)** - Revenue, growth
  - **Warning: Amber (#F59E0B)** - Attention needed
  - **Danger: Red (#EF4444)** - Blocked, urgent
- Friendly, encouraging language
- "We" language, not "I" or "You"
- Mobile-optimized touch targets (44px+)
- Pink accents for buttons, links, important highlights
- Dark theme friendly with high contrast

### 4.4 Reliability
- 99.9% uptime (Netlify + Supabase)
- Graceful error handling with friendly messages
- Loading states for all async operations
- Offline-friendly (show last loaded data)

---

## 5. TECH STACK

### Frontend
- **Framework:** React 18 + TypeScript + Vite
- **UI Library:** shadcn/ui (Radix primitives + Tailwind)
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **Forms:** React Hook Form + Zod validation
- **Charts:** Recharts (for future financial trends)

### Backend
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Real-time:** Supabase Realtime subscriptions
- **Edge Functions:** Supabase (for email notifications - Phase 2)

### Deployment
- **Hosting:** Netlify
- **CI/CD:** Automatic deploys on push to main
- **Domain:** Default Netlify subdomain (can customize later)

### Development
- **Version Control:** GitHub
- **Package Manager:** npm
- **Code Editor:** Cursor (will be closed during build)
- **AI Assistance:** Claude (building the initial MVP)

---

## 6. PROJECT STRUCTURE

```
partnership-dashboard/
├── src/
│   ├── components/
│   │   ├── ui/                  # shadcn components (auto-generated)
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx    # Nav + user menu
│   │   │   └── MobileNav.tsx    # Bottom nav for mobile
│   │   ├── dashboard/
│   │   │   ├── FinancialSnapshot.tsx
│   │   │   ├── ProjectsBoard.tsx
│   │   │   ├── IncomePipeline.tsx
│   │   │   ├── BusinessEntities.tsx
│   │   │   └── QuickStats.tsx
│   │   └── forms/
│   │       ├── FinancialForm.tsx
│   │       ├── ProjectForm.tsx
│   │       ├── PipelineForm.tsx
│   │       └── EntityForm.tsx
│   ├── lib/
│   │   ├── supabase.ts          # Client + helpers
│   │   ├── types.ts             # TypeScript types
│   │   └── utils.ts             # Utility functions
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useFinancials.ts
│   │   ├── useProjects.ts
│   │   ├── usePipeline.ts
│   │   └── useEntities.ts
│   ├── pages/
│   │   ├── Dashboard.tsx        # Home view
│   │   ├── Finances.tsx         # Detailed financial page
│   │   ├── Projects.tsx         # Full projects board
│   │   ├── Entities.tsx         # Business entities management
│   │   ├── Conversations.tsx    # Q&A (Phase 2)
│   │   └── Login.tsx            # Auth page
│   ├── App.tsx                  # Router + auth wrapper
│   └── main.tsx                 # Entry point
├── .env.local                   # Environment variables
├── netlify.toml                 # Deploy config
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 7. DATABASE SCHEMA

### Tables

#### profiles
- id (UUID, FK to auth.users)
- email (text)
- full_name (text)
- role (enum: 'vikas' | 'partner')
- avatar_url (text, nullable)
- created_at, updated_at

#### business_entities
- id (UUID)
- name (text) - e.g., "JustProtect Inc.", "Kalki Consulting LLC"
- entity_type (text) - e.g., "LLC", "Independent", "Project", "Partnership"
- status (enum: 'active' | 'inactive')
- description (text, nullable)
- created_by (UUID, FK to auth.users)
- created_at, updated_at

#### financial_snapshots
- id (UUID)
- month (date)
- vikas_contribution (decimal)
- partner_contribution (decimal)
- household_expenses (decimal)
- business_expenses (decimal)
- notes (text, nullable)
- created_by (UUID, FK to auth.users)
- created_at, updated_at

#### income_pipeline
- id (UUID)
- business_entity_id (UUID, FK to business_entities, nullable)
- client_name (text)
- description (text, nullable)
- stage (enum: 'prospect' | 'proposal' | 'contracted' | 'paid')
- estimated_value (decimal)
- probability (integer, 0-100)
- expected_close_date (date, nullable)
- actual_close_date (date, nullable)
- notes (text, nullable)
- created_by (UUID, FK to auth.users)
- created_at, updated_at

#### projects
- id (UUID)
- business_entity_id (UUID, FK to business_entities, nullable)
- title (text)
- description (text, nullable)
- status (enum: 'in_progress' | 'blocked' | 'ready_to_ship' | 'revenue_generating' | 'completed')
- priority (integer, 1-5)
- estimated_revenue (decimal, nullable)
- revenue_timeframe (text, nullable)
- time_invested_hours (integer, default 0)
- blockers (text, nullable)
- partner_notes (text, nullable)
- partner_priority (integer, nullable)
- created_by (UUID, FK to auth.users)
- created_at, updated_at

#### conversations (Phase 2)
- id (UUID)
- related_to_type (enum: 'project' | 'income' | 'general')
- related_to_id (UUID, nullable)
- question (text)
- response (text, nullable)
- asked_by (UUID, FK to auth.users)
- responded_by (UUID, FK to auth.users, nullable)
- resolved (boolean, default false)
- created_at, updated_at

#### activity_log
- id (UUID)
- activity_type (text)
- description (text)
- user_id (UUID, FK to auth.users)
- created_at

---

## 8. TIMELINE (7-Day Sprint)

### Day 1 (TODAY) - Foundation
**Target: Working prototype on Netlify**
- Hours 1-3: Project setup, Supabase config, create users
- Hours 4-6: Build core components (Dashboard, Login, Layout)
- Hours 7-9: Deploy to Netlify, test on mobile
- **Deliverable:** Live URL that both can log into

### Day 2-3 - Data Management
- Build CRUD forms (financial, projects, pipeline)
- Add sample data, then replace with real data
- Test all data entry flows
- **Deliverable:** Vikas can manage all data via UI

### Day 4-5 - Collaboration
- Add partner comments on projects
- Build Q&A system
- Add activity feed
- **Deliverable:** Two-way communication working

### Day 6 - Polish
- Fix mobile issues
- Improve loading states
- Add empty states
- Optimize performance
- **Deliverable:** Production-ready app

### Day 7 - Launch
- Final testing with both users
- Set up daily update routine
- First weekly review together
- **Deliverable:** Both users actively using it

---

## 9. SUCCESS CRITERIA

### Technical Success
✅ Site loads in < 2 seconds
✅ Mobile responsive on iPhone
✅ Both users can log in
✅ All CRUD operations work
✅ Real-time updates function
✅ No critical bugs

### Relationship Success (Primary Goal)
✅ Fuffa says "This helps"
✅ Vikas updates daily for 2 weeks
✅ They have weekly reviews using the dashboard
✅ Trust is rebuilding
✅ No more "freeloader" comments
✅ She feels included and informed

---

## 10. OUT OF SCOPE (Phase 1)

These are explicitly NOT included in the MVP:
- ❌ Email notifications (Phase 2)
- ❌ Slack integration (Phase 2)
- ❌ AI-powered summaries (Phase 2)
- ❌ Calendar integration (Phase 2)
- ❌ Bank account integration (Phase 3)
- ❌ Budget planning tools (Phase 3)
- ❌ Goal setting/tracking (Phase 3)
- ❌ Data export to PDF (nice-to-have)
- ❌ Dark mode toggle (nice-to-have)

---

## 11. RISKS & MITIGATIONS

### Risk: Vikas doesn't update daily
**Mitigation:** 
- Phone reminders at 9am
- Make updates take < 5 min
- Use Daily Update Guide
- Fuffa can see last update timestamp

### Risk: Technical complexity delays launch
**Mitigation:**
- Use pre-built components (shadcn/ui)
- Leverage Supabase for backend
- Ship 70% complete rather than 100% late
- Focus on must-haves only

### Risk: Mobile experience is poor
**Mitigation:**
- Mobile-first design approach
- Test on actual iPhone throughout
- Bottom nav for thumb access
- Large touch targets

### Risk: Relationship has deteriorated too far
**Mitigation:**
- Show working prototype ASAP (tonight)
- Daily visible progress
- Overcommunicate during build
- Have the conversation before launch

---

## 12. ANSWERS TO CRITICAL QUESTIONS ✅

1. **User accounts:** 
   - Vikas: vikasbhatiauk@gmail.com
   - Fuffa (Jennifer): jenniferlbhatia@gmail.com

2. **Sample data:** Start empty - Vikas will add real data day 1

3. **Financial tracking (MVP):**
   - Simplified per-entity tracking (cash balance, money in/out)
   - Detailed accounts/cards/debts/assets → Phase 2 (Week 2)

4. **Business entities to pre-populate:**
   - Personal (for personal/household finances)
   - JustProtect Inc.
   - Metafan LLC
   - Honored Coffee (AI project)
   - IntakePal (AI project)

5. **Color preferences:** 
   - Primary: Black (#0A0A0A)
   - Accent: Pink (#EC4899) - Fuffa's favorite

6. **Calendar/Activity tracker:** ✅ YES - Priority feature for MVP
   - Auto-tracks all changes
   - Helps Fuffa remember commitments
   - Shows Vikas's daily engagement

7. **Email notifications:** Phase 2 - ship MVP without

---

## 13. DEPLOYMENT DETAILS

### Repository
- **Location:** `/Users/vikasbhatia/Dev-mba/partnership-dashboard/`
- **GitHub:** Create new repo (you'll push after I build)
- **Branch Strategy:** main only (for now)

### Environment Variables
```
VITE_SUPABASE_URL=https://[your-project].supabase.co
VITE_SUPABASE_ANON_KEY=[your-anon-key]
```

### Netlify Setup
- Auto-deploy on push to main
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18

---

## 14. DEFINITION OF DONE (Phase 1)

A feature is "done" when:
- [ ] Code is written and tested locally
- [ ] TypeScript has no errors
- [ ] Works on mobile (tested in Chrome DevTools)
- [ ] Committed to git with clear message
- [ ] Deployed to Netlify successfully
- [ ] Both users can access and use the feature
- [ ] No console errors in browser

The entire MVP is "done" when:
- [ ] All Phase 1 features are complete
- [ ] Deployed to production URL
- [ ] Both users have accounts
- [ ] Sample/real data is loaded
- [ ] Vikas and Fuffa have both tested it
- [ ] Ready for daily use

---

## APPROVAL CHECKLIST

Before I start building, confirm:
- [ ] PRD accurately reflects what you want
- [ ] Timeline is realistic (7 days)
- [ ] Tech stack is acceptable
- [ ] Scope is clear (MVP only)
- [ ] Repository location is correct: `/Users/vikasbhatia/Dev-mba/`
- [ ] You're ready to close Cursor and give me access

---

**Ready to build when you approve this PRD.**
