export interface ConcernItem {
  id: string;
  title: string;
  shortLabel: string;
  clinicalSummary: string;
  commonTriggers: string[];
  recommendedProcedures: {
    name: string;
    startingPrice: string;
    tabId: "clinical" | "cosmetology" | "laser" | "dermatosurgery";
  }[];
  typicalTimeline: string;
  appointmentCategory: string;
  defaultProcedure: string;
}

export const SKIN_CONCERNS: ConcernItem[] = [
  {
    id: "acne-scars",
    title: "Acne & Deep Scars",
    shortLabel: "Acne & Scars",
    clinicalSummary:
      "Active inflammatory acne, cystic breakouts, and tethered atrophic scars (ice-pick, boxcar, and rolling scars) require a two-phase clinical approach: first controlling sebaceous inflammation and bacterial colonization, then remodeling damaged dermal collagen safely for Nepali skin tones.",
    commonTriggers: [
      "Hormonal fluctuations & excess sebum",
      "Comedogenic cosmetics or steroid misuse",
      "Delayed treatment of nodular acne",
    ],
    recommendedProcedures: [
      { name: "Medical Chemical Peeling (Salicylic / Mandelic)", startingPrice: "From NPR 3,500", tabId: "cosmetology" },
      { name: "Acne Scar Subcision", startingPrice: "NPR 3,000 – 10,000", tabId: "dermatosurgery" },
      { name: "CO2 Fractional Laser Resurfacing", startingPrice: "From NPR 6,000", tabId: "laser" },
      { name: "PRP Microneedling Therapy", startingPrice: "From NPR 10,000", tabId: "cosmetology" },
    ],
    typicalTimeline: "Active acne clears in 6–8 weeks; scar remodeling spans 3–5 monthly sessions.",
    appointmentCategory: "Advanced Laser Treatments",
    defaultProcedure: "CO2 Fractional Laser",
  },
  {
    id: "melasma-pigmentation",
    title: "Melasma & Uneven Pigmentation",
    shortLabel: "Melasma & Pigmentation",
    clinicalSummary:
      "Kathmandu's high-altitude UV index intensifies melasma, solar lentigines, and post-inflammatory hyperpigmentation. Because overheated lasers or harsh bleaching creams can cause rebound darkening in Fitzpatrick III–V skin, Medanta pairs photoacoustic Pico Laser toning with medical peels and strict UV-barrier therapy.",
    commonTriggers: [
      "High-altitude UV & visible light exposure",
      "Pregnancy, oral contraceptives & thyroid shifts",
      "Harsh fairness or steroid-laced creams",
    ],
    recommendedProcedures: [
      { name: "Pico Laser Toning & Pigment Clearance", startingPrice: "NPR 8,000 – 10,000", tabId: "laser" },
      { name: "Medical Chemical Peeling for Melasma", startingPrice: "From NPR 3,500", tabId: "cosmetology" },
      { name: "Skin Brightening & Tan Removal Protocol", startingPrice: "Customized Plan", tabId: "cosmetology" },
    ],
    typicalTimeline: "Visible brightening within 4–6 weeks; full pigment stabilization across 4–6 sessions.",
    appointmentCategory: "Advanced Laser Treatments",
    defaultProcedure: "Pico Laser (Melasma, Pigmentation & Tattoo Removal)",
  },
  {
    id: "hair-fall",
    title: "Hair Fall & Thinning",
    shortLabel: "Hair Fall & Thinning",
    clinicalSummary:
      "Whether driven by pattern hair loss (androgenetic alopecia), nutritional deficiencies, post-illness telogen effluvium, or scalp inflammation, early trichoscopic diagnosis preserves active follicles. Our regenerative protocols deliver concentrated autologous growth factors and exosomes directly to the follicular bulb.",
    commonTriggers: [
      "Genetic follicle sensitivity (DHT)",
      "Iron, Vitamin D, B12, or thyroid imbalance",
      "Post-stress or post-viral shedding",
    ],
    recommendedProcedures: [
      { name: "GFC (Growth Factor Concentrate) Therapy", startingPrice: "NPR 12,500", tabId: "cosmetology" },
      { name: "Exosomes Regenerative Hair Therapy", startingPrice: "NPR 12,500", tabId: "cosmetology" },
      { name: "PRP Hair Restoration", startingPrice: "From NPR 10,000", tabId: "cosmetology" },
      { name: "Hair Transplant Surgery", startingPrice: "Consultation-based", tabId: "cosmetology" },
    ],
    typicalTimeline: "Shedding stabilizes in 4–6 weeks; density improvement seen over 3–4 monthly sessions.",
    appointmentCategory: "Cosmetology, Anti-Aging & Hair Restoration",
    defaultProcedure: "GFC (Growth Factor Concentrate) for Hair & Face",
  },
  {
    id: "moles-warts-cysts",
    title: "Moles, Warts & Cysts",
    shortLabel: "Moles, Warts & Cysts",
    clinicalSummary:
      "Benign skin growths such as compound nevi (moles), viral warts, acrochordons (skin tags), seborrheic keratoses, sebaceous cysts, and lipomas require precise dermoscopic evaluation before removal. Whenever clinically indicated, excised tissue is sent for Histopathology (HPE) to rule out cellular atypia.",
    commonTriggers: [
      "Human Papillomavirus (warts)",
      "Blocked pilosebaceous ducts (cysts)",
      "Friction & genetic predisposition (skin tags/lipomas)",
    ],
    recommendedProcedures: [
      { name: "Mole, Wart & Skin Tag Electrocautery", startingPrice: "NPR 5,000 – 15,000", tabId: "dermatosurgery" },
      { name: "Cyst Removal / Lipoma Excision", startingPrice: "From NPR 8,000", tabId: "dermatosurgery" },
      { name: "Podowart & TCA Chemical Application", startingPrice: "NPR 3,000 – 5,000", tabId: "clinical" },
      { name: "Skin Biopsy & Histopathology (HPE)", startingPrice: "Biopsy from NPR 8,000 | HPE NPR 3,000", tabId: "clinical" },
    ],
    typicalTimeline: "Single-visit outpatient procedure under local anesthesia; 5–10 day surface healing.",
    appointmentCategory: "Dermatosurgeries",
    defaultProcedure: "Mole, Wart, Skin Tag & Corn Removal",
  },
  {
    id: "anti-aging-glow",
    title: "Anti-Aging & Skin Glow",
    shortLabel: "Anti-Aging & Glow",
    clinicalSummary:
      "Urban pollution, dehydration, and natural collagen decline lead to dull texture, dynamic expression lines, under-eye hollowing, and loss of facial contour. Medanta offers non-surgical medical aesthetics—from HydraFacial detoxification to Botox, hyaluronic fillers, and thread lifts—designed for subtle, natural-looking rejuvenation.",
    commonTriggers: [
      "Kathmandu dust, PM2.5 & oxidative stress",
      "Photoaging & collagen loss after age 25",
      "Dynamic muscle creasing (forehead, crow's feet)",
    ],
    recommendedProcedures: [
      { name: "HydraFacial / Clinical Med-Facial", startingPrice: "NPR 3,500 – 4,500", tabId: "cosmetology" },
      { name: "Botox Injections (Dynamic Wrinkles)", startingPrice: "NPR 650 per unit", tabId: "cosmetology" },
      { name: "Vampire Facial (Microneedling + PRP)", startingPrice: "From NPR 10,000", tabId: "cosmetology" },
      { name: "Dermal Fillers & Non-Surgical Face Lift", startingPrice: "Consultation-based", tabId: "cosmetology" },
    ],
    typicalTimeline: "Zero-downtime glow immediately after HydraFacial; Botox peaks at 7–14 days.",
    appointmentCategory: "Cosmetology, Anti-Aging & Hair Restoration",
    defaultProcedure: "HydraFacial / Med-Facial",
  },
  {
    id: "allergies-eczema",
    title: "Chronic Skin Allergies & Eczema",
    shortLabel: "Allergies & Eczema",
    clinicalSummary:
      "Recurrent itching, hand eczema, urticaria (hives), psoriasis, and stubborn fungal or contact rashes often persist when only temporary symptom relief is given. Our dermatology and allergy specialists perform formal Patch and Prick Testing alongside skin biopsies when needed to pinpoint the exact trigger.",
    commonTriggers: [
      "Contact allergens (hair dye, nickel, fragrances)",
      "Aeroallergens, dust mites & seasonal flares",
      "Skin barrier impairment & secondary infection",
    ],
    recommendedProcedures: [
      { name: "Comprehensive Skin, Hair & Nail Consultation", startingPrice: "OPD Consultation", tabId: "clinical" },
      { name: "Allergy Patch Test & Skin Prick Test", startingPrice: "From NPR 8,000", tabId: "clinical" },
      { name: "Diagnostic Skin Biopsy + HPE", startingPrice: "From NPR 8,000 + NPR 3,000", tabId: "clinical" },
      { name: "Tri-Cort Intralesional Injection", startingPrice: "10mg NPR 1,800 | 40mg NPR 2,200", tabId: "clinical" },
    ],
    typicalTimeline: "Prick test reads in 20 minutes; Patch test completes over 48–96 hours.",
    appointmentCategory: "Clinical Dermatology & Diagnostics",
    defaultProcedure: "Allergy Testing (Patch Test & Prick Test)",
  },
];
