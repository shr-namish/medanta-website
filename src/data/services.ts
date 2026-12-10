export type ServiceCategoryId = "clinical" | "cosmetology" | "laser" | "dermatosurgery";

export interface ServiceItem {
  id: string;
  category: ServiceCategoryId;
  name: string;
  priceLabel: string;
  downtime: string;
  sessionNote: string;
  description: string;
  treats: string[];
}

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  pillarTitle: string;
  pillarSummary: string;
  highlights: string[];
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: "clinical",
    label: "Clinical Dermatology & Diagnostics",
    shortLabel: "Clinical & Diagnostics",
    pillarTitle: "Medical & Clinical Dermatology",
    pillarSummary:
      "Evidence-based diagnosis and medical management of acute and chronic skin, hair, nail, allergic, and venereological conditions, backed by formal Patch/Prick allergy testing and diagnostic histopathology.",
    highlights: [
      "Eczema, Psoriasis, Urticaria & Acne",
      "Patch & Prick Allergy Diagnostics",
      "Skin Biopsy & Histopathology (HPE)",
      "Venereology, STI & Nail Care",
    ],
  },
  {
    id: "cosmetology",
    label: "Cosmetology, Anti-Aging & Hair Restoration",
    shortLabel: "Cosmetology & Hair",
    pillarTitle: "Cosmetology & Aesthetic Medicine",
    pillarSummary:
      "Physician-administered medical facials, chemical peels, neuromodulators (Botox), dermal fillers, thread lifts, and regenerative PRP, GFC, and Exosomes protocols for skin and hair.",
    highlights: [
      "HydraFacial & Medical Peels",
      "Botox, Fillers & Thread Lifts",
      "PRP, GFC & Exosomes Hair Therapy",
      "Brightening, Dark Lips & Hair Transplant",
    ],
  },
  {
    id: "laser",
    label: "Advanced Laser Treatments",
    shortLabel: "Laser Treatments",
    pillarTitle: "Advanced Laser & Hair Restoration",
    pillarSummary:
      "FDA-approved Pico Laser, CO2 Fractional Laser, and Permanent Laser Hair Reduction systems calibrated specifically for Nepali Fitzpatrick III–V skin phototypes to maximize clearance safely.",
    highlights: [
      "Pico Laser for Melasma & Tattoos",
      "CO2 Fractional for Deep Scars",
      "Permanent Laser Hair Reduction",
      "Fitzpatrick III–V Safe Fluence",
    ],
  },
  {
    id: "dermatosurgery",
    label: "Dermatosurgeries",
    shortLabel: "Dermatosurgery",
    pillarTitle: "Dermatosurgery & Diagnostics",
    pillarSummary:
      "Sterile outpatient cutaneous surgeries performed under local anesthesia by NMC-certified dermatosurgeons—from mole, wart, and cyst excisions to vitiligo grafting, subcision, and nail surgery.",
    highlights: [
      "Cyst, Lipoma, Mole & Wart Removal",
      "Acne Scar Subcision & Scar Revision",
      "Vitiligo Surgery & Skin Grafting",
      "Ear/Nose Hole Repair & Nail Avulsion",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  // TAB 1: Clinical Dermatology & Diagnostics
  {
    id: "comprehensive-consultation",
    category: "clinical",
    name: "Comprehensive Skin, Hair & Nail Consultation",
    priceLabel: "Standard OPD Fee (1-Week Follow-Up Included)",
    downtime: "None",
    sessionNote: "20–30 min MD specialist evaluation",
    description:
      "Thorough clinical evaluation with an NMC-registered MD Dermatologist & Venereologist covering acute and chronic rashes, acne, rosacea, psoriasis, fungal infections, hair loss, nail dystrophies, and sexually transmitted infections (STIs). Includes dermoscopic or trichoscopic inspection where needed and a tailored prescription plus sun-care plan. Returning within 7 days with your original OPD ticket covers your scheduled follow-up review.",
    treats: ["Acne & Rosacea", "Eczema & Psoriasis", "Fungal & Viral Infections", "Hair & Nail Disorders", "STI / Venereology"],
  },
  {
    id: "allergy-testing",
    category: "clinical",
    name: "Allergy Testing: Patch Test & Skin Prick Test",
    priceLabel: "Patch Test from NPR 8,000 | Prick Test (Consultation-based)",
    downtime: "None (avoid wetting back for 96 hrs during Patch Test)",
    sessionNote: "Prick: 20 min | Patch: 48 & 96 hr readings",
    description:
      "Diagnostic allergy panels designed to uncover hidden triggers behind chronic eczema, facial dermatitis, occupational hand rashes, and recurrent hives (urticaria). The Patch Test applies standardized allergen chambers (metals, hair dye PPD, fragrances, preservatives) on the upper back and is read at 48 and 96 hours for delayed contact allergy. The Skin Prick Test identifies immediate IgE sensitivity to pollens, dust mites, and food allergens within 20 minutes.",
    treats: ["Allergic Contact Dermatitis", "Chronic Hand & Facial Eczema", "Hair Dye / Cosmetic Allergy", "Chronic Urticaria"],
  },
  {
    id: "skin-biopsy",
    category: "clinical",
    name: "Skin Biopsy (Incisional / Excisional / Punch Biopsy)",
    priceLabel: "From NPR 8,000",
    downtime: "5–7 days minor suture care",
    sessionNote: "20–30 min under local anesthesia",
    description:
      "Precision tissue sampling performed under local infiltration anesthesia to establish a definitive microscopic diagnosis for atypical moles, persistent plaques, blistering diseases, or unexplained pigmentation. Depending on lesion depth and size, your dermatosurgeon selects a sterile 3–4 mm punch, incisional wedge, or complete excisional biopsy with fine cosmetic suturing. Ensures critical lesions are accurately diagnosed rather than treated empirically.",
    treats: ["Atypical Pigmented Lesions", "Autoimmune Blistering Diseases", "Chronic Undiagnosed Rashes", "Suspected Skin Tumors"],
  },
  {
    id: "histopathology-hpe",
    category: "clinical",
    name: "Histopathology Examination (HPE)",
    priceLabel: "NPR 3,000",
    downtime: "None (laboratory analysis)",
    sessionNote: "Report typically in 5–7 working days",
    description:
      "Formal dermatopathological processing, staining, and microscopic interpretation of biopsied or excised skin, cyst, or mole specimens. Combining clinical morphology with HPE findings allows our MD dermatologists to confirm benign vs. dysplastic pathology and guide exact medical or surgical follow-up.",
    treats: ["Biopsy Specimen Confirmation", "Excised Cyst / Mole Pathology", "Inflammatory Dermatosis Typing"],
  },
  {
    id: "tricort-injection",
    category: "clinical",
    name: "Tri-Cort Intralesional Injection (10mg / 40mg)",
    priceLabel: "10mg: NPR 1,800 | 40mg: NPR 2,200",
    downtime: "Minimal (same-day return to routine)",
    sessionNote: "10 min OPD procedure; spaced 3–4 weeks",
    description:
      "Targeted micro-injections of triamcinolone acetonide (10 mg/mL or 40 mg/mL) delivered directly into raised keloids, hypertrophic scars, stubborn alopecia areata patches, or deep nodulocystic acne lesions. Localized delivery suppresses excessive collagen proliferation and focal inflammation while avoiding systemic steroid side effects. Dosage strength is selected precisely according to lesion thickness and anatomical site.",
    treats: ["Keloids & Hypertrophic Scars", "Alopecia Areata", "Nodulocystic Acne", "Prurigo Nodularis"],
  },
  {
    id: "podowart-tca",
    category: "clinical",
    name: "Podowart & TCA Chemical Application",
    priceLabel: "NPR 3,000 – 5,000",
    downtime: "Mild localized frosting / peeling for 3–5 days",
    sessionNote: "10–15 min clinic application",
    description:
      "Controlled physician-applied chemical destruction using podophyllin/podowart resin or high-strength Trichloroacetic Acid (TCA) for viral warts, genital condyloma, molluscum, and xanthelasma deposits. Unlike home acid remedies that burn surrounding healthy skin, clinical micro-application confines necrosis strictly to the abnormal lesion. Often requires 1–3 brief follow-up applications depending on lesion thickness.",
    treats: ["Plantar & Common Warts", "Genital Warts (Condyloma)", "Xanthelasma Palpebrarum", "Seborrheic Keratoses"],
  },
  {
    id: "medical-dressing",
    category: "clinical",
    name: "Sterile Medical Dressing (Small / Medium / Large)",
    priceLabel: "From NPR 500",
    downtime: "None",
    sessionNote: "10–20 min aseptic wound care",
    description:
      "Aseptic wound cleansing, debridement, and specialized hydrocolloid, non-adherent, or antimicrobial dressing changes for post-dermatosurgery incisions, leg ulcers, infected eczema, and burn healing. Sized proportionally (Small, Medium, or Large) so patients pay fairly for exact sterile consumables used. Proper clinical dressing prevents secondary bacterial infection and minimizes scarring.",
    treats: ["Post-Surgical Incisions", "Venous & Diabetic Skin Ulcers", "Exudative Eczema & Burns", "Abscess & Cyst Cavities"],
  },

  // TAB 2: Cosmetology, Anti-Aging & Hair Restoration
  {
    id: "hydrafacial",
    category: "cosmetology",
    name: "HydraFacial / Clinical Med-Facial",
    priceLabel: "NPR 3,500 – 4,500",
    downtime: "Zero downtime (immediate event-ready glow)",
    sessionNote: "45–60 min multi-step vortex facial",
    description:
      "Medical-grade multi-step hydrodermabrasion combining gentle lactic/salicylic exfoliation, painless vacuum extraction of blackheads and urban dust debris, and simultaneous infusion of hyaluronic acid, peptides, and antioxidants. Ideal for Kathmandu pollution congestion, dehydrated skin, and pre-event brightening without the harsh squeezing of salon facials. Safe for sensitive and acne-prone skin types.",
    treats: ["Congested Pores & Blackheads", "Dull & Dehydrated Skin", "Uneven Texture", "Pre-Event Radiance"],
  },
  {
    id: "chemical-peel",
    category: "cosmetology",
    name: "Medical Chemical Peeling (Acne, Melasma & Glow)",
    priceLabel: "From NPR 3,500",
    downtime: "1–3 days mild micro-flaking",
    sessionNote: "20–30 min; 4–6 sessions recommended",
    description:
      "Controlled clinical exfoliation using dermatologist-formulated concentrations of Glycolic, Salicylic, Mandelic, Azelaic, or Yellow/Retinol peels tailored to Fitzpatrick III–V skin. Clears comedonal acne, fades post-inflammatory dark spots, regulates oil production, and softens epidermal melasma. Each peel is timed under medical supervision and neutralized precisely to avoid irritation.",
    treats: ["Active Acne & Post-Acne Marks", "Melasma & Sun Tan", "Oily Skin & Open Pores", "Dull Complexion"],
  },
  {
    id: "prp-microneedling",
    category: "cosmetology",
    name: "PRP Therapy / Microneedling / Vampire Facial",
    priceLabel: "From NPR 10,000",
    downtime: "24–48 hrs mild erythema (redness)",
    sessionNote: "45–60 min with numbing cream",
    description:
      "Autologous Platelet-Rich Plasma (PRP) derived from a small draw of your own blood is paired with precision medical microneedling or targeted scalp micro-injections. Concentrated platelet growth factors stimulate dermal collagen remodeling for acne scars and fine lines (Vampire Facial) while prolonging the active anagen growth phase in thinning hair follicles. Performed strictly with sterile single-use cartridges.",
    treats: ["Early Hair Thinning", "Acne Scars & Enlarged Pores", "Fine Lines & Skin Laxity", "Dull Facial Texture"],
  },
  {
    id: "gfc-therapy",
    category: "cosmetology",
    name: "GFC (Growth Factor Concentrate) for Hair & Face",
    priceLabel: "NPR 12,500",
    downtime: "Minimal (no RBC/WBC inflammation)",
    sessionNote: "45 min; 3–4 monthly sessions",
    description:
      "Next-generation acellular regenerative therapy that extracts and concentrates pure growth factors (PDGF, VEGF, IGF-1, EGF) from your blood using specialized activator tubes—eliminating red blood cells and unwanted inflammatory debris. Delivers higher, standardized growth factor potency than conventional PRP with noticeably less scalp soreness or facial swelling. Highly effective for androgenetic alopecia and facial rejuvenation.",
    treats: ["Male & Female Pattern Hair Loss", "Post-Stress Telogen Effluvium", "Facial Skin Rejuvenation", "Post-Transplant Graft Support"],
  },
  {
    id: "exosomes-therapy",
    category: "cosmetology",
    name: "Exosomes Regenerative Skin & Hair Therapy",
    priceLabel: "NPR 12,500",
    downtime: "24 hrs mild redness when microneedled",
    sessionNote: "45 min outpatient regenerative protocol",
    description:
      "Advanced cell-free regenerative signaling therapy packed with purified extracellular vesicles, bioactive peptides, coenzymes, and growth cytokines. When delivered via microneedling or micro-channeling into the scalp or dermis, exosomes accelerate follicle reactivation, calm chronic scalp inflammation, and repair photoaged or scarred skin barrier architecture. Frequently chosen by patients seeking maximum regenerative density with minimal sessions.",
    treats: ["Stubborn Hair Miniaturization", "Atrophic Scars & Photoaging", "Inflamed / Sensitive Skin", "Skin Barrier Repair"],
  },
  {
    id: "botox-injections",
    category: "cosmetology",
    name: "Botox Injections (Anti-Wrinkle & Contouring)",
    priceLabel: "NPR 650 per unit",
    downtime: "Zero downtime; full effect in 7–14 days",
    sessionNote: "15–20 min precision MD injection",
    description:
      "FDA-approved botulinum toxin micro-dosing administered exclusively by trained MD dermatologists to relax hyperactive facial muscles responsible for forehead lines, glabellar frown lines (11s), crow's feet, bunny lines, and masseter jawline fullness. Preserves natural facial expressiveness while preventing static wrinkle etching. Effects typically last 4–6 months.",
    treats: ["Forehead & Frown Lines", "Crow's Feet", "Masseter Jaw Slimming", "Gummy Smile & Neck Bands"],
  },
  {
    id: "fillers-threads-facelift",
    category: "cosmetology",
    name: "Dermal Fillers, Thread Lift & Non-Surgical Face Lift / Nose Job",
    priceLabel: "Consultation-based (Transparent Quote)",
    downtime: "1–3 days mild swelling",
    sessionNote: "30–60 min MD aesthetic procedure",
    description:
      "Bespoke structural facial harmonization using cross-linked hyaluronic acid dermal fillers and absorbable PDO/PCL lifting threads to restore mid-face volume, soften nasolabial folds, define the jawline/chin, and refine nasal bridge contour without surgery. Every vascular plane is mapped carefully for patient safety and balanced, natural proportions.",
    treats: ["Mid-Face Volume Loss & Smile Lines", "Non-Surgical Nose Contouring", "Jowl Sagging & Jawline Lift", "Under-Eye Hollows & Lip Shaping"],
  },
  {
    id: "brightening-dark-circles-lips",
    category: "cosmetology",
    name: "Skin Brightening, Tan Removal, Dark Circles & Dark Lips Treatment",
    priceLabel: "Customized Medical Plan",
    downtime: "Zero to minimal flaking",
    sessionNote: "Targeted multi-modality protocols",
    description:
      "Targeted pigment-corrective programs combining glutathione/vitamin-C mesotherapy, under-eye peptide boosters, gentle Q-switched/Pico lip toning, and depigmenting medical peels to safely address stubborn sun tan, periorbital hyperpigmentation (dark circles), and smoker's or constitutional lip darkening. Protocols are free of mercury or illicit bleaching steroids.",
    treats: ["Periorbital Dark Circles", "Lip Pigmentation / Dark Lips", "Stubborn Sun Tan", "Uneven Neck & Body Tone"],
  },
  {
    id: "hyperhidrosis-hair-transplant",
    category: "cosmetology",
    name: "Hyperhidrosis (Excessive Sweating) & Hair Transplant Surgery",
    priceLabel: "Consultation-based",
    downtime: "Hyperhidrosis: None | Transplant: 5–7 days recovery",
    sessionNote: "Tailored medical or surgical plan",
    description:
      "Dedicated medical solutions for palmar, plantar, and axillary hyperhidrosis (including targeted neuromodulator micro-injections that block sweat glands for 6–9 months) alongside permanent Follicular Unit Extraction (FUE) Hair Transplant surgery for advanced baldness. Transplant candidates undergo full donor-density mapping and hairline design before scheduling.",
    treats: ["Excessive Underarm / Palm Sweating", "Advanced Pattern Baldness", "Receding Hairline & Crown Thinning", "Eyebrow / Beard Restoration"],
  },

  // TAB 3: Advanced Laser Treatments
  {
    id: "pico-laser",
    category: "laser",
    name: "Pico Laser (Melasma, Pigmentation & Tattoo Removal)",
    priceLabel: "NPR 8,000 – 10,000",
    downtime: "Zero to 24 hrs mild pinkness (no blistering)",
    sessionNote: "20–30 min; 4–8 sessions depending on depth",
    description:
      "Ultra-short picosecond laser pulses shatter stubborn dermal melanin, melasma clusters, sun spots, freckles, and multi-colored tattoo ink through a photoacoustic shockwave rather than intense thermal heat. Because it spares surrounding tissue from heat buildup, Pico Laser is the gold standard for safely clearing pigmentation in Nepali Fitzpatrick III–V skin without rebound darkening.",
    treats: ["Melasma & Dermal Pigmentation", "Freckles & Solar Lentigines", "Amateur & Professional Tattoos", "Post-Acne Hyperpigmentation & Nevus of Ota"],
  },
  {
    id: "co2-fractional-laser",
    category: "laser",
    name: "CO2 Fractional Laser (Acne Scars, Stretch Marks & Resurfacing)",
    priceLabel: "From NPR 6,000",
    downtime: "4–6 days micro-crusting & redness",
    sessionNote: "30–45 min with topical anesthetic cream",
    description:
      "Micro-ablative 10,600 nm fractional carbon dioxide laser creates microscopic thermal columns deep within scarred dermis while leaving surrounding bridges of healthy skin intact for rapid healing. Triggers powerful neocollagenesis to smooth depressed acne scars, surgical scars, enlarged pores, and white/red stretch marks (striae). Often paired with subcision or PRP for maximal scar elevation.",
    treats: ["Rolling & Boxcar Acne Scars", "Stretch Marks (Striae)", "Traumatic & Surgical Scars", "Photoaged Texture & Enlarged Pores"],
  },
  {
    id: "laser-hair-reduction",
    category: "laser",
    name: "Permanent Laser Hair Reduction (LHR)",
    priceLabel: "From NPR 6,000",
    downtime: "Zero downtime (mild 2-hr follicular warmth)",
    sessionNote: "15–60 min by body zone; 6–8 sessions",
    description:
      "Medical-grade selective photothermolysis targets melanin inside active hair bulbs to progressively reduce unwanted facial, underarm, bikini, arm, leg, or full-body hair while protecting darker epidermal tones with integrated contact cooling. Resolves painful ingrown hairs, razor bumps (pseudofolliculitis), and PCOS-related facial hirsutism safely and predictably.",
    treats: ["Facial & Chin Hirsutism (PCOS)", "Underarms, Arms & Legs", "Bikini & Full Body Hair", "Chronic Ingrown Hairs"],
  },

  // TAB 4: Dermatosurgeries
  {
    id: "cyst-lipoma-excision",
    category: "dermatosurgery",
    name: "Cyst Removal / Lipoma Excision",
    priceLabel: "From NPR 8,000",
    downtime: "7–10 days until suture removal",
    sessionNote: "30–45 min sterile minor OT procedure",
    description:
      "Complete surgical enucleation of sebaceous (epidermoid) cysts—including the entire cyst wall/sac to prevent recurrence—and subcutaneous lipomas under local anesthesia. Performed through minimal-tension incisions closed with fine subcuticular or interrupted sutures for an inconspicuous linear scar. Specimens can be sent for HPE confirmation when indicated.",
    treats: ["Sebaceous / Epidermoid Cysts", "Subcutaneous Lipomas", "Pilar Scalp Cysts", "Recurrent Infected Cysts (once settled)"],
  },
  {
    id: "mole-wart-electrocautery",
    category: "dermatosurgery",
    name: "Mole, Wart, Skin Tag & Corn Removal (Electrocautery / Electrofulguration)",
    priceLabel: "NPR 5,000 – 15,000",
    downtime: "5–10 days tiny scab healing",
    sessionNote: "15–30 min under local or topical anesthesia",
    description:
      "High-frequency radiofrequency electrocautery, electrofulguration, or shave excision for benign melanocytic moles, viral warts, neck/underarm skin tags (acrochordons), DPN, and painful foot corns. Precision energy vaporizes unwanted growths layer by layer with instant hemostasis and minimal collateral thermal spread. Price scales transparently with lesion count and size.",
    treats: ["Benign Facial & Body Moles", "Skin Tags & DPN", "Stubborn Viral Warts", "Painful Foot Corns"],
  },
  {
    id: "scar-revision-subcision",
    category: "dermatosurgery",
    name: "Scar Revision Surgery & Acne Scar Subcision",
    priceLabel: "Scar Revision from NPR 15,000 | Subcision NPR 3,000 – 10,000",
    downtime: "Subcision: 2–4 days mild bruising | Revision: 7–10 days",
    sessionNote: "20–45 min outpatient cutaneous surgery",
    description:
      "Acne Scar Subcision uses a specialized Nokor needle or blunt cannula under local anesthesia to mechanically release fibrotic bands pulling rolling scars downward, allowing fresh collagen to lift the depression. For wide, depressed, or misaligned traumatic/surgical scars, formal Scar Revision (Z-plasty, W-plasty, or geometric broken-line closure) reorients tension lines so the healed scar blends naturally.",
    treats: ["Tethered Rolling Acne Scars", "Wide Traumatic or Burn Scars", "Depressed Chickenpox Scars", "Contracted Surgical Scars"],
  },
  {
    id: "vitiligo-surgery",
    category: "dermatosurgery",
    name: "Vitiligo Surgery & Skin Grafting",
    priceLabel: "From NPR 15,000",
    downtime: "10–14 days protective dressing",
    sessionNote: "60–90 min for stable vitiligo patches",
    description:
      "Autologous melanocyte-transfer procedures—including punch grafting, suction blister epidermal grafting, and split-thickness skin grafting—for localized vitiligo patches that have remained completely stable (no new spread) for at least 12 months. Transfers healthy pigment-producing melanocytes from a concealed donor site (thigh/buttock) to repigment resistant white patches.",
    treats: ["Stable Segmental Vitiligo", "Resistant Lip / Acral Vitiligo Patches", "Post-Burn Leucoderma"],
  },
  {
    id: "earlobe-nose-repair",
    category: "dermatosurgery",
    name: "Ear Lobe / Nose Hole Repair",
    priceLabel: "NPR 12,000",
    downtime: "7–10 days until fine suture removal",
    sessionNote: "25–40 min micro-surgical repair",
    description:
      "Delicate reconstructive lobuloplasty and alar rim repair under local anesthesia to correct split, stretched, or torn earlobes from heavy earrings as well as enlarged nose-piercing tracts. Torn epithelial edges are freshened and aligned in layered tension-free closure to restore a smooth, natural contour. Re-piercing is safely possible 8–12 weeks post-healing.",
    treats: ["Split or Torn Earlobes", "Stretched Heavy-Earring Holes", "Enlarged Nose-Pin Piercings"],
  },
  {
    id: "nail-surgery-fat-grafting",
    category: "dermatosurgery",
    name: "Nail Surgery (Nail Avulsion) & Autologous Fat Grafting",
    priceLabel: "Nail Surgery: NPR 6,000 – 10,000 | Fat Grafting: Consultation-based",
    downtime: "Nail: 7–10 days dressing | Fat Grafting: 5–7 days",
    sessionNote: "Performed under sterile digital/local block",
    description:
      "Partial or total nail plate avulsion with chemical matrixectomy for painful recurrent ingrown toenails (onychocryptosis), subungual tumors, or severely dystrophic nails—performed comfortably under digital ring block anesthesia. Also offers micro-autologous fat grafting to restore soft-tissue volume in deep facial atrophy, depressed scars, or hemifacial contour deficits.",
    treats: ["Painful Ingrown Toenails", "Chronic Nail Matrix Infection", "Deep Depressed Scars & Facial Atrophy"],
  },
];
