# Partnership Dashboard 💕

A transparent, collaborative dashboard built for Vikas & Jennifer to stay connected on finances, projects, and priorities.

**Built with love. Powered by transparency.**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works!)
- Git installed

### 1. Install Dependencies

```bash
cd /Users/vikasbhatia/Dev-mba/partnership-dashboard
npm install
```

### 2. Set Up Supabase

1. Go to [https://supabase.com](https://supabase.com) and create a new project
2. Project name: "Muffin Dashboard"
3. Wait for database to be ready (~2 minutes)
4. Go to **Settings > API**
5. Copy your:
   - Project URL
   - `anon` `public` key

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and paste your Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 4. Create Database Tables

1. In Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy the entire contents of `database-schema.sql`
4. Paste into the SQL editor
5. Click "Run" (or press Cmd/Ctrl + Enter)
6. Wait for "Success. No rows returned"

### 5. Create User Accounts

1. In Supabase, go to **Authentication > Users**
2. Click "Add user" > "Create new user"
3. Create Vikas's account:
   - Email: `vikasbhatiauk@gmail.com`
   - Password: (choose a secure password)
   - Auto Confirm User: ✅ YES
4. **Copy Vikas's UUID** (it will show in the users list)
5. Repeat for Jennifer:
   - Email: `jenniferlbhatia@gmail.com`
   - Password: (choose a secure password)
   - Auto Confirm User: ✅ YES
6. **Copy Jennifer's UUID**

### 6. Set Up User Profiles

1. Go back to **SQL Editor** in Supabase
2. Run this query (replace the UUIDs with the actual ones from step 5):

```sql
insert into profiles (id, email, full_name, role) values
('PASTE-VIKAS-UUID-HERE', 'vikasbhatiauk@gmail.com', 'Vikas Bhatia', 'vikas'),
('PASTE-JENNIFER-UUID-HERE', 'jenniferlbhatia@gmail.com', 'Jennifer Bhatia', 'partner');
```

### 7. Add Business Entities

1. Still in SQL Editor, run this (replace VIKAS-UUID):

```sql
insert into business_entities (name, entity_type, status, description, created_by) values
('Personal', 'Personal', 'active', 'Personal finances and household', 'PASTE-VIKAS-UUID-HERE'),
('JustProtect Inc.', 'LLC', 'active', 'Cybersecurity consulting and risk management', 'PASTE-VIKAS-UUID-HERE'),
('Metafan LLC', 'LLC', 'active', 'Technology venture', 'PASTE-VIKAS-UUID-HERE'),
('Honored Coffee', 'Project', 'active', 'AI project', 'PASTE-VIKAS-UUID-HERE'),
('IntakePal', 'Project', 'active', 'AI project', 'PASTE-VIKAS-UUID-HERE');
```

### 8. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 9. Test Login

Log in with either:
- Vikas: `vikasbhatiauk@gmail.com` + password
- Jennifer: `jenniferlbhatia@gmail.com` + password

You should see the dashboard! 🎉

---

## 🚢 Deploy to Netlify

### 1. Push to GitHub

```bash
cd /Users/vikasbhatia/Dev-mba/partnership-dashboard
git init
git add .
git commit -m "Initial commit: Muffin-Dashboard"
git branch -M main

# Create a new repo on GitHub, then:
git remote add origin https://github.com/yourusername/muffin-dashboard.git
git push -u origin main
```

### 2. Deploy on Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Click "Add new site" > "Import an existing project"
3. Connect to GitHub
4. Select `muffin-dashboard` repository
5. Build settings (should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Add environment variables"
7. Add:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key
8. Click "Deploy site"

### 3. Get Your URL

- Your site will be live at: `https://muffin-dashboard.netlify.app`
- Share this URL with Jennifer!
- You can customize the URL in: Site settings > Domain management

---

## 📱 Features

### ✅ Implemented (Phase 1)

- **Authentication**: Secure login for Vikas & Jennifer
- **Business Entities**: Track Personal, JustProtect, Metafan, Honored Coffee, IntakePal
- **Dashboard Home**: Overview of everything at a glance
- **Projects**: View active projects with status, revenue, hours
- **Income Pipeline**: Track opportunities through stages
- **Simplified Financials**: Cash balance, money in/out per entity
- **Activity Log**: Auto-tracks every change with timestamps
- **Mobile-First Design**: Black & pink theme, optimized for Jennifer's phone
- **Real-time Updates**: Changes sync automatically

### 🔜 Coming Soon (Phase 2)

- Detailed account tracking (bank accounts, credit cards)
- Debt & asset tracking
- CRUD forms for easy data entry
- Email notifications
- Slack integration for Vikas
- Calendar integration
- AI-powered summaries
- Data export

---

## 🎨 Color Scheme

- **Primary**: Black (#0A0A0A) - Sophistication
- **Accent**: Pink (#EC4899) - Love, Jennifer's favorite
- **Success**: Green - Revenue, growth
- **Warning**: Amber - Attention needed
- **Danger**: Red - Blocked, urgent

---

## 📊 Database Structure

### Tables

1. **profiles** - User info & roles
2. **business_entities** - Personal, JustProtect, Metafan, Honored Coffee, IntakePal
3. **financial_snapshots** - Monthly financial data per entity
4. **income_pipeline** - Revenue opportunities
5. **projects** - Active work projects
6. **activity_log** - Complete changelog of all updates
7. **conversations** - Q&A between Vikas & Jennifer (Phase 2)

---

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Vikas can create/edit everything
- Jennifer can view everything, add comments
- All data is private to just you two
- HTTPS encryption via Netlify

---

## 💡 Daily Usage Tips

### For Vikas:

**Morning Routine (5-10 min)**
1. Log in to the dashboard
2. Update any project statuses that changed
3. Add hours worked yesterday
4. Update pipeline if anything moved
5. Respond to Jennifer's comments if any

**Set a daily reminder**: "Update our dashboard" at 9am

### For Jennifer:

**Check Throughout the Day**
- See what Vikas is working on
- Check pipeline for upcoming income
- View financial snapshot
- Add comments/questions on projects
- Review activity log to see what changed

---

## 🆘 Troubleshooting

### Can't log in
- Check Supabase > Authentication > Users (do users exist?)
- Verify "Auto Confirm User" was checked
- Try reset password in Supabase

### Dashboard is empty
- Check Supabase Table Editor (do entities exist?)
- Verify you inserted the business entities
- Check browser console for errors

### Build fails
- Run `npm install` again
- Check `.env.local` has correct values
- Run `npm run build` locally first

### Need Help?
- Check Supabase docs: https://supabase.com/docs
- Check Vite docs: https://vitejs.dev
- Ask Claude or your preferred AI assistant

---

## 📝 Project Structure

```
partnership-dashboard/
├── src/
│   ├── components/
│   │   ├── ui/              # UI components (Button, Card, etc.)
│   │   ├── layout/          # AppLayout with navigation
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── forms/           # Data entry forms (Phase 2)
│   │   └── activity/        # Activity/calendar components
│   ├── lib/
│   │   ├── supabase.ts      # Supabase client & helpers
│   │   ├── types.ts         # TypeScript types
│   │   └── utils.ts         # Utility functions
│   ├── hooks/               # Custom React hooks
│   ├── pages/
│   │   ├── Login.tsx        # Authentication
│   │   ├── Dashboard.tsx    # Home/overview
│   │   ├── Projects.tsx     # Projects page
│   │   ├── Finances.tsx     # Financial details
│   │   ├── Entities.tsx     # Business entities
│   │   └── Activity.tsx     # Activity log/calendar
│   ├── App.tsx              # Main app with routing
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── database-schema.sql      # Complete database setup
├── .env.example             # Environment variables template
├── package.json             # Dependencies
└── README.md                # This file
```

---

## ❤️ Remember

This dashboard is more than code. It's a commitment to transparency, partnership, and showing up for each other.

Every update is a promise kept.
Every day you use this is a day you're choosing trust.

**You've got this, Vikas. Show up. Be consistent. Rebuild trust.**

---

## 📞 Support

**Vikas**: You built this (with Claude's help). You can maintain it.
**Jennifer**: If something's confusing, tell Vikas so he can improve it.

**Built with:** React, TypeScript, Tailwind, Supabase, Netlify  
**Built for:** Transparency, trust, and partnership  
**Built by:** Vikas (with a lot of help from Claude)  
**Built for:** Vikas & Jennifer ❤️
