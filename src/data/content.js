// Page text. Icons are lucide-react names mapped in the components.

export const highlights = [
  { icon: "zap", title: "Same-Day", text: "Service" },
  { icon: "shield", title: "Trained &", text: "Experienced Technicians" },
  { icon: "award", title: "All Major", text: "Brands" },
  { icon: "pin", title: "Kurla West", text: "& Nearby Areas" },
];

// Services live in data/services.js

// AMC plans. No prices on purpose: confirm them with the owner before adding a `price`.
export const amcPlans = [
  {
    name: "Basic",
    for: "Homes with 1–2 ACs",
    visits: "2 services / year",
    features: ["2 scheduled jet-cleaning services", "Filter, coil & drain cleaning", "Cooling & gas pressure check", "Phone & WhatsApp support"],
  },
  {
    name: "Standard",
    for: "Families & small offices",
    visits: "3 services / year",
    popular: true,
    features: [
      "3 scheduled jet-cleaning services",
      "Filter, coil, blower & drain cleaning",
      "Gas pressure & leak check every visit",
      "Priority booking for breakdowns",
      "Phone & WhatsApp support",
    ],
  },
  {
    name: "Premium",
    for: "Shops, offices & commercial",
    visits: "4 services / year",
    features: [
      "4 scheduled jet-cleaning services",
      "Complete indoor & outdoor unit care",
      "Gas, PCB & electrical health check",
      "Priority same-day breakdown visits",
      "Multiple-AC & site plans",
      "Dedicated support number",
    ],
  },
];

export const amcBenefits = [
  { icon: "snow", title: "Better Cooling", text: "Keep your AC's cooling performance at its best." },
  { icon: "zap", title: "Lower Repair Cost", text: "Prevent major breakdowns with regular care." },
  { icon: "calendar", title: "Longer AC Life", text: "Increase the lifespan of your air conditioner." },
  { icon: "shield", title: "Peace of Mind", text: "Hassle-free service with priority support." },
];

// About page values (no made-up numbers: add real stats here when you have them)
export const values = [
  { icon: "shield", title: "Honest Pricing", text: "We explain the problem and the cost before starting any work." },
  { icon: "award", title: "Skilled Technicians", text: "Trained on all major brands, split & window, inverter & non-inverter." },
  { icon: "zap", title: "Quick Response", text: "Same-day visits across Kurla West, Mumbai and nearby areas." },
  { icon: "tools", title: "Genuine Parts", text: "Quality spares and a neat, clean finish on every job." },
];

export const reasons = [
  "Experienced & Trained Technicians",
  "Genuine Parts & Reliable Repairs",
  "Quick Response & Same-Day Service",
  "Transparent & Affordable Pricing",
  "Residential, Commercial & Shop Service",
  "Annual Maintenance (AMC) Plans",
];

export const amcPerks = [
  { icon: "gear", label: ["Regular", "Servicing"] },
  { icon: "snow", label: ["Better", "Cooling"] },
  { icon: "calendar", label: ["Longer", "AC Life"] },
];

// Extra questions for the /faqs page (the home page shows `faqs` only)
export const moreFaqs = {
  "Booking & Visit": [
    {
      q: "Service book kaise karein?",
      a: "Humein call karein ya WhatsApp par message karein — apna area, AC type aur problem batayein. Hum visit ka time confirm kar denge.",
      qEn: "How do I book a service?",
      aEn: "Call us or send a WhatsApp message with your area, AC type and problem. We will confirm the visit time.",
    },
    {
      q: "Kya aap Sunday ko bhi aate hain?",
      a: "Ji haan, slot available hone par weekend par bhi visit karte hain. Pehle call karke time confirm kar lein.",
      qEn: "Do you visit on Sundays?",
      aEn: "Yes, we also visit on weekends when a slot is available. Please call first to confirm the time.",
    },
    {
      q: "Kaun-kaun se areas cover karte hain?",
      a: "Kurla West, Mumbai aur aas-paas ke areas.",
      qEn: "Which areas do you cover?",
      aEn: "Kurla West, Mumbai and nearby areas.",
    },
  ],
  "Pricing & Payment": [
    {
      q: "Charges kaise pata chalenge?",
      a: "Technician AC check karke problem aur kharcha pehle batata hai. Aapki haan ke baad hi kaam shuru hota hai.",
      qEn: "How will I know the charges?",
      aEn: "The technician checks the AC and tells you the problem and the cost first. Work starts only after you agree.",
    },
    {
      q: "Payment kaise kar sakte hain?",
      a: "Kaam hone ke baad cash ya UPI se payment kar sakte hain.",
      qEn: "How can I pay?",
      aEn: "You can pay by cash or UPI after the work is done.",
    },
  ],
};

export const faqs = [
  {
    q: "Kya aap sabhi brands ke AC repair karte hain?",
    a: "Ji haan, hum Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star aur sabhi major brands ke Split aur Window AC ki servicing aur repairing karte hain.",
    qEn: "Do you repair all AC brands?",
    aEn: "Yes, we service and repair split and window ACs of Voltas, LG, Samsung, Daikin, Hitachi, Carrier, Blue Star and all other major brands.",
  },
  {
    q: "Kya same-day AC service available hai?",
    a: "Ji haan, hum Kurla West, Mumbai aur nearby areas mein fast aur same-day doorstep AC service provide karte hain.",
    qEn: "Is same-day AC service available?",
    aEn: "Yes, we provide fast, same-day doorstep AC service in Kurla West, Mumbai and nearby areas.",
  },
  {
    q: "Aap kaun-kaun si AC services dete hain?",
    a: "Hum AC Jet Cleaning, AC Gas Filling, PCB & Cooling Repair, Water Leakage Solution, AC Installation & Shifting, Sanitization, VRV/VRF & Ductable, Anti-Rust Protection, Old AC Buy/Sell/Rental, Emergency Service, Spare Parts & Piping aur Cassette/Office AC Deep Service ki suvidha dete hain.",
    qEn: "Which AC services do you offer?",
    aEn: "We offer AC jet cleaning, AC gas filling, PCB & cooling repair, water leakage solutions, installation & shifting, sanitization, VRV/VRF & ductable AC service, anti-rust protection, old AC buy, sell & rental, emergency service, spare parts & piping, and cassette & office AC deep service.",
  },
  {
    q: "Kya aapke paas AC maintenance (AMC) plans hain?",
    a: "Ji haan, hum ghar, office aur dukaanon ke liye affordable Annual Maintenance Contracts (AMC) bhi offer karte hain.",
    qEn: "Do you have AC maintenance (AMC) plans?",
    aEn: "Yes, we also offer affordable Annual Maintenance Contracts (AMC) for homes, offices and shops.",
  },
];
