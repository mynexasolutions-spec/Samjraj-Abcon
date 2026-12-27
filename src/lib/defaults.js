// Fallback content mirroring the original static site (raw DB row shape).
// Used when Supabase is unreachable or a table is empty due to a connection failure,
// so the public site keeps working exactly as before.
import { services as staticServices, processSteps as staticProcessSteps, symptoms as staticSymptoms } from "@/data/services";
import {
  highlights as staticHighlights,
  amcPlans as staticAmcPlans,
  amcBenefits as staticAmcBenefits,
  values as staticValues,
  reasons as staticReasons,
  amcPerks as staticAmcPerks,
  moreFaqs as staticMoreFaqs,
  faqs as staticFaqs,
} from "@/data/content";
import { site as staticSite, localityGroups } from "@/data/site";
import { images } from "@/data/images";

export const defaultSettings = {
  id: 1,
  business_name: staticSite.name,
  short_name: staticSite.shortName,
  tagline: staticSite.tagline,
  description:
    "AC service, repair & installation for all brands in Bandra, Khar & Mahim, Mumbai. Jet cleaning, gas filling, PCB repair & AMC. Call 7081129816.",
  phone: staticSite.phone,
  phone2: staticSite.phone2,
  whatsapp: staticSite.whatsapp,
  email: staticSite.email,
  google_url: staticSite.googleUrl,
  facebook_url: staticSite.facebookUrl,
  instagram_url: null,
  youtube_url: null,
  website_url: staticSite.url,
  logo_url: images.logo.src,
  logo_alt: images.logo.alt,
  address_street: staticSite.address.street,
  address_area: staticSite.address.area,
  address_city: staticSite.address.city,
  address_state: staticSite.address.state,
  address_pincode: staticSite.address.pincode,
  nearby_areas: staticSite.nearbyAreas,
  locality_groups: localityGroups,
  whatsapp_messages: {
    book: "Hi Samraj AC Service! I would like to book an AC service.",
    amc: "Hi Samraj AC Service! I would like to know about our AMC (Annual Maintenance Contract) plans.",
  },
  footer_copyright: "Samraj Ac Service",
  footer_disclaimer:
    "Brand names and logos belong to their respective owners. We are an independent AC service provider.",
  footer_tagline: "AC Service, Repair & Installation in Mumbai",
};

export const defaultSocialLinks = [
  { id: 1, platform: "google", label: "Google Business Profile", url: staticSite.googleUrl, icon: "google", sort_order: 1, is_active: true },
  { id: 2, platform: "facebook", label: "Facebook", url: staticSite.facebookUrl, icon: "facebook", sort_order: 2, is_active: true },
];

