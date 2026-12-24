// Generates supabase/migrations/0002_seed_content.sql from the existing static site content.
// Run: node --experimental-default-type=module scripts/generate-seed.mjs
import { writeFileSync } from "node:fs";
import { services, processSteps, symptoms } from "../src/data/services.js";
import { highlights, amcPlans, amcBenefits, values, reasons, amcPerks, moreFaqs, faqs } from "../src/data/content.js";
import { site, localityGroups } from "../src/data/site.js";
import { images } from "../src/data/images.js";

const seo = {
  description:
    "AC service, repair & installation for all brands in Bandra, Khar & Mahim, Mumbai. Jet cleaning, gas filling, PCB repair & AMC. Call 7081129816.",
  keywords: [
    "Samraj AC Service",
    "AC service Bandra West",
    "AC repair Mumbai",
    "AC installation Mumbai",
    "AC gas filling Bandra",
    "AC jet cleaning Mumbai",
    "AC AMC Mumbai",
    "split AC service",
    "window AC repair",
    ...site.nearbyAreas.map((a) => `AC service ${a}`),
  ],
};

const q = (v) => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
};
const j = (v) => `${q(JSON.stringify(v))}::jsonb`;
const arr = (v) => `array[${v.map(q).join(",")}]::text[]`;

const out = [];
const line = (s = "") => out.push(s);

line("-- Seed content generated from the original static data files.");
line("-- Apply after 0001_schema.sql. Safe on a fresh database.");
line();

// ── site_settings ──
line("insert into public.site_settings (id, business_name, short_name, tagline, description, phone, phone2, whatsapp, email, google_url, facebook_url, website_url, logo_url, logo_alt, address_street, address_area, address_city, address_state, address_pincode, nearby_areas, locality_groups, whatsapp_messages, footer_copyright, footer_disclaimer, footer_tagline) values (");
line(`  1, ${q(site.name)}, ${q(site.shortName)}, ${q(site.tagline)}, ${q(seo.description)}, ${q(site.phone)}, ${q(site.phone2)}, ${q(site.whatsapp)}, ${q(site.email)}, ${q(site.googleUrl)}, ${q(site.facebookUrl)}, ${q(site.url)}, ${q(images.logo.src)}, ${q(images.logo.alt)}, ${q(site.address.street)}, ${q(site.address.area)}, ${q(site.address.city)}, ${q(site.address.state)}, ${q(site.address.pincode)},`);
line(`  ${j(site.nearbyAreas)}, ${j(localityGroups)}, ${j({ book: "Hi Samraj AC Service! I would like to book an AC service.", amc: "Hi Samraj AC Service! I would like to know about your AMC (Annual Maintenance Contract) plans." })}, ${q("Samraj Ac Service")}, ${q("Brand names and logos belong to their respective owners. We are an independent AC service provider.")}, ${q("AC Service, Repair & Installation in Mumbai")}`);
line(") on conflict (id) do nothing;");
line();

// ── social_links ──
line("insert into public.social_links (platform, label, url, icon, sort_order, is_active) values");
line(`  ('google', 'Google Business Profile', ${q(site.googleUrl)}, 'google', 1, true),`);
line(`  ('facebook', 'Facebook', ${q(site.facebookUrl)}, 'facebook', 2, true);`);
line();

