-- Allow each service page to customize the area label shown on its image overlay.
alter table public.services
  add column if not exists service_area_text text;

update public.services
set service_area_text = 'Bandra West & nearby'
where service_area_text is null or btrim(service_area_text) = '';
