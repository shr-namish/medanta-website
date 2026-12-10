export interface DoctorProfile {
  slug: string;
  name: string;
  credentials: string;
  title: string;
  specialties: string[];
  nmcNumber: string;
  opdSchedule: string;
  experienceHighlights: string;
  bio: string;
  clinicalFocus: string[];
  initials: string;
  accentColor: "crimson" | "teal";
}

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-anil-kumar-das",
    name: "Dr. Anil Kumar Das",
    credentials: "MBBS, DD, MD",
    title: "Senior Dermatologist, Venereologist & Dermato-Surgeon",
    specialties: [
      "Cutaneous & Laser Surgery (Fellowship Trained)",
      "Master Trainer in STIs & Venereology",
      "Complex Dermatosurgery & Vitiligo Grafting",
    ],
    nmcNumber: "1732",
    opdSchedule: "Sun – Fri: Morning & Afternoon OPD (By Appointment)",
    experienceHighlights: "Fellowship Training in Cutaneous & Laser Surgery | Master Trainer in STIs",
    bio: "Dr. Anil Kumar Das brings senior clinical leadership across medical dermatology, venereology, and advanced cutaneous surgery. With specialized fellowship training in cutaneous and laser surgery and recognition as a Master Trainer in Sexually Transmitted Infections (STIs), he manages complex chronic dermatoses, vitiligo surgical grafting, scar revisions, and precision laser interventions.",
    clinicalFocus: [
      "Vitiligo Surgery & Skin Grafting",
      "Acne Scar Subcision & Scar Revision",
      "CO2 & Pico Laser Interventions",
      "STI & Venereology Management",
    ],
    initials: "AD",
    accentColor: "crimson",
  },
  {
    slug: "dr-sudip-parajuli",
    name: "Dr. Sudip Parajuli",
    credentials: "MD, IFAAD",
    title: "Consultant Dermatologist",
    specialties: [
      "Clinical & Inflammatory Dermatology",
      "International Fellow of the American Academy of Dermatology (IFAAD)",
      "Autoimmune, Eczema & Psoriasis Care",
    ],
    nmcNumber: "4965",
    opdSchedule: "Sun – Fri: Afternoon & Evening OPD",
    experienceHighlights: "MD Dermatology | International Fellow of American Academy of Dermatology",
    bio: "Dr. Sudip Parajuli is a Consultant Dermatologist and International Fellow of the American Academy of Dermatology (IFAAD). He specializes in evidence-based management of chronic inflammatory skin diseases, autoimmune blistering disorders, psoriasis, pediatric and adult eczema, and diagnostic skin histopathology correlation.",
    clinicalFocus: [
      "Psoriasis & Chronic Eczema",
      "Autoimmune & Bullous Skin Disorders",
      "Diagnostic Skin Biopsy & HPE Correlation",
      "Evidence-Based Acne & Rosacea Care",
    ],
    initials: "SP",
    accentColor: "teal",
  },
  {
    slug: "dr-rita-shrestha",
    name: "Dr. Rita Shrestha",
    credentials: "MBBS, DD (BKK)",
    title: "Dermatologist & Venereologist",
    specialties: [
      "Clinical Dermatology & Women's Skin Health",
      "Pigmentation & Melasma Management",
      "Venereology & Genital Dermatology",
    ],
    nmcNumber: "1857",
    opdSchedule: "Sun – Fri: Morning & Afternoon OPD",
    experienceHighlights: "MBBS, Diploma in Dermatology (Bangkok)",
    bio: "Trained in Bangkok (DD, BKK), Dr. Rita Shrestha offers comprehensive dermatological and venereological care with a deep focus on pigmentary disorders, melasma, fungal infections, and women's dermatological concerns. Her patient-centered consultations emphasize safe, sustainable skincare regimens tailored to Kathmandu's climate.",
    clinicalFocus: [
      "Melasma & Facial Pigmentation",
      "Clinical Peels & Skin Brightening",
      "Fungal & Bacterial Skin Infections",
      "Venereology & Reproductive Skin Health",
    ],
    initials: "RS",
    accentColor: "crimson",
  },
  {
    slug: "dr-jenny-pun-thapa",
    name: "Dr. Jenny Pun Thapa",
    credentials: "MBBS, MD",
    title: "Dermatologist, Venereologist, Cosmetic Dermatologist & Dermatosurgeon",
    specialties: [
      "Cosmetic Dermatology & Injectables",
      "Dermatosurgery & Ear/Nose Lobe Repair",
      "Aesthetic Lasers & Anti-Aging",
    ],
    nmcNumber: "10090",
    opdSchedule: "Sun – Sat: Morning & Afternoon OPD",
    experienceHighlights: "MD Dermatology | Cosmetic Dermatology & Cutaneous Surgery",
    bio: "Dr. Jenny Pun Thapa combines strong medical dermatology training with refined expertise in cosmetic dermatology and minor dermatosurgery. Patients consult her for natural-looking Botox and dermal fillers, HydraFacials, chemical peels, scar revision, mole/cyst removal, and delicate earlobe or nose-piercing repair.",
    clinicalFocus: [
      "Botox, Fillers & Non-Surgical Face Lift",
      "HydraFacial & Medical Chemical Peels",
      "Mole, Wart & Cyst Dermatosurgery",
      "Ear Lobe & Nose Hole Repair",
    ],
    initials: "JP",
    accentColor: "teal",
  },
  {
    slug: "dr-kiran-lohanee",
    name: "Dr. Kiran Lohanee",
    credentials: "MBBS, MD (Dermatology)",
    title: "Dermatologist, Venereology & Leprology Specialist",
    specialties: [
      "Dermatology, Venereology & Leprology",
      "Nail Disorders & Nail Surgery",
      "Infectious & Chronic Dermatoses",
    ],
    nmcNumber: "19914",
    opdSchedule: "Sun – Fri: Afternoon & Evening OPD",
    experienceHighlights: "MD (Dermatology, Venereology & Leprology)",
    bio: "Dr. Kiran Lohanee is an MD specialist in Dermatology, Venereology, and Leprology dedicated to accurate diagnosis of acute and chronic skin, hair, and nail diseases. He manages complex nail disorders, ingrown toenails requiring nail avulsion, leprosy and infectious dermatoses, keloid intralesional therapy, and routine clinical dermatology.",
    clinicalFocus: [
      "Nail Disorders & Nail Avulsion Surgery",
      "Leprology & Hansen's Disease Care",
      "Keloid & Alopecia Tri-Cort Therapy",
      "Comprehensive Adult & Pediatric Skin Care",
    ],
    initials: "KL",
    accentColor: "crimson",
  },
  {
    slug: "dr-bikrant-dhakal",
    name: "Dr. Bikrant Dhakal",
    credentials: "MBBS, MD",
    title: "Dermato-Cosmetologist, Skin Laser Surgeon & Allergy Specialist",
    specialties: [
      "Skin Laser Surgery (Pico, CO2, LHR)",
      "Allergy Patch & Prick Testing",
      "PRP, GFC & Exosomes Hair Restoration",
    ],
    nmcNumber: "8931",
    opdSchedule: "Sun – Sat: Morning, Afternoon & Evening Slots",
    experienceHighlights: "MD | Dermato-Cosmetologist, Laser Surgeon & Allergy Specialist",
    bio: "Dr. Bikrant Dhakal specializes in laser dermatology, diagnostic allergy testing, and regenerative hair and skin therapies. He leads precision Pico Laser toning, CO2 Fractional resurfacing, Permanent Laser Hair Reduction, formal Allergy Patch and Prick testing, and GFC/Exosomes protocols for pattern hair loss.",
    clinicalFocus: [
      "Pico Laser, CO2 Laser & Laser Hair Reduction",
      "Patch Test & Prick Allergy Diagnostics",
      "PRP, GFC & Exosomes Hair Therapy",
      "Hyperhidrosis & Aesthetic Rejuvenation",
    ],
    initials: "BD",
    accentColor: "teal",
  },
];
