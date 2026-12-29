// Business details used across the page. Update them here only.

// Localities around the shop, for the About page and search engines. Remove any the business does not visit.
export const localityGroups = [{ name: "Kurla West", places: ["Kurla West"] }];
export const localities = localityGroups.flatMap((g) => g.places);
export const site = {
  name: "Samraj AC Service",
  shortName: "Samraj AC Service",
  tagline: "AC Service, Repair & Installation in Mumbai",
  phone: "9326479125", // main number (header button)
  phone2: "9118978483",
  whatsapp: "919326479125", // with country code, digits only
  email: "samrajacservice@gmail.com",
  googleUrl: "https://share.google/GCKwkT1WAsCfjX9RE", // Google Business profile
  facebookUrl: "https://www.facebook.com/share/1YLfEbV2Kp/",
  // Live website address (no trailing slash). Used for canonical links, sitemap, robots and share images.
  url: "https://www.samrajacservice.com",
  address: {
    street: "",
    area: "Kurla West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "",
  },
  nearbyAreas: [],
};

const { street, area, city, pincode } = site.address;
export const fullAddress = [street, area, `${city} ${pincode}`.trim()].filter(Boolean).join(", ");
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=15&output=embed`;
export const telLink = `tel:+91${site.phone}`;
// every number we take calls on
export const phones = [site.phone, site.phone2].map((number) => ({ number, href: `tel:+91${number}` }));

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "AMC Plans", href: "/amc-plans" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

// Is `href` the current page? (Services stays active on /services/<slug> too)
export const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

// No backend: bookings open a WhatsApp chat with the message already typed.
export const whatsappLink = (message) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const messages = {
  book: "Hi Samraj AC Service! I would like to book an AC service.",
  amc: "Hi Samraj AC Service! I would like to know about your AMC (Annual Maintenance Contract) plans.",
  service: (name) => `Hi Samraj AC Service! I would like to book: ${name}.`,
};