// ── hero_banners ──
const banners = [
  ["home", "Professional & Reliable", null, "AC Service,\nRepair & Installation\nin", "Mumbai", "All Brand AC Service at Your Doorstep – Fast, Affordable & Trusted.", "/images/hero-banner-hd.webp", "Split AC blowing cool air", "/images/hero-mobile.webp", "Book AC Service", "Call Now"],
  ["about", "About Us", null, "Your Trusted\nAC Service Partner\nin", "Mumbai", "A local AC service team from Bandra West, Mumbai — keeping homes, offices and shops cool with honest, on-time service.", "/images/pages/about-banner.webp", "Split AC blowing cool air in a bright living room", null, "Book AC Service", "Call Now"],
  ["services", "All Brands · Split & Window AC", null, "Our AC", "Services", "From a quick jet cleaning to PCB repair and new installation — trained technicians at your doorstep in Bandra West and nearby areas.", "/images/pages/services-banner.webp", "Split AC cooling a bright living room", null, "Book Now", "Call Now"],
  ["contact", "We're Here to Help", null, "Contact", "Us", "Call, WhatsApp or email us — a technician can reach your doorstep the same day in Bandra West and nearby areas.", "/images/pages/contact-technician-v2.webp", "Samraj AC Service technician ringing a doorbell for an AC service visit", null, "Book Now", "Call Now"],
  ["amc-plans", "Annual Maintenance Contract", null, "AC AMC", "Plans", "Keep your AC in top condition all year round. We schedule every service for you — you just enjoy the cooling.", "/images/pages/amc-technician-v2.webp", "Samraj AC Service technician servicing an outdoor AC unit", null, "Book AMC Now", "Call Now"],
  ["faqs", "Help Centre", null, "Frequently Asked", "Questions", "Everything you want to know about our AC services, booking, pricing and AMC plans.", "/images/pages/faq-ac-tools-v2.webp", "Opened split AC with a multimeter and a Samraj AC Service tool bag", null, "Book AC Service", "Call Now"],
  ["gallery", "Our Work", null, "Service", "Gallery", "Real photos and videos from AC service jobs across Bandra and nearby areas.", "/images/pages/commercial.webp", "Technician servicing a rooftop VRV AC system", null, "Book AC Service", "Call Now"],
  ["blog", "AC Care Journal", null, "AC Care", "Blog", "Practical tips, maintenance guides and repair advice from our technicians.", "/images/service-jet-cleaning-hd.webp", "Technician jet cleaning an AC indoor unit", null, "Book AC Service", "Call Now"],
];
line("insert into public.hero_banners (placement, badge, badge_icon, title, highlight, description, image_url, image_alt, mobile_image_url, primary_cta_label, secondary_cta_label, is_active, sort_order) values");
line(banners.map((b, i) => `  (${q(b[0])}, ${q(b[1])}, ${q(b[2])}, ${q(b[3])}, ${q(b[4])}, ${q(b[5])}, ${q(b[6])}, ${q(b[7])}, ${q(b[8])}, ${q(b[9])}, ${q(b[10])}, true, ${i + 1})`).join(",\n") + ";");
line();

// ── homepage_sections ──
const sections = [
  ["hero", "Hero Banner", true, null, null, null, null, 1],
  ["highlights", "Highlights Strip", true, null, null, null, null, 2],
  ["services", "Services Grid", true, null, "Our AC", "Services", "Complete AC Solutions for Homes, Offices and Shops.", 3],
  ["brands", "Brands Covered", true, "We service all major brands", "All AC", "Brands Covered", "Split and Window AC – Service, Repair & Installation", 4],
  ["why_choose", "Why Choose Us", true, null, "Why Choose", "Samraj AC Service?", null, 5],
  ["testimonials", "Testimonials", true, null, "What Our", "Customers Say", "Real feedback from homes and offices we serve.", 6],
  ["amc_banner", "AMC Banner", true, null, "Annual Maintenance", "Contract (AMC)", "Keep your AC in top condition all year round with our affordable AMC plans.", 7],
  ["faqs", "Home FAQs", true, null, "Frequently Asked", "Questions", "Quick answers to common queries.", 8],
  ["book_cta", "Book CTA Band", true, null, "Book Your AC Service Today!", null, "Fast, Reliable & Professional AC Service\nin Bandra West, Mumbai and Nearby Areas.", 9],
  ["contact", "Contact & Map", true, null, "Get in Touch", null, null, 10],
];
line("insert into public.homepage_sections (section_key, label, is_visible, eyebrow, title, highlight, subtitle, sort_order) values");
line(sections.map((s) => `  (${q(s[0])}, ${q(s[1])}, ${q(s[2])}, ${q(s[3])}, ${q(s[4])}, ${q(s[5])}, ${q(s[6])}, ${s[7]})`).join(",\n") + ";");
line();

