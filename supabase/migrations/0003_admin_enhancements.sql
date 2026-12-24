-- Store ImageKit file IDs for SEO / social share images so admins can manage
-- replacements and deletions cleanly. Existing URL columns remain the source
-- of truth for rendering; these columns only track the uploaded media asset.

alter table public.services
  add column if not exists seo_og_image_file_id text;

alter table public.blog_posts
  add column if not exists seo_og_image_file_id text;

alter table public.seo_settings
  add column if not exists og_image_file_id text;
