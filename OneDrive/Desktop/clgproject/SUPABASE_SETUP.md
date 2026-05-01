# Supabase Setup Guide

## Step 1: Create Supabase Project

1. **Go to [Supabase](https://supabase.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Choose your organization** (or create one)
5. **Fill in project details:**
   - Name: `restaurant-platform`
   - Database Password: Generate a strong password (save it!)
   - Region: Choose closest to you
6. **Click "Create new project"** (takes 1-2 minutes)

## Step 2: Get Project Credentials

1. **Go to Settings → API** in your Supabase dashboard
2. **Copy the following values:**
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - **service_role key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

## Step 3: Update Environment Variables

Update your `server/.env` file:

```env
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_anon_public_key_here
SUPABASE_SERVICE_KEY=your_service_role_key_here
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

## Step 4: Create Database Tables

1. **Go to SQL Editor** in your Supabase dashboard
2. **Copy and paste** the contents of `server/database/schema.sql`
3. **Click "Run"** to create all tables and indexes

## Step 5: Test the Application

1. **Start the server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the client:**
   ```bash
   cd client
   npm start
   ```

3. **Open http://localhost:3000** in your browser

## Step 6: Verify Database Connection

The server should start without errors and show:
```
Server running on port 5000
✅ Supabase connected successfully!
```

## Troubleshooting

### If you see "tables may not exist yet"
- Make sure you ran the SQL schema in Step 4
- Check that your Supabase credentials are correct

### If you see connection errors
- Verify your SUPABASE_URL and keys are correct
- Make sure your Supabase project is active (not paused)

### If registration fails
- Check the browser console for errors
- Verify the database tables were created properly

## Database Schema Overview

The application creates these tables:
- **users** - Restaurant owners and customers
- **restaurants** - Restaurant information
- **menu_items** - Menu items for each restaurant
- **orders** - Customer orders
- **order_items** - Individual items in each order

## Next Steps

Once everything is working:
1. **Register as a restaurant owner** to get your RID
2. **Add some menu items**
3. **Register as a customer** and test ordering
4. **Check the owner dashboard** for order management

## Benefits of Supabase

✅ **No connection issues** (cloud-hosted PostgreSQL)  
✅ **Real-time capabilities** (for future features)  
✅ **Built-in authentication** (can be used later)  
✅ **Automatic API generation**  
✅ **Free tier** with generous limits  
✅ **Better performance** than MongoDB Atlas free tier