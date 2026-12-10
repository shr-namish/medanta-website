export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | "Pigmentation & Melasma"
    | "Acne & Scars"
    | "Hair Restoration"
    | "Laser & Aesthetics"
    | "Skin Health in Nepal";
  publishedDate: string;
  readingTime: string;
  authorSlug: string;
  authorName: string;
  authorCredentials: string;
  excerpt: string;
  relatedTreatment: string;
  relatedCategoryQuery: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaways: string[];
}

export const BLOG_CATEGORIES = [
  "All Articles",
  "Pigmentation & Melasma",
  "Acne & Scars",
  "Hair Restoration",
  "Laser & Aesthetics",
  "Skin Health in Nepal",
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "complete-guide-melasma-pigmentation-kathmandu-uv",
    title: "Complete Guide to Treating Melasma & Sun Pigmentation in Kathmandu's UV Climate",
    category: "Pigmentation & Melasma",
    publishedDate: "November 24, 2026",
    readingTime: "6 min read",
    authorSlug: "dr-rita-shrestha",
    authorName: "Dr. Rita Shrestha",
    authorCredentials: "MBBS, DD (BKK) | NMC No: 1857",
    excerpt:
      "Why melasma flares so stubbornly in Kathmandu's 1,400m altitude UV index—and how Medanta combines photoacoustic Pico Laser, medical peels, and safe barrier protocols for Fitzpatrick III–V skin.",
    relatedTreatment: "Pico Laser (Melasma, Pigmentation & Tattoo Removal)",
    relatedCategoryQuery: "Advanced Laser Treatments",
    keyTakeaways: [
      "Kathmandu's 1,400-meter elevation increases UVA/UVB intensity by roughly 15–18% compared to sea level, triggering deeper melanocyte activation.",
      "Over-the-counter triple-combination steroid 'fairness' creams cause rebound darkening, telangiectasia, and skin thinning.",
      "Photoacoustic Pico Laser (NPR 8,000–10,000) shatters pigment without thermal heat, preventing rebound hyperpigmentation in Nepali skin.",
    ],
    sections: [
      {
        id: "why-kathmandu-melasma",
        heading: "Why Melasma Is Uniquely Stubborn in Kathmandu Valley",
        paragraphs: [
          "At approximately 1,400 meters above sea level, Kathmandu receives significantly higher ultraviolet (UV) and high-energy visible light exposure than low-lying cities—even on cool or overcast winter mornings. For individuals with Nepali and South Asian skin phototypes (Fitzpatrick III to V), melanocytes are biologically primed to produce protective melanin rapidly whenever triggered by UV rays, infrared heat from cooking or heaters, hormonal shifts, or mild skin inflammation.",
          "Melasma typically appears as symmetrical brown or slate-grey patches over the cheeks, forehead, upper lip, and bridge of the nose. Unlike simple surface sun tans, melasma often sits in both the superficial epidermis and the deeper dermis, surrounded by subtle hyperactive micro-vessels. This dual-layer depth explains why topical creams alone frequently plateau after a few weeks.",
        ],
      },
      {
        id: "danger-otc-creams",
        heading: "The Hidden Danger of Unprescribed Steroid & Fairness Creams",
        paragraphs: [
          "One of the most common clinical scenarios we encounter at Medanta Polyclinic in Maharajgunj is steroid-damaged melasma. Many patients arrive after using over-the-counter fairness tubes or unmonitored triple-combination creams containing potent topical steroids (such as clobetasol or mometasone) for months.",
          "While steroids temporarily blanch the skin for the first two weeks, prolonged unsupervised use damages the epidermal barrier, triggers fine spider veins (telangiectasia), stimulates unwanted facial hair, and ultimately rebounds into darker, treatment-resistant pigmentation. Safely weaning the skin off topical steroids under an MD dermatologist's supervision is always our first priority.",
        ],
        bullets: [
          "Stop any unprescribed brightening cream immediately if stopping it causes redness, burning, or rapid darkening.",
          "Avoid harsh physical scrubs or lemon/baking-soda home masks that inflame melanocytes.",
          "Look for dermatologist-guided tyrosinase inhibitors such as azelaic acid, arbutin, kojic acid, or short-contact cysteamine.",
        ],
      },
      {
        id: "pico-and-peels",
        heading: "How Pico Laser & Medical Peels Clear Pigment Safely",
        paragraphs: [
          "Older heat-based lasers often triggered post-inflammatory hyperpigmentation (PIH) in medium-to-dark Nepali skin tones. At Medanta, our laser specialists utilize Pico Laser technology (NPR 8,000 – 10,000 per session), which delivers energy in trillionths of a second. Instead of cooking pigment with thermal heat, picosecond pulses generate a gentle photoacoustic wave that shatters dense melanin clusters into microscopic dust particles cleared naturally by the body's immune cells.",
          "For epidermal melasma and diffuse sun tan, we pair or alternate Pico Laser toning with customized Medical Chemical Peels (starting from NPR 3,500)—such as modified Jessner's, mandelic, or arginine-lactic peels—that accelerate darkened corneocyte turnover without visible sheet peeling or downtime. Most patients see measurable clarity within 4 to 6 sessions spaced three to four weeks apart.",
        ],
      },
      {
        id: "daily-uv-protocol",
        heading: "The Non-Negotiable Daily Sunscreen Protocol",
        paragraphs: [
          "No laser or chemical peel can maintain results if UV and visible blue light continue stimulating pigment cells every morning. We advise every melasma patient in Nepal to apply two finger-lengths of a broad-spectrum SPF 50+ PA++++ sunscreen—ideally tinted with iron oxides to block visible light—20 minutes before stepping outdoors, and to reapply every 3 hours during midday sun or motorcycle commutes.",
          "During your consultation at Medanta Polyclinic, our dermatologists examine your pigment depth under Wood's lamp and dermoscopy to build a realistic, cost-transparent plan tailored to your exact skin tone and daily routine.",
        ],
      },
    ],
  },
  {
    slug: "co2-fractional-laser-vs-subcision-prp-acne-scars",
    title: "CO2 Fractional Laser vs. Subcision & PRP: Which Acne Scar Treatment Is Right for You?",
    category: "Acne & Scars",
    publishedDate: "November 18, 2026",
    readingTime: "7 min read",
    authorSlug: "dr-anil-kumar-das",
    authorName: "Dr. Anil Kumar Das",
    authorCredentials: "MBBS, DD, MD | NMC No: 1732",
    excerpt:
      "Not all acne scars respond to the same device. Learn how Medanta's dermatosurgeons map rolling, boxcar, and ice-pick scars to match Subcision, CO2 Fractional Laser, and PRP.",
    relatedTreatment: "CO2 Fractional Laser",
    relatedCategoryQuery: "Advanced Laser Treatments",
    keyTakeaways: [
      "Rolling scars are tethered down by fibrous bands and require Subcision (NPR 3,000–10,000) before surface lasers can lift them.",
      "CO2 Fractional Laser (from NPR 6,000) remodels deep dermal collagen to soften boxcar edges and smooth irregular skin texture.",
      "Combining Subcision + CO2 Laser + PRP/Microneedling yields markedly superior scar elevation compared to any single treatment alone.",
    ],
    sections: [
      {
        id: "diagnosing-scar-types",
        heading: "Step One: Identifying Your Exact Acne Scar Morphology",
        paragraphs: [
          "Before recommending any laser or surgical tool, an experienced dermatosurgeon classifies the exact architecture of your scars under angled clinical lighting. Most patients have a mixture of three distinct atrophic scar types—plus lingering red or brown marks (post-inflammatory erythema or hyperpigmentation) that are flat, not true indented scars.",
          "First, active cystic or inflammatory breakouts must be fully controlled with medical therapy for at least 4 to 8 weeks. Performing resurfacing lasers over active pus-filled acne risks spreading bacteria and worsening scarring.",
        ],
        bullets: [
          "Rolling Scars: Broad, wave-like depressions caused by deep fibrotic tethers pulling the skin surface downward.",
          "Boxcar Scars: Round or oval craters with sharp vertical edges, ranging from shallow to deep.",
          "Ice-Pick Scars: Narrow, deep V-shaped pits extending into the lower dermis—often best treated with focal TCA CROSS.",
        ],
      },
      {
        id: "role-of-subcision",
        heading: "Why Acne Scar Subcision Is Essential for Tethered Depressions",
        paragraphs: [
          "If your scars become noticeably shallower when you gently stretch the skin between two fingers, fibrous scar bands are anchoring the skin base to deeper subcutaneous tissue. Running a surface laser alone over tethered rolling scars gives disappointing results because the downward pull remains intact.",
          "During Acne Scar Subcision (NPR 3,000 – 10,000 at Medanta), your dermatosurgeon numbs the cheek area with local anesthesia and glides a fine Nokor needle or blunt micro-cannula beneath the scar to cleanly release those fibrotic tethers. A small localized pocket of blood and natural platelets forms underneath, acting as a biological scaffold for fresh collagen to lift the depression closer to normal skin height.",
        ],
      },
      {
        id: "co2-fractional-laser",
        heading: "CO2 Fractional Laser: Remodeling Surface Edges & Collagen",
        paragraphs: [
          "Once deep tethers are released—or when sharp-edged boxcar scars dominate—CO2 Fractional Laser (starting from NPR 6,000) delivers microscopic columns of 10,600 nm ablative energy into the scarred dermis. Because the laser beam is fractionated into tiny micro-dots separated by untouched bridges of healthy skin, healing takes just 4 to 6 days rather than weeks.",
          "Over the following 8 to 12 weeks, dermal fibroblasts produce newly organized Type I and Type III collagen, tightening enlarged pores, softening harsh boxcar borders, and smoothing overall skin texture. At Medanta, our cutaneous laser surgeons adjust pulse density and energy carefully for Nepali Fitzpatrick III–V complexions and prescribe strict post-laser barrier ointments and sun avoidance.",
        ],
      },
      {
        id: "prp-synergy",
        heading: "Adding PRP or Microneedling for Faster Healing & Density",
        paragraphs: [
          "Pairing microneedling or fractional resurfacing with autologous Platelet-Rich Plasma (PRP, from NPR 10,000) saturates the micro-channels with concentrated platelet growth factors (PDGF, TGF-beta, VEGF). Clinical experience shows this accelerates post-procedure recovery by 24 to 48 hours, calms post-laser redness, and amplifies dermal thickening.",
          "Realistically, deep acne scars improve incrementally—typically 50% to 75% smoother over 3 to 5 spaced sessions. During your Maharajgunj OPD consultation, we map out a clear sequence and exact NPR estimate before starting.",
        ],
      },
    ],
  },
  {
    slug: "prp-vs-gfc-vs-exosomes-hair-fall-nepal",
    title: "PRP vs. GFC vs. Exosomes: Modern Medical Solutions for Hair Fall & Thinning in Nepal",
    category: "Hair Restoration",
    publishedDate: "November 10, 2026",
    readingTime: "6 min read",
    authorSlug: "dr-bikrant-dhakal",
    authorName: "Dr. Bikrant Dhakal",
    authorCredentials: "MBBS, MD | NMC No: 8931",
    excerpt:
      "Confused between PRP, Growth Factor Concentrate (GFC), and Exosomes for hair loss? Here is an honest, evidence-based clinical comparison from Medanta's hair restoration team.",
    relatedTreatment: "GFC (Growth Factor Concentrate) for Hair & Face",
    relatedCategoryQuery: "Cosmetology, Anti-Aging & Hair Restoration",
    keyTakeaways: [
      "Trichoscopy and blood work (ferritin, Vitamin D, B12, TSH) always come first—regenerative injections cannot replace missing iron or thyroid balance.",
      "PRP (from NPR 10,000) is a proven baseline therapy; GFC (NPR 12,500) removes inflammatory blood cells for higher growth-factor purity and near-zero pain.",
      "Exosomes (NPR 12,500) deliver potent cell-free regenerative vesicles ideal for stubborn thinning or early miniaturization.",
    ],
    sections: [
      {
        id: "diagnosing-hair-loss",
        heading: "First: Treating the Root Cause Behind Shedding",
        paragraphs: [
          "Healthy adults shed 50 to 100 hairs daily, but noticing a widening central part, receding temples, or clumps on the pillow signals either follicular miniaturization (androgenetic alopecia) or a synchronized shedding shift (telogen effluvium). In Kathmandu, hard water minerals, seasonal stress, post-viral recovery, Vitamin D deficiency, and low iron stores frequently compound genetic hair thinning.",
          "At Medanta Polyclinic, every hair-loss consultation begins with magnified digital trichoscopy to measure hair shaft diameter diversity and rule out scalp seborrheic dermatitis or alopecia areata—followed by targeted medical prescriptions before any procedural therapy.",
        ],
      },
      {
        id: "understanding-prp",
        heading: "PRP (Platelet-Rich Plasma): The Established Workhorse",
        paragraphs: [
          "Platelet-Rich Plasma (from NPR 10,000) involves drawing a small sample of your venous blood, centrifuging it in sterile double-spin tubes to isolate platelet-rich plasma, and injecting that concentrate across thinning scalp zones. Platelets release growth factors that improve micro-circulation around dormant dermal papilla cells and extend the active growth (anagen) phase.",
          "Standard PRP works best for early-stage pattern hair loss and recovering telogen effluvium, typically scheduled once monthly for 4 to 6 sessions. Mild scalp tenderness for 12–24 hours is normal because some white and red blood cells remain suspended in the plasma.",
        ],
      },
      {
        id: "why-gfc-upgrade",
        heading: "GFC (Growth Factor Concentrate): Pure, Acellular & Comfortable",
        paragraphs: [
          "GFC (NPR 12,500 at Medanta) represents a major refinement over conventional PRP. Instead of injecting whole platelets along with residual red blood cells that cause post-injection soreness, GFC utilizes proprietary activation tubes that trigger platelets to release their complete payload of growth factors (PDGF, VEGF, EGF, IGF-1) into a crystal-clear, acellular amber serum.",
          "Because GFC is 100% free of blood cells and inflammatory debris, patients experience dramatically less stinging, zero swelling, and higher standardized growth-factor concentration per milliliter—often achieving strong density results across 3 to 4 monthly sessions.",
        ],
        bullets: [
          "PRP (From NPR 10,000): Autologous platelet suspension; great entry option for early thinning.",
          "GFC (NPR 12,500): Acellular, high-concentration growth factors; minimal discomfort & zero cell-debris inflammation.",
          "Exosomes (NPR 12,500): Cell-free signaling nanoparticles rich in peptides & regenerative cytokines; no blood draw required.",
        ],
      },
      {
        id: "exosomes-and-transplant",
        heading: "Where Exosomes and Hair Transplant Surgery Fit In",
        paragraphs: [
          "Exosomes therapy (NPR 12,500) bypasses blood collection entirely, delivering concentrated regenerative extracellular vesicles via scalp micro-channeling or mesotherapy. Exosomes excel in patients with stubborn miniaturization, sensitive scalps, or those seeking combined stimulation alongside medical therapy.",
          "However, when follicles have completely scarred or remained bald for years with shiny scalp skin, no serum can resurrect dead roots. In those advanced stages, our specialists evaluate your occipital donor density for Follicular Unit Extraction (FUE) Hair Transplant surgery—and often use GFC post-transplant to nourish newly implanted grafts.",
        ],
      },
    ],
  },
  {
    slug: "hydrafacial-vs-medical-chemical-peels",
    title: "HydraFacial vs. Medical Chemical Peels: How to Choose the Right Clinical Facial",
    category: "Laser & Aesthetics",
    publishedDate: "November 2, 2026",
    readingTime: "5 min read",
    authorSlug: "dr-jenny-pun-thapa",
    authorName: "Dr. Jenny Pun Thapa",
    authorCredentials: "MBBS, MD | NMC No: 10090",
    excerpt:
      "Should you book a zero-downtime HydraFacial or a dermatologist-supervised Chemical Peel? Compare pore cleansing, pigmentation clearance, costs, and recovery timelines.",
    relatedTreatment: "HydraFacial / Med-Facial",
    relatedCategoryQuery: "Cosmetology, Anti-Aging & Hair Restoration",
    keyTakeaways: [
      "HydraFacial (NPR 3,500–4,500) uses vortex suction and hyaluronic infusion for instant, zero-downtime hydration and blackhead clearance.",
      "Medical Chemical Peels (from NPR 3,500) penetrate deeper to treat active comedonal acne, stubborn tan, and early melasma.",
      "Unlike aggressive salon facials that squeeze pores manually, clinical Med-Facials preserve your skin barrier.",
    ],
    sections: [
      {
        id: "urban-skin-stress",
        heading: "Why Clinical Facials Beat Traditional Salon Cleanups in Kathmandu",
        paragraphs: [
          "Daily exposure to Kathmandu road dust, fine PM2.5 particulate pollution, heavy sunscreen layering, and humid summers rapidly clogs pilosebaceous pores. Many patients turn to aggressive salon steams and sharp metal comedone extractors—only to leave with broken capillaries, bruised skin, and dark post-inflammatory spots a week later.",
          "At Medanta Polyclinic and The Skin Care Centre, our clinical aesthetic treatments are designed by MD dermatologists to deeply decongest pores and renew skin brightness while strictly protecting the epidermal lipid barrier.",
        ],
      },
      {
        id: "how-hydrafacial-works",
        heading: "HydraFacial / Med-Facial: Instant Glow with Zero Downtime",
        paragraphs: [
          "Our medical-grade HydraFacial (NPR 3,500 – 4,500) utilizes patented spiral hydro-tips that simultaneously exfoliate dead surface cells with gentle lactic/salicylic solutions, vacuum-extract oxidized blackheads and sebum painlessly, and bathe freshly cleared pores in hyaluronic acid, soothing peptides, and brightening antioxidants.",
          "There is zero redness, zero peeling, and no recovery period—making HydraFacial the ideal choice 2 to 3 days before weddings, festivals, formal events, or whenever your skin feels dehydrated, dull, or congested.",
        ],
        bullets: [
          "Best for: Dehydrated skin, blackheads, dull tone, sensitive or rosacea-prone skin, pre-event radiance.",
          "Downtime: None—wear sunscreen and step right back into work or social events.",
          "Frequency: Every 4–6 weeks for ongoing skin maintenance.",
        ],
      },
      {
        id: "when-peels-win",
        heading: "Medical Chemical Peels: Deeper Correction for Acne & Pigmentation",
        paragraphs: [
          "While HydraFacial focuses on surface hydration and extraction, a Medical Chemical Peel (starting from NPR 3,500) creates controlled, uniform exfoliation across targeted epidermal layers. Depending on your diagnosis, your dermatologist selects specific clinical acids: oil-soluble Salicylic acid to dive inside acne-clogged pores, Mandelic acid for sensitive acne-prone skin, or Glycolic/Yellow peels to lift stubborn sun tan and melasma.",
          "Expect mild tightness for 24 hours followed by subtle micro-flaking over days 2 to 4—easily managed with a bland ceramide moisturizer and strict SPF 50+. Over 4 to 6 sessions, chemical peels noticeably shrink post-acne marks, smooth bumpy closed comedones, and refine skin tone.",
        ],
      },
      {
        id: "combining-both",
        heading: "Can You Alternate HydraFacial and Chemical Peels?",
        paragraphs: [
          "Yes—many Medanta patients alternate both modalities across the year: using a targeted series of 3 to 4 medical peels to clear active breakouts or pigmentation, then transitioning to monthly HydraFacials for sustained hydration and pollution detox. Book an assessment with our cosmetology team to match the exact protocol to your skin goals.",
        ],
      },
    ],
  },
  {
    slug: "skin-allergy-patch-prick-testing-chronic-rashes",
    title: "Understanding Skin Allergy Patch & Prick Testing: Finding the Root Cause of Chronic Rashes",
    category: "Skin Health in Nepal",
    publishedDate: "October 25, 2026",
    readingTime: "6 min read",
    authorSlug: "dr-sudip-parajuli",
    authorName: "Dr. Sudip Parajuli",
    authorCredentials: "MD, IFAAD | NMC No: 4965",
    excerpt:
      "Tired of recurring hand eczema, eyelid rashes, or unexplained hives that return as soon as creams stop? Learn how formal Patch and Prick testing pinpoints your exact allergen.",
    relatedTreatment: "Allergy Testing: Patch Test & Skin Prick Test",
    relatedCategoryQuery: "Clinical Dermatology & Diagnostics",
    keyTakeaways: [
      "Recurring rashes that rebound after stopping steroid creams often point to an unidentified daily contact allergen.",
      "Patch Testing (from NPR 8,000) detects delayed allergies to hair dye (PPD), nickel, cosmetics, and rubber over 48–96 hours.",
      "Skin Prick Testing identifies immediate IgE triggers behind hives (urticaria) and allergic flare-ups in 20 minutes.",
    ],
    sections: [
      {
        id: "cycle-of-steroid-relief",
        heading: "Breaking the Cycle of Temporary Rash Relief",
        paragraphs: [
          "Patients with chronic hand eczema, itchy eyelids, neck dermatitis, or recurring hives often visit multiple pharmacies and clinics receiving tube after tube of topical corticosteroids or daily antihistamines. The rash settles for ten days, only to erupt again the moment medication stops.",
          "When inflammation keeps returning in the exact same anatomical pattern, the skin is usually reacting to an external trigger you touch, apply, wear, or inhale every single day. Without formal diagnostic allergy testing, both patient and physician are forced to guess.",
        ],
      },
      {
        id: "how-patch-test-works",
        heading: "Skin Patch Testing: Uncovering Delayed Contact Allergies",
        paragraphs: [
          "A Skin Patch Test (starting from NPR 8,000 at Medanta) investigates Type IV delayed hypersensitivity—the mechanism behind Allergic Contact Dermatitis. During your first visit, hypoallergenic aluminum chambers loaded with minute, standardized concentrations of common allergens are taped securely to the clear skin of your upper back.",
          "Common culprits in Nepal include para-phenylenediamine (PPD) in black hair dyes and henna/mehendi mixes, nickel in watch buckles and artificial jewelry, potassium dichromate in cement and leather footwear, fragrances, cosmetic preservatives (parabens, MI), and rubber accelerators in gloves.",
        ],
        bullets: [
          "Day 0: Allergen panel applied cleanly to the upper back (keep the back dry and avoid heavy sweating).",
          "48 Hours (Day 2): Patches removed and first clinical skin reading recorded by our dermatologist.",
          "96 Hours (Day 4): Final delayed reading confirms true allergic reactions versus transient irritation.",
        ],
      },
      {
        id: "prick-test-difference",
        heading: "Skin Prick Testing: Fast Answers for Immediate IgE Allergies",
        paragraphs: [
          "While Patch Testing detects contact rashes that build up over 2 to 4 days, a Skin Prick Test evaluates immediate IgE-mediated reactions associated with acute urticaria (wheals/hives), allergic rhinitis, and atopic flares. Tiny drops of standardized allergen extracts—such as house dust mites, pollens, pet dander, or specific foods—are placed on the forearm and gently pricked across the top epidermal layer.",
          "Within 15 to 20 minutes, positive triggers produce a measurable, mosquito-bite-like wheal, allowing immediate guidance without blood draws. Note that oral antihistamines must be paused 3–5 days before a Prick Test so results stay accurate.",
        ],
      },
      {
        id: "life-after-diagnosis",
        heading: "Personalized Avoidance Lists That Deliver Lasting Remission",
        paragraphs: [
          "The real value of allergy testing is freedom from guesswork. Once your report identifies the exact chemical or environmental trigger, Medanta's dermatologists provide a practical safe-substitution list—helping you switch to PPD-free hair colors, fragrance-free cleansers, or protective nitrile gloves so your skin finally stays clear long-term.",
        ],
      },
    ],
  },
  {
    slug: "safe-mole-wart-cyst-removal-nmc-dermatosurgeon",
    title: "Safe Mole, Wart, and Cyst Removal: Why You Should Always Choose an NMC-Certified Dermatosurgeon",
    category: "Skin Health in Nepal",
    publishedDate: "October 14, 2026",
    readingTime: "6 min read",
    authorSlug: "dr-kiran-lohanee",
    authorName: "Dr. Kiran Lohanee",
    authorCredentials: "MBBS, MD (Dermatology) | NMC No: 19914",
    excerpt:
      "From apple cider vinegar burns to unsterile salon cautery pens, DIY mole and wart removal carries serious risks. Understand how sterile dermatosurgery and HPE protect your skin.",
    relatedTreatment: "Mole, Wart, Skin Tag & Corn Removal (Electrocautery / Electrofulguration)",
    relatedCategoryQuery: "Dermatosurgeries",
    keyTakeaways: [
      "Unverified beauty-parlor 'mole pens' and home acid pastes frequently leave deep pitted scars, keloids, or dark rebound marks.",
      "Dermoscopic screening before removal ensures suspicious pigmented lesions receive formal Skin Biopsy (from NPR 8,000) & HPE (NPR 3,000).",
      "Complete sebaceous cyst sac excision (from NPR 8,000) prevents the lesion from refilling months later.",
    ],
    sections: [
      {
        id: "risks-of-diy-salons",
        heading: "Why Salon 'Plasma Pens' & Home Acid Remedies Often Backfire",
        paragraphs: [
          "Every week at Medanta Polyclinic, our dermatosurgery team treats patients recovering from chemical burns, sunken craters, or thick raised keloids left behind by over-the-counter wart pastes, garlic/vinegar poultices, or unregulated beauty-salon cautery pens. Non-medical operators cannot judge lesion depth, vascularity, or whether a dark spot is harmless at all.",
          "Even worse, burning off an atypical or dysplastic mole blindly destroys the surface pigment without laboratory examination—masking warning signs if an underlying skin cancer was ever present.",
        ],
      },
      {
        id: "medical-evaluation-first",
        heading: "Step One: Dermoscopic Screening & Histopathology Safety",
        paragraphs: [
          "When you visit an NMC-certified dermatosurgeon at Medanta, every mole, growth, or nodule is first inspected clinically—and dermoscopically when indicated—using the ABCDE criteria (Asymmetry, Border irregularity, Color variation, Diameter, Evolution).",
          "Completely benign superficial skin tags, DPN, viral warts, and uniform intradermal nevi can be safely removed via controlled radiofrequency electrocautery or electrofulguration (NPR 5,000 – 15,000 depending on count and size). However, if any pigmented lesion shows irregular borders or sudden growth, we perform a formal excisional or punch Skin Biopsy (from NPR 8,000) and send the tissue for Histopathology (HPE, NPR 3,000) so you have 100% diagnostic certainty.",
        ],
      },
      {
        id: "cyst-vs-squeezing",
        heading: "Cysts & Lipomas: Why Squeezing Never Cures Them",
        paragraphs: [
          "A sebaceous (epidermoid) cyst feels like a smooth lump under the skin that occasionally drains foul-smelling cheesy keratin. Squeezing it at home only empties the contents temporarily while leaving the epithelial sac wall intact—and often ruptures the sac deeper inside, causing painful inflammation.",
          "Our sterile Cyst Removal and Lipoma Excision procedures (from NPR 8,000) are performed under local anesthesia in our minor OT. By carefully dissecting out the entire intact cyst capsule and closing the tiny skin opening with fine sutures, we prevent recurrence while keeping the healed scar hairline-thin.",
        ],
        bullets: [
          "Local Anesthesia Comfort: Digital, ring, or local infiltration numbing ensures a calm, pain-free procedure.",
          "Autoclave & Single-Use Instruments: Zero cross-infection risk for warts, molluscum, or surgical excisions.",
          "Clear Wound Aftercare: Simple antiseptic ointment and optional sterile clinic dressing until full healing.",
        ],
      },
      {
        id: "what-to-expect",
        heading: "Fast Outpatient Recovery in Maharajgunj",
        paragraphs: [
          "Most electrocautery and minor excision procedures take just 15 to 40 minutes, allowing you to walk out immediately and resume desk work the same or next day. Whether you have a single bothersome facial mole, plantar foot corn, recurrent ingrown toenail (Nail Surgery NPR 6,000 – 10,000), or torn earlobe (NPR 12,000), our NMC-registered surgical faculty ensures safe, aesthetic results.",
        ],
      },
    ],
  },
];