export const defaultHeroBanners = [
  {
    id: 1, placement: "home", badge: "Professional & Reliable", badge_icon: null,
    title: "AC Service,\nRepair & Installation\nin", highlight: "Mumbai",
    description: "All Brand AC Service at Your Doorstep – Fast, Affordable & Trusted.",
    image_url: "/images/hero-banner-hd.webp", image_alt: "Split AC blowing cool air",
    mobile_image_url: "/images/hero-mobile.webp", mobile_image_alt: null,
    primary_cta_label: "Book AC Service", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 1,
  },
  {
    id: 2, placement: "about", badge: "About Us", badge_icon: null,
    title: "Your Trusted\nAC Service Partner\nin", highlight: "Mumbai",
    description: "A local AC service team from Bandra West, Mumbai — keeping homes, offices and shops cool with honest, on-time service.",
    image_url: "/images/pages/about-banner.webp", image_alt: "Split AC blowing cool air in a bright living room",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book AC Service", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 2,
  },
  {
    id: 3, placement: "services", badge: "All Brands · Split & Window AC", badge_icon: null,
    title: "Our AC", highlight: "Services",
    description: "From a quick jet cleaning to PCB repair and new installation — trained technicians at your doorstep in Bandra West and nearby areas.",
    image_url: "/images/pages/services-banner.webp", image_alt: "Split AC cooling a bright living room",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book Now", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 3,
  },
  {
    id: 4, placement: "contact", badge: "We're Here to Help", badge_icon: null,
    title: "Contact", highlight: "Us",
    description: "Call, WhatsApp or email us — a technician can reach your doorstep the same day in Bandra West and nearby areas.",
    image_url: "/images/pages/contact-technician-v2.webp", image_alt: "Samraj AC Service technician ringing a doorbell for an AC service visit",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book Now", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 4,
  },
  {
    id: 5, placement: "amc-plans", badge: "Annual Maintenance Contract", badge_icon: null,
    title: "AC AMC", highlight: "Plans",
    description: "Keep your AC in top condition all year round. We schedule every service for you — you just enjoy the cooling.",
    image_url: "/images/pages/amc-technician-v2.webp", image_alt: "Samraj AC Service technician servicing an outdoor AC unit",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book AMC Now", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 5,
  },
  {
    id: 6, placement: "faqs", badge: "Help Centre", badge_icon: null,
    title: "Frequently Asked", highlight: "Questions",
    description: "Everything you want to know about our AC services, booking, pricing and AMC plans.",
    image_url: "/images/pages/faq-ac-tools-v2.webp", image_alt: "Opened split AC with a multimeter and a Samraj AC Service tool bag",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book AC Service", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 6,
  },
  {
    id: 7, placement: "gallery", badge: "Our Work", badge_icon: null,
    title: "Service", highlight: "Gallery",
    description: "Real photos and videos from AC service jobs across Bandra and nearby areas.",
    image_url: "/images/pages/commercial.webp", image_alt: "Technician servicing a rooftop VRV AC system",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book AC Service", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 7,
  },
  {
    id: 8, placement: "blog", badge: "AC Care Journal", badge_icon: null,
    title: "AC Care", highlight: "Blog",
    description: "Practical tips, maintenance guides and repair advice from our technicians.",
    image_url: "/images/service-jet-cleaning-hd.webp", image_alt: "Technician jet cleaning an AC indoor unit",
    mobile_image_url: null, mobile_image_alt: null, primary_cta_label: "Book AC Service", primary_cta_href: null,
    secondary_cta_label: "Call Now", secondary_cta_href: null, is_active: true, sort_order: 8,
  },
];

export const defaultSections = [
  { id: 1, section_key: "hero", label: "Hero Banner", is_visible: true, eyebrow: null, title: null, highlight: null, subtitle: null, sort_order: 1 },
  { id: 2, section_key: "highlights", label: "Highlights Strip", is_visible: true, eyebrow: null, title: null, highlight: null, subtitle: null, sort_order: 2 },
  { id: 3, section_key: "services", label: "Services Grid", is_visible: true, eyebrow: null, title: "Our AC", highlight: "Services", subtitle: "Complete AC Solutions for Homes, Offices and Shops.", sort_order: 3 },
  { id: 4, section_key: "brands", label: "Brands Covered", is_visible: true, eyebrow: "We service all major brands", title: "All AC", highlight: "Brands Covered", subtitle: "Split and Window AC – Service, Repair & Installation", sort_order: 4 },
  { id: 5, section_key: "why_choose", label: "Why Choose Us", is_visible: true, eyebrow: null, title: "Why Choose", highlight: "Samraj AC Service?", subtitle: null, sort_order: 5 },
  { id: 6, section_key: "testimonials", label: "Testimonials", is_visible: true, eyebrow: null, title: "What Our", highlight: "Customers Say", subtitle: "Real feedback from homes and offices we serve.", sort_order: 6 },
  { id: 7, section_key: "amc_banner", label: "AMC Banner", is_visible: true, eyebrow: null, title: "Annual Maintenance", highlight: "Contract (AMC)", subtitle: "Keep your AC in top condition all year round with our affordable AMC plans.", sort_order: 7 },
  { id: 8, section_key: "faqs", label: "Home FAQs", is_visible: true, eyebrow: null, title: "Frequently Asked", highlight: "Questions", subtitle: "Quick answers to common queries.", sort_order: 8 },
  { id: 9, section_key: "book_cta", label: "Book CTA Band", is_visible: true, eyebrow: null, title: "Book Your AC Service Today!", highlight: null, subtitle: "Fast, Reliable & Professional AC Service\nin Bandra West, Mumbai and Nearby Areas.", sort_order: 9 },
  { id: 10, section_key: "contact", label: "Contact & Map", is_visible: true, eyebrow: null, title: "Get in Touch", highlight: null, subtitle: null, sort_order: 10 },
];

export const defaultHighlights = staticHighlights.map((h, i) => ({
  id: i + 1, icon: h.icon, title: h.title, text: h.text, sort_order: i + 1, is_active: true,
}));

