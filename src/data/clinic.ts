export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  location: string;
  treatment: string;
  doctorName: string;
  quote: string;
  rating: number;
}

export interface OpdGuideline {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export const CLINIC_INFO = {
  name: "Medanta Polyclinic and The Skin Care Centre",
  shortName: "Medanta Polyclinic",
  tagline: "And The Skin Care Centre",
  address: "Maharajgunj Sadak, Kathmandu, Bagmati Province 44616, Nepal",
  shortAddress: "Maharajgunj Sadak, Kathmandu 44616",
  landlineDisplay: "01-5914431",
  landlineFull: "+977 1-5914431",
  landlineHref: "tel:+97715914431",
  mobileDisplay: "985-1334431",
  mobileFull: "+977 985-1334431",
  mobileHref: "tel:+9779851334431",
  whatsappNumber: "9779851334431",
  whatsappHref: "https://wa.me/9779851334431?text=Namaste%20Medanta%20Polyclinic%2C%20I%20would%20like%20to%20inquire%20about%20a%20dermatology%20consultation.",
  email: "medantaa823@gmail.com",
  emailHref: "mailto:medantaa823@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/rRU3y3ev27Kn3AU19",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Medanta%20Polyclinic%20and%20The%20Skin%20Care%20Centre%2C%20Maharajgunj%20Sadak%2C%20Kathmandu&t=&z=16&ie=UTF8&iwloc=&output=embed",
  opdHours: {
    weekdays: "Sunday – Friday: 8:00 AM – 7:00 PM",
    saturday: "Saturday: 8:00 AM – 2:00 PM",
    summary: "Sun–Fri: 8:00 AM – 7:00 PM | Sat: 8:00 AM – 2:00 PM",
  },
} as const;

export const TRUST_BADGES = [
  {
    title: "6 NMC-Certified MD Dermatologists",
    subtitle: "Senior faculty & fellowship-trained specialists",
  },
  {
    title: "FDA-Approved Laser Technology",
    subtitle: "Calibrated for Nepali skin types (Fitzpatrick III–V)",
  },
  {
    title: "Transparent NPR Pricing",
    subtitle: "Upfront procedural fees with zero hidden costs",
  },
  {
    title: "Same-Day OPD Consultation",
    subtitle: "Extended hours 7 days a week in Maharajgunj",
  },
];

export const CLINICAL_STANDARDS = [
  {
    id: "faculty",
    title: "Board-Certified MD Dermatology Faculty",
    description:
      "Every consultation, laser session, and dermatosurgical procedure at Medanta is led or directly supervised by Nepal Medical Council (NMC) registered MD dermatologists, venereologists, and cutaneous surgeons—never delegated to unverified technicians.",
    metric: "6 Specialists",
    metricLabel: "NMC-Verified Doctors",
  },
  {
    id: "fitzpatrick",
    title: "Customized for Nepali Skin Types (Fitzpatrick III–V)",
    description:
      "South Asian and Nepali skin contains higher baseline melanin and reacts differently to heat and ultraviolet exposure. We calibrate Pico Laser, CO2 Fractional, and chemical peel parameters conservatively to clear pigment and scars without triggering post-inflammatory hyperpigmentation.",
    metric: "III–V",
    metricLabel: "Skin Phototype Protocols",
  },
  {
    id: "sterilization",
    title: "Hospital-Grade Sterilization & Single-Use Safety",
    description:
      "Our minor operation theatre and procedure suites enforce strict autoclave sterilization, sealed single-use biopsy punches, disposable PRP/GFC kits, and sterile wound-care consumables for every patient.",
    metric: "100%",
    metricLabel: "Autoclave & Single-Use",
  },
  {
    id: "transparency",
    title: "Honest, Transparent NPR Procedure Pricing",
    description:
      "Patients receive a clear clinical roadmap before starting treatment—including realistic session counts, expected recovery timelines, and published NPR fee ranges—so you can plan your medical or aesthetic care with complete confidence.",
    metric: "Clear NPR",
    metricLabel: "Upfront Fee Structure",
  },
];

export const OPD_GUIDELINES: OpdGuideline[] = [
  {
    id: "ticket",
    title: "Bring Your OPD Ticket on Every Visit",
    description:
      "Please carry your original Medanta OPD ticket whenever you return for a consultation, dressing, biopsy report review, or procedure. Your ticket holds your clinical baseline notes, medication history, and NMC specialist documentation.",
    highlight: "Mandatory for follow-ups & report reviews",
  },
  {
    id: "prescriptions",
    title: "Follow Prescriptions & Sun Protection Strictly",
    description:
      "Dermatological medications—especially topical retinoids, antifungals, immunomodulators, and post-laser barrier creams—work safely only when applied in the exact frequency and duration advised. Do not mix unprescribed over-the-counter steroid creams.",
    highlight: "Avoid self-medication & OTC steroids",
  },
  {
    id: "followup",
    title: "1-Week Follow-Up Consultation Policy",
    description:
      "Patients are entitled to a structured follow-up review within 7 days (1 week) of their initial OPD consultation for the same clinical concern upon presenting the original OPD ticket. Visits beyond 7 days or for new complaints require a fresh OPD registration.",
    highlight: "7-day follow-up window with OPD ticket",
  },
  {
    id: "hours",
    title: "Scheduled Non-Emergency OPD Care",
    description:
      "Medanta Polyclinic operates strictly as an outpatient specialty centre during OPD hours (Sun–Fri 8:00 AM–7:00 PM, Sat 8:00 AM–2:00 PM). For acute life-threatening medical emergencies, severe anaphylaxis, or trauma outside OPD hours, please visit the nearest 24-hour hospital emergency department.",
    highlight: "Outpatient specialty clinic hours",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "consultation-fee",
    category: "Consultations",
    question: "How do OPD consultations and follow-up visits work at Medanta Polyclinic?",
    answer:
      "You can walk into our Maharajgunj centre during OPD hours (Sunday–Friday 8:00 AM–7:00 PM; Saturday 8:00 AM–2:00 PM) or pre-book your slot online or via WhatsApp. Every new patient receives an official Medanta OPD ticket documenting their diagnosis, skin/hair assessment, and prescription. Under our 1-week follow-up policy, returning within 7 days with your original OPD ticket for the same clinical issue lets your dermatologist evaluate treatment response and adjust care without a fresh registration.",
  },
  {
    id: "laser-safety",
    category: "Laser Safety",
    question: "Are Pico Laser and CO2 Fractional Laser safe for Nepali skin tones (Fitzpatrick III–V)?",
    answer:
      "Yes—when performed by an experienced MD dermatologist using conservative, skin-type-calibrated settings. Darker and medium-toned Nepali skin has more reactive melanocytes, which means overly aggressive laser energy can cause rebound pigmentation. At Medanta, our laser surgeons perform a pre-procedure skin evaluation, use photoacoustic Pico pulses or fractional CO2 density tailored to Fitzpatrick III–V phototypes, and pair every session with strict broad-spectrum SPF 50+ protocols.",
  },
  {
    id: "sessions-needed",
    category: "Procedures",
    question: "How many sessions are typically required for Melasma, Acne Scars, or Hair Restoration?",
    answer:
      "Session counts depend on depth, duration, and biological response. Superficial melasma or post-acne marks typically respond across 4–6 medical chemical peels or Pico Laser toning sessions spaced 3–4 weeks apart. Deep rolling or boxcar acne scars generally require 3–5 sessions combining subcision with CO2 Fractional Laser or microneedling PRP. For hair thinning, PRP, GFC, or Exosomes protocols usually run 3–6 sessions spaced 4 weeks apart alongside targeted medical therapy.",
  },
  {
    id: "pricing-transparency",
    category: "Pricing",
    question: "Are the prices listed on the Services & Pricing page final, or are there hidden charges?",
    answer:
      "All procedural price ranges published on our Services page (such as HydraFacial NPR 3,500–4,500, Pico Laser NPR 8,000–10,000, CO2 Fractional Laser from NPR 6,000, and GFC/Exosomes at NPR 12,500) reflect our standard clinical tariffs. Variations within a range depend strictly on the surface area treated (for example, localized cheek scars vs. full face, or small vs. large cyst excision) and whether laboratory histopathology (HPE at NPR 3,000) is required. Your doctor confirms exact costs before any procedure begins.",
  },
  {
    id: "allergy-testing",
    category: "Diagnostics",
    question: "What is the difference between a Patch Test and a Prick Test for skin allergies?",
    answer:
      "A Skin Patch Test (starting from NPR 8,000) diagnoses delayed allergic contact dermatitis caused by cosmetics, hair dyes (PPD), metals like nickel, fragrances, or occupational chemicals—tiny allergen chambers are placed on the back and read at 48 and 96 hours. A Skin Prick Test evaluates immediate IgE-mediated allergies (such as dust mites, pollens, or certain food triggers linked to urticaria) within 15–20 minutes. Our allergy specialist recommends the exact test after reviewing your rash history.",
  },
  {
    id: "dermatosurgery-downtime",
    category: "Dermatosurgery",
    question: "Is mole, wart, or cyst removal painful, and will it leave a scar?",
    answer:
      "All minor dermatosurgeries—including mole/wart electrocautery, lipoma or sebaceous cyst excision, acne scar subcision, and nail avulsion—are performed under local infiltration or topical anesthesia so the procedure itself is comfortable. Using fine cutaneous surgical techniques and precise radiofrequency/electrosurgical margins minimizes tissue trauma. Most patients return to desk work the same or next day, with simple antiseptic dressing care until healing completes.",
  },
  {
    id: "prp-vs-gfc",
    category: "Hair Care",
    question: "Should I choose PRP, GFC, or Exosomes for hair fall?",
    answer:
      "Standard PRP (from NPR 10,000) concentrates platelets from your own blood and is an effective, proven starting therapy for early androgenetic alopecia and telogen effluvium. GFC (Growth Factor Concentrate, NPR 12,500) is an acellular, purified concentrate with standardized growth factor release and virtually zero post-injection swelling or discomfort. Exosomes therapy (NPR 12,500) delivers potent regenerative signaling vesicles ideal for stubborn miniaturization or combined skin rejuvenation. Your doctor evaluates your scalp via trichoscopy before recommending the best fit.",
  },
  {
    id: "booking-whatsapp",
    category: "Appointments",
    question: "How quickly can I book an appointment with a specific NMC-certified doctor?",
    answer:
      "You can reserve your preferred specialist and time window directly through our Book Appointment page and send the pre-formatted summary to our reception desk on WhatsApp (+977 985-1334431) or call our landline (01-5914431). Our front desk confirms exact doctor availability for the same day or your chosen date within minutes during OPD hours.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    patientName: "Srijana K.",
    location: "Budhanilkantha, Kathmandu",
    treatment: "Melasma Pico Laser & Medical Peel Protocol",
    doctorName: "Dr. Jenny Pun Thapa",
    quote:
      "After trying over-the-counter whitening creams that worsened my cheek pigmentation, Dr. Jenny explained the exact cause of dermal melasma and started a gradual Pico Laser plus sunscreen regimen. By the fourth visit, the dark patches faded evenly without irritation.",
    rating: 5,
  },
  {
    id: "t2",
    patientName: "Rohan S.",
    location: "Lazimpat, Kathmandu",
    treatment: "Acne Scar Subcision & CO2 Fractional Laser",
    doctorName: "Dr. Anil Kumar Das",
    quote:
      "I appreciated how honest the consultation was—no unrealistic overnight promises. Combining two rounds of subcision with CO2 Fractional Laser smoothed out deep rolling scars I had carried since college. The post-care instructions were crystal clear.",
    rating: 5,
  },
  {
    id: "t3",
    patientName: "Pratikshya M.",
    location: "Maharajgunj, Kathmandu",
    treatment: "GFC Hair Restoration Therapy",
    doctorName: "Dr. Bikrant Dhakal",
    quote:
      "The clinic feels calm, spotless, and medically thorough. Getting GFC for postpartum and stress-related thinning was virtually painless, and shedding reduced noticeably by the second session. Having transparent NPR pricing upfront gave me real peace of mind.",
    rating: 5,
  },
  {
    id: "t4",
    patientName: "Bikash T.",
    location: "Bansbari, Kathmandu",
    treatment: "Allergy Patch Testing & Eczema Management",
    doctorName: "Dr. Sudip Parajuli",
    quote:
      "I suffered from recurring hand eczema for three years before Medanta ran a formal Patch Test. Identifying the exact chemical allergen in my workplace products completely changed my recovery.",
    rating: 5,
  },
];
