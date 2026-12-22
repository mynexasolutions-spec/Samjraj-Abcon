import { site, mapsUrl, localities } from "./site";
import { services } from "./services";

// Live address: `site.url` once you set it, otherwise the domain Vercel gives the project at build time.
export const baseUrl =
  site.url || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");

export const seo = {
  title: "Samraj AC Service | AC Repair in Bandra, Mumbai",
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

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  ...(baseUrl ? { "@id": `${baseUrl}/#business` } : {}),
  name: site.name,
  description: seo.description,
  telephone: [`+91${site.phone}`, `+91${site.phone2}`],
  email: site.email,
  ...(baseUrl ? { url: baseUrl, image: `${baseUrl}/opengraph-image.jpg`, logo: `${baseUrl}/images/logo-v5.webp` } : {}),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.area}, ${site.address.city}`,
    addressRegion: site.address.state,
    postalCode: site.address.pincode,
    addressCountry: "IN",
  },
  areaServed: localities.map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
  hasMap: mapsUrl,
  sameAs: [site.googleUrl, site.facebookUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AC Services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
  },
};

// Extra data for one service page: what the service is, and the Home > Services > page trail
export const serviceJsonLd = (service) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.intro,
      areaServed: localities.map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
      provider: {
        "@type": "HVACBusiness",
        name: site.name,
        telephone: `+91${site.phone}`,
        ...(baseUrl ? { "@id": `${baseUrl}/#business`, url: baseUrl } : {}),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", "/"],
        ["Services", "/services"],
        [service.title, `/services/${service.slug}`],
      ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${baseUrl}${path}` })),
    },
  ],
});
