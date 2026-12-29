-- Update existing content while retaining unrelated admin edits.
create or replace function pg_temp.update_service_details(value text) returns text
language plpgsql immutable as $$
begin
  value := replace(value, '917081129816', '919326479125');
  value := replace(value, '7081129816', '9326479125');
  value := replace(value, 'Mumbai mein Bandra West & East (Pali Hill, Carter Road, Linking Road, Hill Road, Turner Road, Bandstand, Bandra Reclamation, Kalanagar), BKC, Mahim Station, Khar Station, Matunga, Dharavi aur aas-paas ke areas.', 'Kurla West, Mumbai aur aas-paas ke areas.');
  value := replace(value, 'Bandra West & East (Pali Hill, Carter Road, Linking Road, Hill Road, Turner Road, Bandstand, Bandra Reclamation, Kalanagar), BKC, Mahim Station, Khar Station, Matunga, Dharavi and nearby areas in Mumbai.', 'Kurla West, Mumbai and nearby areas.');
  value := replace(value, 'Bandra West, Bandra East, BKC, Khar aur aas-paas ke areas mein.', 'Kurla West, Mumbai aur aas-paas ke areas mein.');
  value := replace(value, 'Bandra West, Bandra East, BKC, Khar and nearby areas.', 'Kurla West, Mumbai and nearby areas.');
  value := replace(value, 'Bandra West, Bandra East, Khar, Santacruz, and Mahim', 'Kurla West, Mumbai and nearby areas');
  value := replace(value, 'home AC servicing near Pali Hill, Linking Road, Carter Road, Khar West, Santacruz West, or commercial office AC service in BKC and Mahim', 'home or commercial office AC service in Kurla West, Mumbai');
  value := replace(value, 'Bandra, Khar, Santacruz, Mahim and Dadar, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra, Khar & Mahim, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra, Khar & Mahim', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra, Khar and Mahim, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra & BKC, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra, Mumbai. 33, Bazar Rd, Bandra West 400050.', 'Kurla West, Mumbai.');
  value := replace(value, 'Bandra West, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra, Mumbai', 'Kurla West, Mumbai');
  value := replace(value, 'Bandra West & Nearby', 'Kurla West, Mumbai & Nearby');
  value := replace(value, 'Bandra West & nearby', 'Kurla West, Mumbai & nearby');
  value := replace(value, 'Bandra West and nearby areas', 'Kurla West, Mumbai and nearby areas');
  value := replace(value, 'Bandra West and Nearby Areas', 'Kurla West, Mumbai and Nearby Areas');
  value := replace(value, 'Bandra and nearby areas', 'Kurla West, Mumbai and nearby areas');
  value := replace(value, 'Bandra West', 'Kurla West');
  value := replace(value, 'AC technician Bandra', 'AC technician Kurla West');
  value := replace(value, 'AC gas filling Bandra', 'AC gas filling Kurla West');
  value := replace(value, 'contract AC Bandra', 'contract AC Kurla West');
  value := replace(value, 'service Bandra', 'service Kurla West');
  value := replace(value, 'photos Bandra', 'photos Kurla West');
  return value;
end;
$$;

update public.site_settings set description = pg_temp.update_service_details(description) where description is distinct from pg_temp.update_service_details(description);
update public.hero_banners set description = pg_temp.update_service_details(description), subtitle = pg_temp.update_service_details(subtitle) where description is distinct from pg_temp.update_service_details(description) or subtitle is distinct from pg_temp.update_service_details(subtitle);
update public.homepage_sections set subtitle = pg_temp.update_service_details(subtitle) where subtitle is distinct from pg_temp.update_service_details(subtitle);
update public.highlights set title = pg_temp.update_service_details(title), text = pg_temp.update_service_details(text) where title is distinct from pg_temp.update_service_details(title) or text is distinct from pg_temp.update_service_details(text);
update public.about_values set text = pg_temp.update_service_details(text) where text is distinct from pg_temp.update_service_details(text);
update public.about_content set story_p1 = pg_temp.update_service_details(story_p1), areas_intro_1 = pg_temp.update_service_details(areas_intro_1), areas_intro_2 = pg_temp.update_service_details(areas_intro_2) where story_p1 is distinct from pg_temp.update_service_details(story_p1) or areas_intro_1 is distinct from pg_temp.update_service_details(areas_intro_1) or areas_intro_2 is distinct from pg_temp.update_service_details(areas_intro_2);
update public.services set service_area_text = pg_temp.update_service_details(service_area_text), seo_title = pg_temp.update_service_details(seo_title), seo_description = pg_temp.update_service_details(seo_description) where service_area_text is distinct from pg_temp.update_service_details(service_area_text) or seo_title is distinct from pg_temp.update_service_details(seo_title) or seo_description is distinct from pg_temp.update_service_details(seo_description);
update public.faqs set answer_hi = pg_temp.update_service_details(answer_hi), answer_en = pg_temp.update_service_details(answer_en) where answer_hi is distinct from pg_temp.update_service_details(answer_hi) or answer_en is distinct from pg_temp.update_service_details(answer_en);
update public.seo_settings set meta_title = pg_temp.update_service_details(meta_title), meta_description = pg_temp.update_service_details(meta_description), og_title = pg_temp.update_service_details(og_title), og_description = pg_temp.update_service_details(og_description) where meta_title is distinct from pg_temp.update_service_details(meta_title) or meta_description is distinct from pg_temp.update_service_details(meta_description) or og_title is distinct from pg_temp.update_service_details(og_title) or og_description is distinct from pg_temp.update_service_details(og_description);
update public.seo_settings set keywords = array(select pg_temp.update_service_details(item) from unnest(keywords) as item where item not in ('AC service Bandra East', 'AC service BKC', 'AC service Pali Hill', 'AC service Carter Road', 'AC service Linking Road', 'AC service Hill Road', 'AC service Turner Road', 'AC service Bandstand', 'AC service Bandra Reclamation', 'AC service Kalanagar', 'AC service Mahim Station', 'AC service Khar Station', 'AC service Matunga', 'AC service Dharavi'));
update public.services set seo_keywords = array(select pg_temp.update_service_details(item) from unnest(seo_keywords) as item);

update public.site_settings set
  phone = case when phone = '7081129816' then '9326479125' else phone end,
  whatsapp = case when whatsapp = '917081129816' then '919326479125' else whatsapp end,
  address_street = case when address_street = '33, Bazar Rd, Madam Wadi, Santosh Nagar' then '' else address_street end,
  address_area = case when address_area = 'Bandra West' then 'Kurla West' else address_area end,
  address_pincode = case when address_pincode = '400050' then '' else address_pincode end,
  nearby_areas = case when nearby_areas = '["Bandra East","BKC","Pali Hill","Carter Road","Linking Road","Hill Road","Turner Road","Bandstand","Bandra Reclamation","Kalanagar","Mahim Station","Khar Station","Matunga","Dharavi"]'::jsonb then '[]'::jsonb else nearby_areas end,
  locality_groups = case when locality_groups = '[{"name":"Bandra","places":["Bandra West","Bandra East","Bandra Kurla Complex (BKC)","Pali Hill","Carter Road","Bandstand","Hill Road","Turner Road","Linking Road","Bandra Reclamation","Kalanagar"]},{"name":"Khar & Santacruz","places":["Khar West","Khar East","Khar Station","Santacruz West","Santacruz East","Vile Parle"]},{"name":"Mahim & Dadar","places":["Mahim","Mahim Station","Dharavi","Matunga","Shivaji Park","Dadar West"]}]'::jsonb then '[{"name":"Kurla West","places":["Kurla West"]}]'::jsonb else locality_groups end
where id = 1;