const staticBrands = [
  { name: "Voltas", file: "voltas", h: "h-8 sm:h-9" },
  { name: "LG", file: "lg", h: "h-11 sm:h-12" },
  { name: "Samsung", file: "samsung", h: "h-9 sm:h-10" },
  { name: "Daikin", file: "daikin", h: "h-7 sm:h-8" },
  { name: "Hitachi", file: "hitachi", h: "h-6 sm:h-7" },
  { name: "Carrier", file: "carrier", h: "h-11 sm:h-12" },
  { name: "Blue Star", file: "bluestar", h: "h-7 sm:h-8" },
];
export const defaultBrands = staticBrands.map((b, i) => ({
  id: i + 1, name: b.name, logo_url: `/images/brands/${b.file}.webp`, logo_alt: `${b.name} AC`,
  height_class: b.h, sort_order: i + 1, is_active: true,
}));

export const defaultReasons = staticReasons.map((text, i) => ({ id: i + 1, text, sort_order: i + 1, is_active: true }));

export const defaultAmcPlans = staticAmcPlans.map((p, i) => ({
  id: i + 1, name: p.name, for_whom: p.for, visits: p.visits, features: p.features,
  is_popular: Boolean(p.popular), sort_order: i + 1, is_active: true,
}));

export const defaultAmcBenefits = staticAmcBenefits.map((b, i) => ({
  id: i + 1, icon: b.icon, title: b.title, text: b.text, sort_order: i + 1, is_active: true,
}));

export const defaultAmcPerks = staticAmcPerks.map((p, i) => ({
  id: i + 1, icon: p.icon, label_1: p.label[0], label_2: p.label[1], sort_order: i + 1, is_active: true,
}));

export const defaultAboutContent = {
  id: 1,
  story_eyebrow: "Our Story",
  story_title: "Cooling Mumbai,",
  story_highlight: "One AC at a Time",
  story_p1: `${staticSite.name} provides doorstep AC service, repair, installation and maintenance across Bandra West and nearby areas. We work on split and window ACs of every major brand — Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star and more.`,
  story_p2: "Our promise is simple: leave your AC cooling like new, and leave you with no surprises.",
  story_promise: "Our promise is simple: leave your AC cooling like new, and leave you with no surprises.",
  story_image_url: "/images/pages/contact-technician-v2.webp",
  story_image_alt: "Samraj AC Service technician arriving for a service visit",
  values_eyebrow: "Our Values",
  values_title: "What We",
  values_highlight: "Stand For",
  values_subtitle: "The reasons customers call us again.",
  areas_title: "AC Services",
  areas_highlight: "Near You",
  areas_subtitle: "What we do and where we do it.",
  areas_intro_1: `${staticSite.name} offers fast, reliable, and affordable doorstep AC repair and maintenance across Bandra West, Bandra East, Khar, Santacruz, and Mahim. Our expert technicians specialize in Split AC Foam Jet Service, Window AC repair, Cassette AC maintenance, AC gas refilling (R32, R410A, R22), water leakage fixes, PCB repair, and new AC installation.`,
  areas_intro_2: `Whether you need home AC servicing near Pali Hill, Linking Road, Carter Road, Khar West, Santacruz West, or commercial office AC service in BKC and Mahim, we provide same-day service with genuine spare parts. Call ${staticSite.name} today for quick cooling solutions!`,
};

export const defaultAboutValues = staticValues.map((v, i) => ({
  id: i + 1, icon: v.icon, title: v.title, text: v.text, sort_order: i + 1, is_active: true,
}));

export const defaultAudienceCards = [
  {
    id: 1, tag: "Residential", icon: "house", title: "For Your Home",
    text: "Flats, bungalows and apartments — keep every room cool and comfortable.",
    points: ["Split & window AC", "Service, repair & installation", "Jet cleaning & gas filling"],
    cta_label: "Book a Home Visit", cta_href: "/contact#book",
    image_url: "/images/pages/happy-family.webp", image_alt: "AC service for your home in Mumbai",
    sort_order: 1, is_active: true,
  },
  {
    id: 2, tag: "Commercial", icon: "building", title: "For Offices & Shops",
    text: "Offices, shops and showrooms — dependable cooling with less downtime.",
    points: ["Multiple-AC servicing", "AMC plans for regular care", "Priority breakdown visits"],
    cta_label: "See AMC Plans", cta_href: "/amc-plans",
    image_url: "/images/pages/commercial-rooftop.webp", image_alt: "AC service for offices and shops in Mumbai",
    sort_order: 2, is_active: true,
  },
];

