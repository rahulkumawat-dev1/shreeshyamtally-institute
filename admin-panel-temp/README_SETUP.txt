SHREE SHYAM TALLY INSTITUTE - ADMIN PANEL STARTER
================================================

This is a Next.js App Router starter for an admin panel UI with Supabase authentication.

IMPORTANT:
- It is a starter integration, not yet connected to your live courses/blog database or Google APIs.
- Keep your existing homepage files. Copy the admin files into your existing project.
- Your root app/layout.tsx currently renders institute SiteHeader/SiteFooter globally. Admin pages will inherit those until we adjust root layout safely.

1) Install packages from your project folder:
   npm install @supabase/ssr @supabase/supabase-js

2) Create a Supabase project at https://supabase.com
3) In Supabase Authentication, enable Email + Password.
4) Create an admin user from Supabase Auth.
5) Add these values to .env.local in your Next.js project:
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ADMIN_EMAIL=the-admin-email-you-created

6) Copy the provided files/folders into your existing project at the matching paths.
7) Restart the dev server:
   Ctrl+C
   npm run dev

8) Open:
   http://localhost:3000/admin/login

AUTH:
- Admin pages require a signed-in Supabase user whose email matches ADMIN_EMAIL.
- Do not put service-role keys in the browser or commit .env.local to GitHub.

NEXT CONNECTIONS:
- Course CRUD and Blog CRUD need database tables and storage buckets.
- Google Search Console and GA4 require Google OAuth/API setup and access permissions.
- Schema publishing should be done through your website's actual metadata/rendering code.
