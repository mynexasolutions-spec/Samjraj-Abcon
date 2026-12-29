# Samraj admin setup

The admin dashboard is already implemented at `/admin`. It manages the existing
site content tables, blog, gallery media, enquiries, and SEO settings without
creating duplicate content modules.

## Apply the database migrations

In Supabase Dashboard → SQL Editor, run these files in order, one complete file
at a time:

1. `supabase/migrations/0001_schema.sql`
2. `supabase/migrations/0002_seed_content.sql`
3. `supabase/migrations/0003_admin_enhancements.sql`
4. `supabase/migrations/0004_service_area_text.sql`
5. `supabase/migrations/0005_kurla_contact_details.sql`

`0002_seed_content.sql` depends on every table created by `0001_schema.sql`.
Running `0002` by itself produces errors such as `relation ... does not exist`.
The seed is intended for a fresh schema; do not run it repeatedly on an already
seeded database because some content tables do not have natural unique keys.

## Create or reset the admin login

The email and password in `.env` do not create a Supabase Auth account. From the
project directory, run:

```powershell
npm run admin:create -- --email adminsamraj@gmail.com --password "Choose-a-strong-password"
```

This creates the Auth user if needed, confirms the email, updates the password
if the user already exists, and grants dashboard access through
`public.admin_users`.

Then open `/admin/login` and sign in with that email and password. To reset it,
run the same command with a new password. Do not commit passwords or service
role keys; keep them only in local/hosting environment variables.

## Required environment variables

Use these names in local development and deployment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only)
- `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT`
- `NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY`
- `IMAGEKIT_PRIVATE_KEY` (server-only)

The upload route validates file signatures, size, MIME type, and admin session
before sending media to ImageKit. Uploaded URLs and ImageKit file IDs are stored
with the relevant content rows in Supabase.