export const defaultServices = staticServices.map((s, i) => {
  const card = images[s.card] || {};
  return {
    id: i + 1,
    slug: s.slug,
    title: s.title,
    icon: s.icon,
    short: s.short,
    tagline: s.tagline,
    intro: s.intro,
    card_image_url: card.src || null,
    card_image_alt: card.alt || s.title,
    card_image_file_id: null,
    card_cutout: Boolean(card.cutout),
    card_icon_in_image: Boolean(card.iconInImage),
    service_area_text: "Bandra West & nearby",
    hero_image_url: s.hero || null,
    hero_image_alt: `${s.title} - Samraj AC Service technician at work`,
    hero_image_file_id: null,
    hero_aspect: s.heroAspect || null,
    hero_position: s.heroPosition || null,
    includes: s.includes,
    signs: s.signs,
    is_published: true,
    sort_order: i + 1,
    seo_title: null,
    seo_description: null,
    seo_keywords: [],
    seo_og_image_url: null,
    seo_noindex: false,
  };
});

const serviceIdBySlug = Object.fromEntries(defaultServices.map((s) => [s.slug, s.id]));

const defaultFaqRows = [];
let faqId = 1;
const pushFaq = (row) => defaultFaqRows.push({ id: faqId++, service_id: null, category: "General", category_order: 0, sort_order: 1, is_published: true, ...row });

staticFaqs.forEach((f, i) =>
  pushFaq({ category: "General", category_order: 0, question_hi: f.q, answer_hi: f.a, question_en: f.qEn, answer_en: f.aEn, sort_order: i + 1 }),
);
Object.entries(staticMoreFaqs).forEach(([cat, items], ci) =>
  items.forEach((f, i) =>
    pushFaq({ category: cat, category_order: ci + 1, question_hi: f.q, answer_hi: f.a, question_en: f.qEn, answer_en: f.aEn, sort_order: i + 1 }),
  ),
);
staticServices.forEach((s) =>
  s.faqs.forEach((f, i) =>
    pushFaq({
      service_id: serviceIdBySlug[s.slug], category: "Service", category_order: 0,
      question_hi: f.q, answer_hi: f.a, question_en: f.qEn, answer_en: f.aEn, sort_order: i + 1,
    }),
  ),
);
staticServices.slice(0, 0).forEach(() => {}); // no-op to keep shape obvious
[
  staticFaqs[3],
  {
    q: "AMC mein kitni services milti hain?",
    a: "Plan ke hisaab se saal mein 2, 3 ya 4 scheduled services. Aapke AC ki ginti aur use ke hisaab se plan suggest karte hain.",
    qEn: "How many services are included in an AMC?",
    aEn: "2, 3 or 4 scheduled services a year, depending on the plan. We suggest one based on the number of ACs and how much you use them.",
  },
  {
    q: "Kya ek se zyada AC ka AMC le sakte hain?",
    a: "Ji haan, ghar, office ya dukaan ke saare ACs ek hi plan mein cover ho sakte hain.",
    qEn: "Can I take one AMC for more than one AC?",
    aEn: "Yes, all the ACs in your home, office or shop can be covered in one plan.",
  },
].forEach((f, i) =>
  pushFaq({ category: "AMC Plans", category_order: 3, question_hi: f.q, answer_hi: f.a, question_en: f.qEn, answer_en: f.aEn, sort_order: i + 1 }),
);
export const defaultFaqs = defaultFaqRows;

export const defaultProcessSteps = staticProcessSteps.map((p, i) => ({
  id: i + 1, title: p.title, text: p.text, image_url: p.image, image_alt: p.title, image_file_id: null,
  sort_order: i + 1, is_active: true,
}));

export const defaultSymptoms = staticSymptoms.map((s, i) => ({
  id: i + 1, title: s.title, text: s.text, image_url: s.image, image_alt: s.title, image_file_id: null,
  service_id: serviceIdBySlug[s.slug] ?? null, sort_order: i + 1, is_active: true,
}));

export const defaultBlogCategories = [
  { id: 1, name: "AC Care Tips", slug: "ac-care-tips", description: "Practical tips to keep your AC cooling efficiently.", sort_order: 1 },
  { id: 2, name: "Maintenance Guides", slug: "maintenance-guides", description: "Service schedules, AMC advice and seasonal checklists.", sort_order: 2 },
  { id: 3, name: "Repair Insights", slug: "repair-insights", description: "Common AC problems, causes and how technicians fix them.", sort_order: 3 },
];

