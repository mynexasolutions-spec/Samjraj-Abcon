// Pure helpers that work on the serializable site config object.

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "AMC Plans", href: "/amc-plans" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export const getPhones = (site) =>
  [site?.phone, site?.phone2].filter(Boolean).map((number) => ({ number, href: `tel:+91${number}` }));

export const getTelLink = (site) => `tel:+91${site?.phone || ""}`;

export const getFullAddress = (site) => {
  const a = site?.address || {};
  return [a.street, a.area, `${a.city || "Mumbai"} ${a.pincode || ""}`.trim()].filter(Boolean).join(", ");
};

export const getMapsUrl = (site) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getFullAddress(site))}`;

export const getMapEmbedUrl = (site) =>
  `https://www.google.com/maps?q=${encodeURIComponent(getFullAddress(site))}&z=15&output=embed`;

export const getWhatsappLink = (site, message) =>
  `https://wa.me/${site?.whatsapp || ""}?text=${encodeURIComponent(message)}`;

export const getMessage = (site, key) => {
  const fallback = {
    book: "Hi Samraj AC Service! I would like to book an AC service.",
    amc: "Hi Samraj AC Service! I would like to know about your AMC (Annual Maintenance Contract) plans.",
  };
  return site?.messages?.[key] || fallback[key];
};

export const getServiceMessage = (site, name) =>
  `Hi ${site?.shortName || "Samraj AC Service"}! I would like to book: ${name}.`;

export const getServiceAreas = (site) => [site?.address?.area, ...(site?.nearbyAreas || [])].filter(Boolean);

export const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
