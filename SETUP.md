# Muffin Dashboard - Complete Setup Guide

## Quick Start (15 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Database

Your Supabase credentials are already in `.env.local`. Now set up the database:

1. Go to https://supabase.com/dashboard/project/osqyzsiuxfaqnghtlwuu
2. Click **SQL Editor** in the left sidebar
3. Click **New query**
4. Open `database-schema.sql` in this project
5. **Copy the ENTIRE file contents**
6. **Paste into SQL Editor**
7. Click **Run** (or press Cmd+Enter)
8. Wait for "Success" message

### Step 3: Create User Accounts

1. In Supabase, go to **Authentication > Users**
2. Click **Add user** > **Create new user**

**Create Vikas's account:**
- Email: `vikasbhatiauk@gmail.com`
- Password: (choose a secure password)
- ✅ **Auto Confirm User: CHECK THIS BOX**
- Click "Create user"
- **Copy the UUID** shown in the users list

**Create Jennifer's account:**
- Email: `jenniferlbhatia@gmail.com`
- Password: (choose a secure password)
- ✅ **Auto Confirm User: CHECK THIS BOX**
- Click "Create user"
- **Copy the UUID** shown in the users list

### Step 4: Insert Profiles & Entities

Go back to **SQL Editor** and run these queries (replace the UUIDs):

```sql
-- Insert Profiles (REPLACE THE UUIDs WITH ACTUAL ONES FROM STEP 3)
INSERT INTO public.profiles (id, email, full_name, role) VALUES
('PASTE-VIKAS-UUID-HERE', 'vikasbhatiauk@gmail.com', 'Vikas Bhatia', 'vikas'),
('PASTE-JENNIFER-UUID-HERE', 'jenniferlbhatia@gmail.com', 'Jennifer Bhatia', 'partner');

-- Insert Business Entities (REPLACE VIKAS-UUID)
INSERT INTO public.business_entities (name, entity_type, status, description, created_by) VALUES
('Personal', 'Personal', 'active', 'Personal finances and household', 'PASTE-VIKAS-UUID-HERE'),
('JustProtect Inc.', 'LLC', 'active', 'Cybersecurity consulting and risk management', 'PASTE-VIKAS-UUID-HERE'),
('Metafan LLC', 'LLC', 'active', 'Technology venture', 'PASTE-VIKAS-UUID-HERE'),
('Honored Coffee', 'Project', 'active', 'AI project', 'PASTE-VIKAS-UUID-HERE'),
('IntakePal', 'Project', 'active', 'AI project', 'PASTE-VIKAS-UUID-HERE');
```

### Step 5: Test Locally

```bash
npm run dev
```

Open http://localhost:5173

**Login with:**
- Vikas: `vikasbhatiauk@gmail.com` + your password
- OR Jennifer: `jenniferlbhatia@gmail.com` + her password

You should see the dashboard with 5 business entities!

---

## Deploy to Netlify (15 minutes)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Muffin Dashboard"
git branch -M main

# Create a new repo on GitHub called 'muffin-dashboard'
# Then connect and push:
git remote add origin https://github.com/YOUR-USERNAME/muffin-dashboard.git
git push -u origin main
```

### Step 2: Deploy on Netlify

1. Go to https://netlify.com and sign in
2. Click **Add new site** > **Import an existing project**
3. Choose **GitHub**
4. Select `muffin-dashboard` repository
5. Build settings should auto-detect:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **Add environment variables**:
   - `VITE_SUPABASE_URL` = `https://osqyzsiuxfaqnghtlwuu.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = (copy from `.env.local`)
7. Click **Deploy site**
8. Wait 2-3 minutes for build to complete
9. **Copy your live URL!**

### Step 3: Test Production

1. Open your Netlify URL
2. Test login with both accounts
3. Verify all pages work
4. Test on mobile

---

## Add Sample Data (Optional but Recommended)

### Add a Financial Snapshot

```sql
-- Get entity ID first
SELECT id, name FROM public.business_entities WHERE name = 'Personal';

-- Then insert snapshot (replace ENTITY-UUID and VIKAS-UUID)
INSERT INTO public.financial_snapshots (business_entity_id, month, cash_balance, money_in, money_out, notes, created_by)
VALUES ('ENTITY-UUID', '2025-01-01', 2500.00, 1000.00, 500.00, 'January snapshot', 'VIKAS-UUID');
```

### Add a Project

```sql
-- Get entity ID
SELECT id, name FROM public.business_entities WHERE name = 'JustProtect Inc.';

-- Insert project (replace ENTITY-UUID and VIKAS-UUID)
INSERT INTO public.projects (business_entity_id, title, description, status, estimated_revenue, time_invested_hours, created_by)
VALUES ('ENTITY-UUID', 'AI Consulting Project', 'Working with healthcare client on AI implementation', 'in_progress', 15000.00, 20, 'VIKAS-UUID');
```

### Add a Pipeline Item

```sql
-- Get entity ID
SELECT id, name FROM public.business_entities WHERE name = 'JustProtect Inc.';

-- Insert pipeline (replace ENTITY-UUID and VIKAS-UUID)
INSERT INTO public.income_pipeline (business_entity_id, client_name, description, stage, estimated_value, probability, expected_close_date, created_by)
VALUES ('ENTITY-UUID', 'Acme Corp', 'Security audit and consultation', 'proposal', 25000.00, 70, '2025-02-15', 'VIKAS-UUID');
```

---

## Troubleshooting

### "npm install" fails
```bash
rm -rf node_modules package-lock.json
npm install
```

### Can't log in
- Check Supabase > Authentication > Users
- Verify "Auto Confirm User" was checked
- Try password reset in Supabase dashboard

### Dashboard is empty
- Check Supabase > Table Editor
- Verify you ran ALL SQL commands
- Check browser console for errors (F12)

### Build fails
```bash
# Check for TypeScript errors
npm run build

# If errors, check the error messages and fix them
```

### Netlify deploy fails
- Check deploy logs in Netlify dashboard
- Verify environment variables are set correctly
- Make sure both variables start with `VITE_`

---

## Daily Usage

### For Vikas (5-10 min/day):

**Morning Routine:**
1. Log in to dashboard
2. Update project statuses
3. Add hours worked yesterday
4. Update pipeline if anything moved
5. Respond to Jennifer's comments

**Set phone reminder:** "Update Muffin Dashboard" at 9am daily

### For Jennifer:

**Check anytime:**
- See what Vikas is working on
- Check pipeline for upcoming income
- View financial snapshots
- Add comments/questions on projects
- Review activity log

---

## Next Steps (Phase 2)

After using for 1 week consistently:

- [ ] Add CRUD forms (no more SQL editing!)
- [ ] Enhanced activity calendar view
- [ ] Email notifications
- [ ] Detailed financial tracking (accounts, cards, debts)
- [ ] Mobile app version

---

## Support

**Need help?**
- Check this guide first
- Review `database-schema.sql` for data structure
- Check Supabase dashboard for errors
- Review browser console for frontend errors

**Built with:** React, TypeScript, Tailwind CSS, Supabase, Netlify
**Built for:** Transparency, trust, and partnership