export const defaultGalleryItems = [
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
].map((g, i) => ({
  id: i + 1, title: g[0], description: g[1], media_type: "image", url: g[2], file_id: null,
  thumbnail_url: null, thumbnail_file_id: null, alt_text: g[3], width: null, height: null,
  duration: null, category: g[4], sort_order: i + 1, is_published: true,
}));

const defaultSeoDescription =
  "AC service, repair & installation for all brands in Bandra, Khar & Mahim, Mumbai. Jet cleaning, gas filling, PCB repair & AMC. Call 7081129816.";
const defaultSeoKeywords = [
  "Samraj AC Service", "AC service Bandra West", "AC repair Mumbai", "AC installation Mumbai",
  "AC gas filling Bandra", "AC jet cleaning Mumbai", "AC AMC Mumbai", "split AC service", "window AC repair",
  ...staticSite.nearbyAreas.map((a) => `AC service ${a}`),
];
const ogImage = "/opengraph-image.jpg";

const seoRow = (page_key, page_label, path, meta_title, meta_description, keywords, extra = {}) => ({
  id: 0, page_key, page_label, path, meta_title, meta_description, keywords,
  canonical_url: path, title_absolute: false,
  og_title: meta_title, og_description: meta_description, og_image_url: ogImage, og_image_alt: staticSite.name,
  robots_index: true, robots_follow: true, structured_data: null,
  ...extra,
});

export const defaultSeoRows = [
  seoRow("home", "Home", "/", "Samraj AC Service | AC Repair in Bandra, Mumbai", defaultSeoDescription, defaultSeoKeywords, { canonical_url: "/", title_absolute: true }),
  seoRow("about", "About Us", "/about", "About Us – AC Service in Bandra, Khar & Mahim", "AC cleaning, gas filling, repair, installation, shifting & AMC for all brands in Bandra, Khar, Santacruz, Mahim and Dadar, Mumbai.", ["About Samraj AC Service", "AC service Bandra West", "AC repair Mumbai", "AC technician Bandra"]),
  seoRow("amc-plans", "AMC Plans", "/amc-plans", "AC AMC Plans – Annual Maintenance Contract", "AC annual maintenance contracts (AMC) for homes, offices and shops in Bandra, Mumbai: scheduled servicing and priority breakdown visits.", ["AC AMC plans Mumbai", "Annual maintenance contract AC Bandra", "AC service contract Mumbai"]),
  seoRow("contact", "Contact", "/contact", "Contact Us – Book AC Service", `Call ${staticSite.phone} or WhatsApp to book AC service, repair or installation in Bandra, Mumbai. 33, Bazar Rd, Bandra West 400050.`, ["Contact Samraj AC Service", "Book AC service Bandra", "AC repair phone number Mumbai"]),
  seoRow("faqs", "FAQs", "/faqs", "AC Service FAQs", "Answers about AC service, gas filling, repair, installation, AMC plans, booking and pricing in Bandra West, Mumbai.", ["AC service FAQs", "AC gas filling questions", "AC AMC questions Mumbai"]),
  seoRow("services", "Services", "/services", "AC Services in Bandra West, Mumbai", "AC cleaning, gas filling, repair, installation, VRV/ductable and cassette AC service for all brands in Bandra & BKC, Mumbai. Same-day visits.", ["AC services Bandra West", "AC repair services Mumbai", "VRV VRF AC service Mumbai", "Cassette AC service Mumbai"]),
  seoRow("gallery", "Gallery", "/gallery", "AC Service Gallery – Photos & Videos", "Photos and videos of AC jet cleaning, gas filling, PCB repair, installation and AMC work by Samraj AC Service in Bandra, Mumbai.", ["AC service gallery", "AC repair photos Bandra", "AC cleaning video Mumbai"]),
  seoRow("blog", "Blog", "/blog", "AC Care Blog & Tips", "Practical AC care tips, maintenance guides and repair advice from Samraj AC Service in Bandra, Mumbai.", ["AC maintenance tips", "AC repair guide", "AC service blog Mumbai"]),
].map((r, i) => ({ ...r, id: i + 1 }));

export const defaultSeoByKey = Object.fromEntries(defaultSeoRows.map((r) => [r.page_key, r]));
