// All page images. Drop files in /public/images and set `src` (e.g. "/images/hero-ac.webp").
// While `src` is empty a soft placeholder is shown instead, so the layout never breaks.
// cutout: transparent PNG/WebP → shown whole with a drop shadow. Otherwise the photo is cropped to fill.
// iconInImage: the photo already has the blue icon badge, so the card does not add its own.
export const images = {
  // round badge with its own dark background, so it works on light and dark sections alike
  logo: { src: "/images/logo-v4.webp", alt: "Samraj AC Service" },

  // home hero background (left side is kept empty for the text)
  heroBanner: { src: "/images/hero-banner-hd.webp", alt: "Split AC blowing cool air" },

  jetCleaning: { src: "/images/service-jet-cleaning-hd.webp", alt: "Technician jet cleaning an AC indoor unit" },
  gasFilling: { src: "/images/service-gas-filling-hd.webp", alt: "Pressure gauges used for AC gas filling" },
  pcbRepair: { src: "/images/service-pcb-repair-hd.webp", alt: "Technician testing an AC PCB board" },
  waterLeakage: { src: "/images/service-water-leakage-hd.webp", alt: "Split AC indoor unit leaking water" },
  installation: { src: "/images/pages/installation-setup.webp", alt: "Split AC being installed with a spirit level, ladder and tool box" },
  shifting: { src: "/images/pages/shifting-setup.webp", alt: "AC outdoor unit with pipes, vacuum pump and gauge set ready for shifting" },
  sanitization: { src: "/images/pages/sanitization.webp", alt: "Technician spraying sanitizer on an open split AC coil" },
  vrv: { src: "/images/pages/commercial.webp", alt: "Technician servicing a rooftop VRV AC system" },
  antiRust: { src: "/images/pages/anti-rust.webp", alt: "Technician spraying a protective coating on an AC outdoor unit coil" },
  oldAc: { src: "/images/pages/old-ac.webp", alt: "Used split and window ACs on shelves being checked by a technician" },
  emergency: { src: "/images/pages/dispatched.webp", alt: "Technician with a tool bag ringing a doorbell" },
  spareParts: { src: "/images/pages/copper-pipe.webp", alt: "Technician fitting AC copper piping" },
  cassette: { src: "/images/pages/cassette-ac.webp", alt: "Technician cleaning a ceiling cassette AC in an office" },

  // the "Trusted AC Service in Mumbai" badge is already in this photo
  whyChoose: { src: "/images/why-choose-hd.webp", alt: "AC outdoor unit on a wall – Trusted AC Service in Mumbai", badgeInImage: true },
  footerSkyline: { src: "/images/footer-skyline.webp", alt: "Mumbai skyline with the Gateway of India", cutout: true },

};
