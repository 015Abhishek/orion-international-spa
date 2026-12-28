export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: "suites" | "hydrotherapy" | "rituals";
}

export interface TreatmentItem {
  name: string;
  duration: string;
  description: string;
  collection: "classic" | "premium" | "beauty" | "signature";
  collectionLabel: string;
  image: string;
}

export const SPA_INFO = {
  name: "Orion International Spa",
  tagline: "Escape · Relax · Rejuvenate",
  logo: "/images/orion-logo.png",
  phone: "+91 95868 66602",
  phoneHref: "tel:+919586866602",
  whatsappHref: "https://wa.me/919586866602",
  address:
    "2nd Floor, The Urbania, Shop No. 220 to 222, Palm Rd, Kudasan, Gandhinagar, Gujarat 382419",
  shortAddress: "2nd Floor, The Urbania, Palm Rd, Kudasan, Gandhinagar",
  mapUrl:
    "https://www.google.com/maps/place/Orion+International+Spa/@23.1788376,72.6248956,17z/data=!3m1!4b1!4m6!3m5!1s0x395c2bf812cd7971:0xecf64cc16c07e6e6!8m2!3d23.1788327!4d72.6274705!16s%2Fg%2F11_2907xh5?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  reviewsUrl:
    "https://www.google.com/maps/place/Orion+International+Spa/@23.1788376,72.6248956,17z/data=!4m8!3m7!1s0x395c2bf812cd7971:0xecf64cc16c07e6e6!8m2!3d23.1788327!4d72.6274705!9m1!1b1!16s%2Fg%2F11_2907xh5!5m1!1e4?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  mapEmbedUrl: "https://www.google.com/maps?q=23.1788327,72.6274705&hl=en&z=17&output=embed",
  instagram: "https://www.instagram.com/orion.international.spa/",
  facebook: "https://www.facebook.com/people/Orion-Spa/61597298096350/",
  hours: [
    { day: "Monday", time: "11:00 AM – 10:00 PM" },
    { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
    { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
    { day: "Thursday", time: "11:00 AM – 10:00 PM" },
    { day: "Friday", time: "11:00 AM – 10:00 PM" },
    { day: "Saturday", time: "11:00 AM – 10:00 PM" },
    { day: "Sunday", time: "11:00 AM – 10:00 PM" },
  ],
  accessibility: [
    "Assistive hearing loop",
    "Wheelchair-accessible car park",
    "Wheelchair-accessible entrance",
    "Wheelchair-accessible seating",
  ],
  serviceOptions: ["On-site services"],
  offerings: ["Sauna"],
  amenities: ["Gender-neutral toilets", "Membership", "Online scheduling", "Restroom"],
  planning: ["Appointment required"],
  payments: ["Credit cards", "Debit cards", "Google Pay", "NFC mobile payments"],
  parking: ["Free parking lot", "On-site parking"],
} as const;

export const ABOUT_STORY = {
  eyebrow: "Our Story & Philosophy",
  headline: "A Quiet Sanctuary Built Around Unhurried Care",
  paragraphs: [
    "Orion International Spa was founded in Kudasan, Gandhinagar with a simple purpose: to create a serene, private retreat where guests can step away from daily fatigue and reconnect with calm.",
    "From our warm chandelier-lit reception lounge to our sound-insulated private suites, every detail is intentionally designed—arched travertine-inspired walls, soft cove lighting, bespoke mosaic artistry, and en-suite glass rain showers.",
    "We uphold strict single-use hygiene standards for every appointment: freshly laundered embroidered Orion linens, sealed disposable care kits, and curated botanical oils including sandalwood and avocado prepared fresh for each session.",
  ],
  pillars: [
    {
      title: "100% Private Suites",
      description:
        "Every treatment takes place in an enclosed private suite with dedicated en-suite shower and vanity—never shared.",
    },
    {
      title: "Hygienic Single-Use Care",
      description:
        "Sealed disposable essentials, freshly sanitized wooden oil trays, and crisp embroidered Orion towels for every guest.",
    },
    {
      title: "Hydrotherapy & Sauna",
      description:
        "Private bubbling jacuzzi tubs and soothing sauna sessions to ease muscle tension and promote deep relaxation.",
    },
    {
      title: "Inclusive & Accessible",
      description:
        "Wheelchair-accessible parking, entrance, and seating, assistive hearing loop, and gender-neutral restrooms.",
    },
  ],
};

export const TREATMENT_CATEGORIES = [
  {
    id: "classic",
    code: "01 / Classic Collection",
    title: "Classic Therapy",
    subtitle: "Timeless massage rituals for your moments of relaxation.",
  },
  {
    id: "premium",
    code: "02 / Premium Collection",
    title: "Premium Therapy",
    subtitle: "Distinctive spa rituals, thoughtfully curated for relaxation.",
  },
  {
    id: "beauty",
    code: "03 / Beauty Collection",
    title: "Beauty Therapy",
    subtitle: "A little extra attention for body, face and skin.",
  },
  {
    id: "signature",
    code: "04 / Signature Collection",
    title: "Premium Deep Therapy",
    subtitle: "Private suite experiences and shared moments of serenity.",
  },
] as const;

export const TREATMENTS: TreatmentItem[] = [
  // 01 / Classic Therapy
  {
    name: "Aromatherapy Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/treatments/aromatherapy-massage.jpg",
    description:
      "Gentle, rhythmic strokes paired with warm aromatic essential oils to calm the nervous system, uplift mood, and ease everyday stress.",
  },
  {
    name: "Swedish Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/treatment-suite-robe.jpg",
    description:
      "Long, flowing effleurage and kneading techniques designed to boost circulation, melt surface tension, and restore full-body balance.",
  },
  {
    name: "Balinese Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/private-suite-plant.jpg",
    description:
      "A holistic Indonesian ritual combining acupressure, gentle stretching, and warm botanical oils to soothe tired muscles and quiet the mind.",
  },
  {
    name: "Deep Tissue Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/spa-linen-setup.jpg",
    description:
      "Focused, firm pressure targeting deeper muscle layers and stubborn knots to relieve chronic stiffness and improve mobility.",
  },
  {
    name: "Traditional Thai Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/suite-bedroom-wide.jpg",
    description:
      "Assisted yoga-like stretches and rhythmic palm compression along energy lines to release joint tightness and revitalize flexibility.",
  },
  {
    name: "Lomi Lomi Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/jacuzzi-treatment-suite.jpg",
    description:
      "Fluid, wave-like Hawaiian forearm strokes that flow seamlessly across the body to release emotional and physical tension.",
  },
  {
    name: "Sports Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/treatments/sports-massage.jpg",
    description:
      "Targeted muscle recovery therapy tailored for active lifestyles to reduce soreness, prevent strain, and accelerate physical recovery.",
  },
  {
    name: "Foot Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/spa-preparation-details.jpg",
    description:
      "Restorative reflexology and soothing pressure-point work on the feet and lower legs to relieve fatigue and ground your energy.",
  },
  {
    name: "Back Massage",
    duration: "60 / 90 Min",
    collection: "classic",
    collectionLabel: "Classic Therapy",
    image: "/images/treatment-suite-robe.jpg",
    description:
      "Concentrated therapy along the neck, shoulders, and spine to undo posture-related tightness and upper-body stiffness.",
  },

  // 02 / Premium Therapy
  {
    name: "Hot Stone Massage",
    duration: "90 Min",
    collection: "premium",
    collectionLabel: "Premium Therapy",
    image: "/images/spa-preparation-details.jpg",
    description:
      "Smooth, heated basalt stones glide across key muscle groups to radiate deep warmth, dissolve tension, and induce profound stillness.",
  },
  {
    name: "Potli Massage",
    duration: "90 Min",
    collection: "premium",
    collectionLabel: "Premium Therapy",
    image: "/images/spa-linen-setup.jpg",
    description:
      "Traditional warm herbal poultices dipped in aromatic oil are pressed rhythmically over the body to detoxify, soothe joints, and deeply nourish.",
  },
  {
    name: "Bamboo Massage",
    duration: "90 Min",
    collection: "premium",
    collectionLabel: "Premium Therapy",
    image: "/images/private-suite-plant.jpg",
    description:
      "Warmed bamboo canes of varying lengths knead and roll out deep muscular tightness while stimulating lymphatic flow and circulation.",
  },
  {
    name: "Hammam Massage",
    duration: "90 / 120 Min",
    collection: "premium",
    collectionLabel: "Premium Therapy",
    image: "/images/treatments/hammam-massage.jpg",
    description:
      "An indulgent cleansing and relaxation ritual inspired by traditional bathhouses—combining warm steam, gentle exfoliation, and restorative bodywork.",
  },
  {
    name: "Special Jacuzzi",
    duration: "90 Min",
    collection: "premium",
    collectionLabel: "Premium Therapy",
    image: "/images/private-jacuzzi.jpg",
    description:
      "Private hydrotherapy soaking inside our bubbling wood-clad jacuzzi suite, paired with tranquil ambience to unwind body and mind.",
  },

  // 03 / Beauty Therapy
  {
    name: "Full Body Scrub + Oil",
    duration: "60 Min",
    collection: "beauty",
    collectionLabel: "Beauty Therapy",
    image: "/images/spa-preparation-details.jpg",
    description:
      "Gentle full-body mineral exfoliation to polish away dull skin, followed by a hydrating botanical oil massage for a luminous glow.",
  },
  {
    name: "Full Body Cream Massage",
    duration: "60 Min",
    collection: "beauty",
    collectionLabel: "Beauty Therapy",
    image: "/images/spa-linen-setup.jpg",
    description:
      "Silky, moisture-rich botanical creams massaged deeply into the skin to leave your body supple, nourished, and velvety smooth.",
  },
  {
    name: "Candle Massage",
    duration: "60 / 90 Min",
    collection: "beauty",
    collectionLabel: "Beauty Therapy",
    image: "/images/treatment-suite-robe.jpg",
    description:
      "Warm, melted soy and essential-oil candle wax poured gently onto the skin for an ultra-soothing, deeply hydrating sensory massage.",
  },
  {
    name: "Face Massage",
    duration: "Express Ritual",
    collection: "beauty",
    collectionLabel: "Beauty Therapy",
    image: "/images/reception-lounge.jpg",
    description:
      "Delicate lymphatic and sculpting strokes across the face, temples, and jawline to ease facial tension and refresh your natural radiance.",
  },

  // 04 / Signature Collection — Premium Deep Therapy
  {
    name: "Couple Massage",
    duration: "60 / 90 Min",
    collection: "signature",
    collectionLabel: "Signature Suite",
    image: "/images/treatments/couple-massage.jpg",
    description:
      "A shared sanctuary experience with side-by-side synchronized massages inside our private couples suite with en-suite bath.",
  },
  {
    name: "Presidential Suite Room",
    duration: "60 / 90 Min",
    collection: "signature",
    collectionLabel: "Signature Suite",
    image: "/images/private-couples-suite.jpg",
    description:
      "Our most expansive private suite experience featuring a plush lounge bed, dedicated therapy table, private jacuzzi, and rain shower.",
  },
  {
    name: "Royal Suite Room",
    duration: "60 / 90 Min",
    collection: "signature",
    collectionLabel: "Signature Suite",
    image: "/images/treatments/royal-suite-room.jpg",
    description:
      "An elevated private suite ritual with bespoke artwork, dedicated en-suite bath, and unhurried personalized therapy.",
  },
  {
    name: "Imperial Suite Room",
    duration: "60 / 90 Min",
    collection: "signature",
    collectionLabel: "Signature Suite",
    image: "/images/suite-bedroom-wide.jpg",
    description:
      "Refined private suite comfort crafted for quiet solo or paired restoration with complete acoustic privacy and en-suite care.",
  },
];

export const MEMBERSHIP_PLANS = [
  {
    code: "05 / Membership Collection",
    title: "Wallet-Based Membership",
    subtitle: "Flexible wellness balance with added value",
    description:
      "Pre-load a personal wellness wallet and enjoy extended value across any Classic, Premium, Beauty, or Signature Suite therapy throughout the year.",
    highlights: [
      "Bonus wellness credit added on enrollment",
      "Redeemable across all therapies and private suites",
      "Priority appointment scheduling",
    ],
  },
  {
    code: "05 / Membership Collection",
    title: "Sitting-Based Membership",
    subtitle: "Curated multi-session packages",
    description:
      "Structured sitting plans combining Premium and Exotic therapy sessions—ideal for guests who make restorative spa care part of their regular routine.",
    highlights: [
      "Dedicated Premium & Exotic session allocations",
      "Consistent therapist & suite preference",
      "Available to enroll directly at reception",
    ],
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "reception",
    src: "/images/reception-lounge.jpg",
    title: "Reception Lounge",
    subtitle: "Warm ambient lighting, bespoke seating, and serene arrival",
    category: "suites",
  },
  {
    id: "couples-suite",
    src: "/images/private-couples-suite.jpg",
    title: "Private Couples Suite",
    subtitle: "Expansive suite with dedicated therapy table, lounge bed, and private bath",
    category: "suites",
  },
  {
    id: "jacuzzi-suite",
    src: "/images/jacuzzi-treatment-suite.jpg",
    title: "Jacuzzi Treatment Suite",
    subtitle: "Integrated hydrotherapy tub, rain shower, and private treatment table",
    category: "hydrotherapy",
  },
  {
    id: "private-jacuzzi",
    src: "/images/private-jacuzzi.jpg",
    title: "Private Hydrotherapy Jacuzzi",
    subtitle: "Slatted wood-clad soaking tub with bespoke mosaic art",
    category: "hydrotherapy",
  },
  {
    id: "signature-suite",
    src: "/images/suite-bedroom-wide.jpg",
    title: "Signature Suite & En-Suite",
    subtitle: "Curated mural artistry with private vanity and walk-in glass shower",
    category: "suites",
  },
  {
    id: "therapy-room",
    src: "/images/treatment-suite-robe.jpg",
    title: "Private Therapy Suite",
    subtitle: "Plush robes, curated botanical oils, and tranquil acoustic privacy",
    category: "suites",
  },
  {
    id: "tranquil-suite",
    src: "/images/private-suite-plant.jpg",
    title: "Tranquil Rest Suite",
    subtitle: "Botanical accents and soft natural drapery for deep relaxation",
    category: "suites",
  },
  {
    id: "linen-setup",
    src: "/images/spa-linen-setup.jpg",
    title: "Botanical Oils & Fresh Linens",
    subtitle: "Sandalwood, avocado, and herbal massage oils prepared fresh per guest",
    category: "rituals",
  },
  {
    id: "prep-details",
    src: "/images/spa-preparation-details.jpg",
    title: "Hygienic Single-Use Care",
    subtitle: "Embroidered Orion towels, exfoliating scrubs, and sealed disposables",
    category: "rituals",
  },
];

export const SERVICES = [
  {
    title: "Aromatherapy Massage",
    duration: "60 / 90 Min",
    description:
      "Warm sandalwood, avocado, and botanical oils paired with slow, restorative strokes to release deep muscular tension.",
    image: "/images/treatments/aromatherapy-massage.jpg",
  },
  {
    title: "Couple Massage",
    duration: "60 / 90 Min",
    description:
      "Side-by-side bespoke bodywork inside our expansive private couples suite with en-suite rain shower and lounge.",
    image: "/images/treatments/couple-massage.jpg",
  },
  {
    title: "Special Jacuzzi",
    duration: "90 Min",
    description:
      "Soak in a private bubbling hydrotherapy jacuzzi followed by soothing sauna warmth to detoxify and restore.",
    image: "/images/private-jacuzzi.jpg",
  },
  {
    title: "Full Body Scrub + Oil",
    duration: "60 Min",
    description:
      "Gentle mineral-rich exfoliation and nourishing oil wrap in a tranquil private suite with single-use hygienic care.",
    image: "/images/spa-preparation-details.jpg",
  },
];