// ── highlights ──
line("insert into public.highlights (icon, title, text, sort_order, is_active) values");
line(highlights.map((h, i) => `  (${q(h.icon)}, ${q(h.title)}, ${q(h.text)}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── brands ──
const brands = [
  { name: "Voltas", file: "voltas", h: "h-8 sm:h-9" },
  { name: "LG", file: "lg", h: "h-11 sm:h-12" },
  { name: "Samsung", file: "samsung", h: "h-9 sm:h-10" },
  { name: "Daikin", file: "daikin", h: "h-7 sm:h-8" },
  { name: "Hitachi", file: "hitachi", h: "h-6 sm:h-7" },
  { name: "Carrier", file: "carrier", h: "h-11 sm:h-12" },
  { name: "Blue Star", file: "bluestar", h: "h-7 sm:h-8" },
];
line("insert into public.brands (name, logo_url, logo_alt, height_class, sort_order, is_active) values");
line(brands.map((b, i) => `  (${q(b.name)}, ${q(`/images/brands/${b.file}.webp`)}, ${q(`${b.name} AC`)}, ${q(b.h)}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── reasons ──
line("insert into public.reasons (text, sort_order, is_active) values");
line(reasons.map((r, i) => `  (${q(r)}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── amc plans / benefits / perks ──
line("insert into public.amc_plans (name, for_whom, visits, features, is_popular, sort_order, is_active) values");
line(amcPlans.map((p, i) => `  (${q(p.name)}, ${q(p.for)}, ${q(p.visits)}, ${j(p.features)}, ${q(Boolean(p.popular))}, ${i + 1}, true)`).join(",\n") + ";");
line();
line("insert into public.amc_benefits (icon, title, text, sort_order, is_active) values");
line(amcBenefits.map((b, i) => `  (${q(b.icon)}, ${q(b.title)}, ${q(b.text)}, ${i + 1}, true)`).join(",\n") + ";");
line();
line("insert into public.amc_perks (icon, label_1, label_2, sort_order, is_active) values");
line(amcPerks.map((p, i) => `  (${q(p.icon)}, ${q(p.label[0])}, ${q(p.label[1])}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── about_content ──
line("insert into public.about_content (id, story_eyebrow, story_title, story_highlight, story_p1, story_p2, story_promise, story_image_url, story_image_alt, values_eyebrow, values_title, values_highlight, values_subtitle, areas_title, areas_highlight, areas_subtitle, areas_intro_1, areas_intro_2) values (");
line(`  1, ${q("Our Story")}, ${q("Cooling Mumbai,")}, ${q("One AC at a Time")},`);
line(`  ${q(`${site.name} provides doorstep AC service, repair, installation and maintenance across Bandra West and nearby areas. We work on split and window ACs of every major brand — Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star and more.`)},`);
line(`  ${q("Our promise is simple: leave your AC cooling like new, and leave you with no surprises.")},`);
line(`  ${q("Our promise is simple: leave your AC cooling like new, and leave you with no surprises.")},`);
line(`  ${q("/images/pages/contact-technician-v2.webp")}, ${q("Samraj AC Service technician arriving for a service visit")},`);
line(`  ${q("Our Values")}, ${q("What We")}, ${q("Stand For")}, ${q("The reasons customers call us again.")},`);
line(`  ${q("AC Services")}, ${q("Near You")}, ${q("What we do and where we do it.")},`);
line(`  ${q(`${site.name} offers fast, reliable, and affordable doorstep AC repair and maintenance across Bandra West, Bandra East, Khar, Santacruz, and Mahim. Our expert technicians specialize in Split AC Foam Jet Service, Window AC repair, Cassette AC maintenance, AC gas refilling (R32, R410A, R22), water leakage fixes, PCB repair, and new AC installation.`)},`);
line(`  ${q(`Whether you need home AC servicing near Pali Hill, Linking Road, Carter Road, Khar West, Santacruz West, or commercial office AC service in BKC and Mahim, we provide same-day service with genuine spare parts. Call ${site.name} today for quick cooling solutions!`)}`);
line(");");
line();

// ── about_values ──
line("insert into public.about_values (icon, title, text, sort_order, is_active) values");
line(values.map((v, i) => `  (${q(v.icon)}, ${q(v.title)}, ${q(v.text)}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── audience_cards ──
line("insert into public.audience_cards (tag, icon, title, text, points, cta_label, cta_href, image_url, image_alt, sort_order, is_active) values");
line(`  (${q("Residential")}, ${q("house")}, ${q("For Your Home")}, ${q("Flats, bungalows and apartments — keep every room cool and comfortable.")}, ${j(["Split & window AC", "Service, repair & installation", "Jet cleaning & gas filling"])}, ${q("Book a Home Visit")}, ${q("/contact#book")}, ${q("/images/pages/happy-family.webp")}, ${q("AC service for your home in Mumbai")}, 1, true),`);
line(`  (${q("Commercial")}, ${q("building")}, ${q("For Offices & Shops")}, ${q("Offices, shops and showrooms — dependable cooling with less downtime.")}, ${j(["Multiple-AC servicing", "AMC plans for regular care", "Priority breakdown visits"])}, ${q("See AMC Plans")}, ${q("/amc-plans")}, ${q("/images/pages/commercial-rooftop.webp")}, ${q("AC service for offices and shops in Mumbai")}, 2, true);`);
line();

// ── services ──
line("insert into public.services (slug, title, icon, short, tagline, intro, card_image_url, card_image_alt, card_cutout, card_icon_in_image, hero_image_url, hero_image_alt, hero_aspect, hero_position, includes, signs, is_published, sort_order) values");
line(services.map((s, i) => {
  const card = images[s.card] || {};
  return `  (${q(s.slug)}, ${q(s.title)}, ${q(s.icon)}, ${q(s.short)}, ${q(s.tagline)}, ${q(s.intro)}, ${q(card.src)}, ${q(card.alt)}, ${q(Boolean(card.cutout))}, ${q(Boolean(card.iconInImage))}, ${q(s.hero)}, ${q(`${s.title} - Samraj AC Service technician at work`)}, ${q(s.heroAspect || null)}, ${q(s.heroPosition || null)}, ${j(s.includes)}, ${j(s.signs)}, true, ${i + 1})`;
}).join(",\n") + ";");
line();

// ── faqs ──
const faqRows = [];
faqs.forEach((f, i) => faqRows.push(`  (null, ${q("General")}, 0, ${q(f.q)}, ${q(f.a)}, ${q(f.qEn)}, ${q(f.aEn)}, ${i + 1}, true)`));
Object.entries(moreFaqs).forEach(([cat, items], ci) => {
  items.forEach((f, i) => faqRows.push(`  (null, ${q(cat)}, ${ci + 1}, ${q(f.q)}, ${q(f.a)}, ${q(f.qEn)}, ${q(f.aEn)}, ${i + 1}, true)`));
});
services.forEach((s) => {
  s.faqs.forEach((f, i) => faqRows.push(`  ((select id from public.services where slug = ${q(s.slug)}), ${q("Service")}, 0, ${q(f.q)}, ${q(f.a)}, ${q(f.qEn)}, ${q(f.aEn)}, ${i + 1}, true)`));
});
// AMC page extra questions (shown on /amc-plans)
const amcFaqs = [
  faqs[3],
  { q: "AMC mein kitni services milti hain?", a: "Plan ke hisaab se saal mein 2, 3 ya 4 scheduled services. Aapke AC ki ginti aur use ke hisaab se plan suggest karte hain.", qEn: "How many services are included in an AMC?", aEn: "2, 3 or 4 scheduled services a year, depending on the plan. We suggest one based on the number of ACs and how much you use them." },
  { q: "Kya ek se zyada AC ka AMC le sakte hain?", a: "Ji haan, ghar, office ya dukaan ke saare ACs ek hi plan mein cover ho sakte hain.", qEn: "Can I take one AMC for more than one AC?", aEn: "Yes, all the ACs in your home, office or shop can be covered in one plan." },
];
amcFaqs.forEach((f, i) => faqRows.push(`  (null, ${q("AMC Plans")}, 3, ${q(f.q)}, ${q(f.a)}, ${q(f.qEn)}, ${q(f.aEn)}, ${i + 1}, true)`));
line("insert into public.faqs (service_id, category, category_order, question_hi, answer_hi, question_en, answer_en, sort_order, is_published) values");
line(faqRows.join(",\n") + ";");
line();

// ── process_steps ──
line("insert into public.process_steps (title, text, image_url, image_alt, sort_order, is_active) values");
line(processSteps.map((p, i) => `  (${q(p.title)}, ${q(p.text)}, ${q(p.image)}, ${q(p.title)}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── symptoms ──
line("insert into public.symptoms (title, text, image_url, image_alt, service_id, sort_order, is_active) values");
line(symptoms.map((s, i) => `  (${q(s.title)}, ${q(s.text)}, ${q(s.image)}, ${q(s.title)}, (select id from public.services where slug = ${q(s.slug)}), ${i + 1}, true)`).join(",\n") + ";");
line();

// ── blog categories ──
line("insert into public.blog_categories (name, slug, description, sort_order) values");
line(`  ('AC Care Tips', 'ac-care-tips', 'Practical tips to keep your AC cooling efficiently.', 1),`);
line(`  ('Maintenance Guides', 'maintenance-guides', 'Service schedules, AMC advice and seasonal checklists.', 2),`);
line(`  ('Repair Insights', 'repair-insights', 'Common AC problems, causes and how technicians fix them.', 3);`);
line();

// ── gallery seed items (existing site photos) ──
const gallery = [
  ["AC Jet Cleaning", "Deep foam and high-pressure jet wash of a split AC indoor unit.", "/images/service-jet-cleaning-hd.webp", "Technician jet cleaning an AC indoor unit", "AC Cleaning"],
  ["AC Gas Filling", "Pressure check, leak test and refrigerant refill using manifold gauges.", "/images/service-gas-filling-hd.webp", "Pressure gauges used for AC gas filling", "Repair"],
  ["PCB & Cooling Repair", "Board-level testing and repair of an AC PCB.", "/images/service-pcb-repair-hd.webp", "Technician testing an AC PCB board", "Repair"],
  ["Water Leakage Solution", "Drain and coil work to stop water dripping from the indoor unit.", "/images/service-water-leakage-hd.webp", "Split AC indoor unit leaking water", "Repair"],
  ["New AC Installation", "Neat split AC installation with copper piping and vacuum test.", "/images/pages/installation-setup.webp", "Split AC being installed with a spirit level, ladder and tool box", "Installation"],
  ["Cassette AC Deep Cleaning", "Ceiling cassette service for offices and showrooms.", "/images/pages/cassette-ac.webp", "Technician cleaning a ceiling cassette AC in an office", "AC Cleaning"],
  ["Rooftop VRV / VRF Service", "Commercial rooftop VRV system inspection and servicing.", "/images/pages/commercial-rooftop.webp", "Technician servicing a rooftop VRV AC system", "Commercial"],
  ["AC Shifting Setup", "Safe gas pump-down, uninstallation and reinstallation.", "/images/pages/shifting-setup.webp", "AC outdoor unit with pipes, vacuum pump and gauge set ready for shifting", "Installation"],
  ["Anti-Rust Coating", "Protective coating on outdoor unit coils against humid sea air.", "/images/pages/anti-rust.webp", "Technician spraying a protective coating on an AC outdoor unit coil", "AC Cleaning"],
  ["Office AC Service", "Complete deep service for office and commercial ACs.", "/images/pages/commercial.webp", "Technician servicing a rooftop VRV AC system", "Commercial"],
  ["Technician at Your Doorstep", "Our technician arriving for a same-day service visit.", "/images/pages/contact-technician-v2.webp", "Samraj AC Service technician ringing a doorbell for an AC service visit", "Service Visit"],
  ["AC Sanitization", "Coil and blower sanitization for fresh, odour-free air.", "/images/pages/sanitization.webp", "Technician spraying sanitizer on an open split AC coil", "AC Cleaning"],
];
line("insert into public.gallery_items (title, description, media_type, url, alt_text, category, sort_order, is_published) values");
line(gallery.map((g, i) => `  (${q(g[0])}, ${q(g[1])}, 'image', ${q(g[2])}, ${q(g[3])}, ${q(g[4])}, ${i + 1}, true)`).join(",\n") + ";");
line();

// ── seo_settings ──
const ogDefault = "/opengraph-image.jpg";
const seoRows = [
  ["home", "Home", "/", "Samraj AC Service | AC Repair in Bandra, Mumbai", seo.description, seo.keywords, "/", true, "Samraj AC Service | AC Repair in Bandra, Mumbai", seo.description, ogDefault, "Samraj AC Service", true, true],
  ["about", "About Us", "/about", "About Us – AC Service in Bandra, Khar & Mahim", "AC cleaning, gas filling, repair, installation, shifting & AMC for all brands in Bandra, Khar, Santacruz, Mahim and Dadar, Mumbai.", ["About Samraj AC Service", "AC service Bandra West", "AC repair Mumbai", "AC technician Bandra"], "/about", false, "About Samraj AC Service | Bandra, Khar & Mahim", "AC cleaning, gas filling, repair, installation, shifting & AMC for all brands in Bandra, Khar, Santacruz, Mahim and Dadar, Mumbai.", ogDefault, "Samraj AC Service", true, true],
  ["amc-plans", "AMC Plans", "/amc-plans", "AC AMC Plans – Annual Maintenance Contract", "AC annual maintenance contracts (AMC) for homes, offices and shops in Bandra, Mumbai: scheduled servicing and priority breakdown visits.", ["AC AMC plans Mumbai", "Annual maintenance contract AC Bandra", "AC service contract Mumbai"], "/amc-plans", false, "AC AMC Plans – Annual Maintenance Contract", "AC annual maintenance contracts (AMC) for homes, offices and shops in Bandra, Mumbai: scheduled servicing and priority breakdown visits.", ogDefault, "Samraj AC Service", true, true],
  ["contact", "Contact", "/contact", "Contact Us – Book AC Service", `Call ${site.phone} or WhatsApp to book AC service, repair or installation in Bandra, Mumbai. 33, Bazar Rd, Bandra West 400050.`, ["Contact Samraj AC Service", "Book AC service Bandra", "AC repair phone number Mumbai"], "/contact", false, "Contact Samraj AC Service – Book AC Service", `Call ${site.phone} or WhatsApp to book AC service, repair or installation in Bandra, Mumbai.`, ogDefault, "Samraj AC Service", true, true],
  ["faqs", "FAQs", "/faqs", "AC Service FAQs", "Answers about AC service, gas filling, repair, installation, AMC plans, booking and pricing in Bandra West, Mumbai.", ["AC service FAQs", "AC gas filling questions", "AC AMC questions Mumbai"], "/faqs", false, "AC Service FAQs | Samraj AC Service", "Answers about AC service, gas filling, repair, installation, AMC plans, booking and pricing in Bandra West, Mumbai.", ogDefault, "Samraj AC Service", true, true],
  ["services", "Services", "/services", "AC Services in Bandra West, Mumbai", "AC cleaning, gas filling, repair, installation, VRV/ductable and cassette AC service for all brands in Bandra & BKC, Mumbai. Same-day visits.", ["AC services Bandra West", "AC repair services Mumbai", "VRV VRF AC service Mumbai", "Cassette AC service Mumbai"], "/services", false, "AC Services in Bandra West, Mumbai", "AC cleaning, gas filling, repair, installation, VRV/ductable and cassette AC service for all brands in Bandra & BKC, Mumbai. Same-day visits.", ogDefault, "Samraj AC Service", true, true],
  ["gallery", "Gallery", "/gallery", "AC Service Gallery – Photos & Videos", "Photos and videos of AC jet cleaning, gas filling, PCB repair, installation and AMC work by Samraj AC Service in Bandra, Mumbai.", ["AC service gallery", "AC repair photos Bandra", "AC cleaning video Mumbai"], "/gallery", false, "AC Service Gallery | Samraj AC Service", "Photos and videos of AC jet cleaning, gas filling, PCB repair, installation and AMC work by Samraj AC Service in Bandra, Mumbai.", ogDefault, "Samraj AC Service", true, true],
  ["blog", "Blog", "/blog", "AC Care Blog & Tips", "Practical AC care tips, maintenance guides and repair advice from Samraj AC Service in Bandra, Mumbai.", ["AC maintenance tips", "AC repair guide", "AC service blog Mumbai"], "/blog", false, "AC Care Blog & Tips | Samraj AC Service", "Practical AC care tips, maintenance guides and repair advice from Samraj AC Service in Bandra, Mumbai.", ogDefault, "Samraj AC Service", true, true],
];
line("insert into public.seo_settings (page_key, page_label, path, meta_title, meta_description, keywords, canonical_url, title_absolute, og_title, og_description, og_image_url, og_image_alt, robots_index, robots_follow) values");
line(seoRows.map((r) => `  (${q(r[0])}, ${q(r[1])}, ${q(r[2])}, ${q(r[3])}, ${q(r[4])}, ${arr(r[5])}, ${q(r[6])}, ${q(r[7])}, ${q(r[8])}, ${q(r[9])}, ${q(r[10])}, ${q(r[11])}, ${q(r[12])}, ${q(r[13])})`).join(",\n") + ";");
line();

writeFileSync(new URL("../supabase/migrations/0002_seed_content.sql", import.meta.url), out.join("\n"));
console.log("Wrote 0002_seed_content.sql (" + out.length + " lines)");
