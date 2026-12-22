export type CategorySlug =
  | "herbicides"
  | "fungicides"
  | "insecticides"
  | "biologicals"
  | "plant-growth-regulators"
  | "bio-stimulants";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  shortDesc: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  image: string;
  productCount: number;
}

export interface Product {
  id: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  technicalName: string;
  formulation: string;
  targetCrops: string[];
  targetPestsOrUses: string;
  dosage: string;
  packSizes: string[];
  description: string;
  highlights: string[];
}

export const COMPANY_INFO = {
  name: "Hyganics Agrotech Pvt Ltd",
  tagline: "Prosperous Agriculture and Farmers",
  phone: "+91 98765 43210",
  email: "info@hyganicsagrotech.com",
  exportEmail: "exports@hyganicsagrotech.com",
  address:
    "Corporate Park, Ring Road, Industrial Estate, Gujarat - 360005, India",
  plantAddress:
    "Plot No. 14-15, Agro Formulation Zone, GIDC Industrial Area, Gujarat, India",
};

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "herbicides",
    name: "Herbicides",
    shortDesc:
      "Selective and non-selective weed management solutions for cleaner, competition-free fields.",
    description:
      "High-efficacy pre-emergence and post-emergence herbicides engineered to eliminate broadleaf weeds, grasses, and sedges while safeguarding primary crops.",
    accentColor: "#0E4B9E",
    badgeBg: "bg-brand-blue-light text-brand-blue",
    image: "/images/cat-herbicides.jpg",
    productCount: 4,
  },
  {
    slug: "fungicides",
    name: "Fungicides",
    shortDesc:
      "Systemic and contact disease-control formulations to protect crops from blight, rust, and mildew.",
    description:
      "Broad-spectrum preventive and curative fungicides that halt fungal spore germination and strengthen plant immunity across cereals, pulses, and horticulture.",
    accentColor: "#009639",
    badgeBg: "bg-brand-green-light text-brand-green-dark",
    image: "/images/crop-protection.jpg",
    productCount: 4,
  },
  {
    slug: "insecticides",
    name: "Insecticides",
    shortDesc:
      "Targeted pest-control formulations against sucking pests, borers, and caterpillars.",
    description:
      "Fast-acting and residual insecticides formulated for rapid knockdown and long-duration protection of cotton, paddy, vegetables, and orchard crops.",
    accentColor: "#0E4B9E",
    badgeBg: "bg-brand-blue-light text-brand-blue",
    image: "/images/cat-insecticides.jpg",
    productCount: 4,
  },
  {
    slug: "biologicals",
    name: "Biologicals",
    shortDesc:
      "Eco-friendly microbial bio-pesticides and bio-fertilizers for sustainable soil health.",
    description:
      "Residue-free biological solutions powered by beneficial microbes and botanical extracts to restore soil microbiome balance and support export-grade farming.",
    accentColor: "#009639",
    badgeBg: "bg-brand-green-light text-brand-green-dark",
    image: "/images/cat-biologicals.jpg",
    productCount: 3,
  },
  {
    slug: "plant-growth-regulators",
    name: "Plant Growth Regulators",
    shortDesc:
      "Precision phyto-hormone formulations to optimize flowering, fruiting, and canopy architecture.",
    description:
      "Scientifically balanced PGRs that regulate cell elongation, reduce flower drop, improve fruit setting, and maximize marketable harvest weight.",
    accentColor: "#F6A800",
    badgeBg: "bg-brand-gold-light text-amber-800",
    image: "/images/cat-pgr.jpg",
    productCount: 3,
  },
  {
    slug: "bio-stimulants",
    name: "Bio-Stimulants",
    shortDesc:
      "Humic, fulvic, amino, and seaweed-based vitality boosters for stress resilience and yield.",
    description:
      "Next-generation bio-stimulants that enhance root proliferation, nutrient uptake efficiency, and abiotic stress tolerance during drought or temperature swings.",
    accentColor: "#009639",
    badgeBg: "bg-brand-green-light text-brand-green-dark",
    image: "/images/bio-growth.jpg",
    productCount: 4,
  },
];

export const PRODUCTS: Product[] = [
  // Herbicides
  {
    id: "hy-pendi-30",
    name: "HyPendi 30 EC",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Pendimethalin 30% EC",
    formulation: "Emulsifiable Concentrate (EC)",
    targetCrops: ["Cotton", "Soybean", "Wheat", "Groundnut", "Onion"],
    targetPestsOrUses: "Pre-emergence control of annual grasses & broadleaf weeds",
    dosage: "1.0 - 1.5 L / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "A reliable pre-emergence selective herbicide that forms a protective barrier in the topsoil to stop weed germination before emergence.",
    highlights: [
      "Long-lasting residual weed control up to 45 days",
      "Safe for germinating crops when applied as directed",
      "Uniform emulsion stability in hard and soft water",
    ],
  },
  {
    id: "hy-gly-41",
    name: "HyClean 41 SL",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Glyphosate 41% SL",
    formulation: "Soluble Liquid (SL)",
    targetCrops: ["Orchards", "Tea", "Non-crop areas", "Bunds"],
    targetPestsOrUses: "Non-selective systemic control of perennial & annual weeds",
    dosage: "800 ml - 1.2 L / Acre",
    packSizes: ["500 ml", "1 L", "5 L", "20 L"],
    description:
      "Systemic post-emergence herbicide absorbed through foliage and translocated down to deep root systems for complete weed eradication.",
    highlights: [
      "Controls tough perennial weeds including Cynodon & Cyperus",
      "Inactivated on contact with soil—no residual carryover",
      "Rainfast within 4 hours of foliar application",
    ],
  },
  {
    id: "hy-bispyri-10",
    name: "HyPaddy Gold",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Bispyribac Sodium 10% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy (Nursery & Transplanted)", "Direct Seeded Rice"],
    targetPestsOrUses: "Post-emergence control of grasses, sedges & broadleaf weeds",
    dosage: "80 - 100 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Broad-spectrum post-emergence rice herbicide offering flexible application window and superior crop safety in paddy fields.",
    highlights: [
      "Single-shot solution for Echinochloa & major sedges",
      "Wide application window (2-5 leaf stage of weeds)",
      "Low dosage requirement with high cost-effectiveness",
    ],
  },
  {
    id: "hy-24d-58",
    name: "HyBroad 58 SL",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "2,4-D Amine Salt 58% SL",
    formulation: "Soluble Liquid (SL)",
    targetCrops: ["Wheat", "Maize", "Sugarcane", "Sorghum"],
    targetPestsOrUses: "Selective post-emergence control of broadleaf weeds",
    dosage: "400 - 600 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "Hormonal selective herbicide targeting stubborn broadleaf weeds in cereal crops without affecting narrow-leaf crop growth.",
    highlights: [
      "Rapid systemic action on Chenopodium & Parthenium",
      "High solubility and zero nozzle clogging",
      "Improves crop nutrient availability by removing weed competition",
    ],
  },

  // Fungicides
  {
    id: "hy-azoxy-tebu",
    name: "HyShield Dual",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Azoxystrobin 11% + Tebuconazole 18.3% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Chilli", "Tomato", "Grapes", "Wheat"],
    targetPestsOrUses: "Sheath blight, Powdery mildew, Anthracnose & Fruit rot",
    dosage: "200 - 300 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Dual-mode systemic fungicide combining strobilurin and triazole chemistry for both preventive protection and curative action.",
    highlights: [
      "Dual site of action prevents resistance buildup",
      "Visible phytotonic greening effect on crop foliage",
      "Enhances grain filling and fruit luster",
    ],
  },
  {
    id: "hy-hexa-5",
    name: "HyGuard 5 SC",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Hexaconazole 5% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Groundnut", "Mango", "Grapes", "Soybean"],
    targetPestsOrUses: "Sheath blight, Tikka leaf spot, Powdery mildew & Rust",
    dosage: "300 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "Broad-spectrum systemic triazole fungicide with protective, curative, and eradicant activity against major fungal pathogens.",
    highlights: [
      "Quickly absorbed by leaves and translocated acropetally",
      "Long duration disease suppression",
      "Compatible with commonly used insecticides",
    ],
  },
  {
    id: "hy-carben-manco",
    name: "HyCure Plus",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Carbendazim 12% + Mancozeb 63% WP",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Potato", "Tomato", "Groundnut", "Paddy", "Chilli"],
    targetPestsOrUses: "Early & Late blight, Leaf spot, Blast & Collar rot",
    dosage: "400 - 500 g / Acre",
    packSizes: ["100 g", "250 g", "500 g", "1 kg"],
    description:
      "Synergistic systemic and contact fungicide ideal for foliar spray and seed treatment against soil-borne and foliar diseases.",
    highlights: [
      "Multi-site contact + systemic internal protection",
      "Supplies essential Zinc and Manganese micronutrients",
      "Ideal for both seed dressing and foliar sprays",
    ],
  },
  {
    id: "hy-tebu-25",
    name: "HyTebu 25.9 EC",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Tebuconazole 25.9% EC",
    formulation: "Emulsifiable Concentrate (EC)",
    targetCrops: ["Chilli", "Groundnut", "Soybean", "Onion", "Rice"],
    targetPestsOrUses: "Dieback, Purple blotch, Rust & Pod blight",
    dosage: "250 - 300 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Fast-acting systemic fungicide that inhibits ergosterol biosynthesis in fungi, halting disease spread rapidly.",
    highlights: [
      "Rapid rainfastness and internal redistribution",
      "Strong curative action at early infection stages",
      "Boosts crop vigor and yield quality",
    ],
  },

  // Insecticides
  {
    id: "hy-chloran-18",
    name: "HyBorer Pro",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Chlorantraniliprole 18.5% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Sugarcane", "Cotton", "Tomato", "Brinjal"],
    targetPestsOrUses: "Stem borer, Leaf folder, Fruit borer & Bollworms",
    dosage: "60 - 80 ml / Acre",
    packSizes: ["30 ml", "60 ml", "150 ml", "500 ml"],
    description:
      "Next-generation anthranilic diamide insecticide offering unmatched control over lepidopteran pests with minimal impact on beneficial insects.",
    highlights: [
      "Stops pest feeding within minutes of ingestion",
      "Up to 21 days of residual protection",
      "Safe for pollinators and natural predators",
    ],
  },
  {
    id: "hy-emamectin-5",
    name: "HyLarva 5 SG",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Emamectin Benzoate 5% SG",
    formulation: "Soluble Granule (SG)",
    targetCrops: ["Cotton", "Okra", "Cabbage", "Chilli", "Chickpea"],
    targetPestsOrUses: "Pod borer, Diamondback moth, Fruit & Shoot borer",
    dosage: "80 - 100 g / Acre",
    packSizes: ["50 g", "100 g", "250 g", "500 g"],
    description:
      "Translaminar larvicide derived from natural avermectin fermentation, highly effective against hidden and resistant caterpillars.",
    highlights: [
      "Strong translaminar movement reaches underside of leaves",
      "Rapidly dissolves in water with zero residue",
      "Excellent fit for Integrated Pest Management (IPM)",
    ],
  },
  {
    id: "hy-thiamethoxam-25",
    name: "HySuck 25 WG",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Thiamethoxam 25% WG",
    formulation: "Water Dispersible Granule (WG)",
    targetCrops: ["Cotton", "Paddy", "Mango", "Okra", "Mustard"],
    targetPestsOrUses: "Aphids, Jassids, Whitefly, Thrips & Brown Plant Hopper",
    dosage: "80 - 100 g / Acre",
    packSizes: ["100 g", "250 g", "500 g", "1 kg"],
    description:
      "Systemic neonicotinoid insecticide that rapidly penetrates plant tissues to deliver long-lasting protection against sucking pests.",
    highlights: [
      "Fast uptake via leaves and roots",
      "Protects new emerging shoots from viral vectors",
      "Dust-free granular formulation for easy measuring",
    ],
  },
  {
    id: "hy-fipronil-5",
    name: "HyFipro 5 SC",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Fipronil 5% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Chilli", "Sugarcane", "Cabbage", "Cotton"],
    targetPestsOrUses: "Thrips, Stem borer, Early shoot borer & Root grub",
    dosage: "300 - 400 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Broad-spectrum phenylpyrazole insecticide providing both contact and ingestion control along with visible plant growth enhancement.",
    highlights: [
      "Controls pests resistant to conventional chemistries",
      "Promotes root growth and tiller count in paddy",
      "Effective at low application rates",
    ],
  },

  // Biologicals
  {
    id: "hy-tricho-bio",
    name: "HyBio Tricho",
    categorySlug: "biologicals",
    categoryName: "Biologicals",
    technicalName: "Trichoderma viride 1.5% WP (2x10^6 CFU/g)",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["All Field Crops", "Vegetables", "Pulses", "Orchards"],
    targetPestsOrUses: "Soil-borne Wilt, Root rot, Damping off & Collar rot",
    dosage: "1 - 2 kg / Acre (Soil) or 10 g / kg Seed",
    packSizes: ["500 g", "1 kg", "5 kg"],
    description:
      "Beneficial fungal bio-fungicide that colonizes the rhizosphere, outcompeting pathogenic fungi while promoting vigorous root development.",
    highlights: [
      "100% residue-free & organic farming compatible",
      "Improves soil microbial biodiversity",
      "Enhances phosphorus and micronutrient solubilization",
    ],
  },
  {
    id: "hy-neem-1500",
    name: "HyNeem 1500 PPM",
    categorySlug: "biologicals",
    categoryName: "Biologicals",
    technicalName: "Azadirachtin 0.15% EC (1500 PPM)",
    formulation: "Botanical Emulsifiable Concentrate",
    targetCrops: ["Vegetables", "Tea", "Cotton", "Spices", "Fruits"],
    targetPestsOrUses: "Whitefly, Thrips, Aphids, Mites & Young Caterpillars",
    dosage: "400 - 600 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "Cold-pressed neem-based botanical insecticide acting as an antifeedant, repellent, and insect growth regulator.",
    highlights: [
      "Zero chemical residue—ideal for export crops",
      "Safe for honeybees, earthworms, and farm workers",
      "Prevents pest resistance when rotated with synthetics",
    ],
  },
  {
    id: "hy-pseudo-bio",
    name: "HyBio Pseudo",
    categorySlug: "biologicals",
    categoryName: "Biologicals",
    technicalName: "Pseudomonas fluorescens 1.0% WP",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Paddy", "Banana", "Tomato", "Chilli", "Ginger"],
    targetPestsOrUses: "Bacterial blight, Panama wilt & Sheath rot",
    dosage: "1 - 2 kg / Acre",
    packSizes: ["500 g", "1 kg", "5 kg"],
    description:
      "Plant growth-promoting rhizobacteria (PGPR) formulation that induces systemic resistance against bacterial and fungal infections.",
    highlights: [
      "Produces natural antibiotics & siderophores in soil",
      "Boosts germination percentage and seedling vigor",
      "Suitable for drip, drenching, and foliar spray",
    ],
  },

  // Plant Growth Regulators
  {
    id: "hy-gibber-001",
    name: "HyGibbs 0.001 L",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Gibberellic Acid 0.001% L",
    formulation: "Liquid PGR",
    targetCrops: ["Grapes", "Paddy", "Cotton", "Banana", "Vegetables"],
    targetPestsOrUses: "Cell elongation, Berry sizing, Uniform flowering & Yield",
    dosage: "250 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "Balanced phyto-hormone formulation enriched with micronutrients to stimulate vegetative vigor, uniform panicle emergence, and fruit enlargement.",
    highlights: [
      "Enhances photosynthesis and chlorophyll density",
      "Reduces premature flower and fruit drop",
      "Improves fruit size, shine, and market grade",
    ],
  },
  {
    id: "hy-paclo-23",
    name: "HyBloom 23 SC",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Paclobutrazol 23% SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Mango", "Apple", "Groundnut", "Potato"],
    targetPestsOrUses: "Canopy management, Profuse flowering & Tuber bulking",
    dosage: "As per canopy diameter / crop stage",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Precision gibberellin-biosynthesis inhibitor that redirects plant energy from excessive vegetative shoots into uniform flowering and fruit set.",
    highlights: [
      "Induces early and synchronized flowering in orchards",
      "Strengthens stem girth and prevents lodging",
      "Boosts uniform fruit maturity and sugar content",
    ],
  },
  {
    id: "hy-naa-45",
    name: "HySet 4.5 SL",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Alpha Naphthyl Acetic Acid 4.5% SL",
    formulation: "Soluble Liquid (SL)",
    targetCrops: ["Cotton", "Chilli", "Tomato", "Mango", "Grapes"],
    targetPestsOrUses: "Prevents flower & boll shedding, Increases fruit retention",
    dosage: "100 - 150 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    description:
      "Synthetic auxin formulation that strengthens pedicel attachment, drastically cutting down flower, bud, and young fruit drop.",
    highlights: [
      "Visible reduction in square and boll shedding in cotton",
      "Improves fruit set under high temperature stress",
      "Increases total harvested pods and fruits per plant",
    ],
  },

  // Bio-Stimulants
  {
    id: "hy-humic-98",
    name: "HyHumic Gold",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Potassium Humate 98% Shiny Flakes + Fulvic Acid",
    formulation: "100% Water Soluble Flakes",
    targetCrops: ["All Crops", "Horticulture", "Field Crops", "Floriculture"],
    targetPestsOrUses: "White root development, Soil conditioning & Nutrient uptake",
    dosage: "500 g - 1 kg / Acre (Drip / Soil)",
    packSizes: ["250 g", "500 g", "1 kg", "5 kg"],
    description:
      "Ultra-pure organic humic and fulvic acid concentrate that unlocks fixed soil nutrients and triggers explosive white-root proliferation.",
    highlights: [
      "Increases Cation Exchange Capacity (CEC) of soil",
      "Chelates locked NPK and micronutrients for rapid uptake",
      "100% soluble—ideal for drip fertigation systems",
    ],
  },
  {
    id: "hy-seaweed-ext",
    name: "HyKelp Marine",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Ascophyllum nodosum Seaweed Extract 20% + Amino Acids",
    formulation: "Concentrated Liquid Bio-Stimulant",
    targetCrops: ["Vegetables", "Fruits", "Paddy", "Wheat", "Soybean"],
    targetPestsOrUses: "Abiotic stress recovery, Flowering & Branching",
    dosage: "250 - 300 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    description:
      "Cold-extracted marine algae bio-stimulant rich in natural cytokinins, betaines, and trace minerals for rapid recovery from drought or frost.",
    highlights: [
      "Stimulates profuse lateral branching and flowering",
      "Improves drought, salinity, and heat stress tolerance",
      "Boosts fruit weight, shelf life, and brix level",
    ],
  },
  {
    id: "hy-amino-balls",
    name: "HyVital Granules",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Amino Acid + Seaweed + Humic Coated Shiny Balls",
    formulation: "Slow-Release Bentonite Granules",
    targetCrops: ["Paddy", "Sugarcane", "Cotton", "Maize", "Potato"],
    targetPestsOrUses: "Basal vigor, Tillering & Balanced vegetative growth",
    dosage: "4 - 5 kg / Acre",
    packSizes: ["1 kg", "4 kg", "5 kg", "10 kg"],
    description:
      "Dust-free shiny granules formulated for easy broadcasting with basal fertilizers to energize root zones throughout early crop establishment.",
    highlights: [
      "Steady nutrient & bio-stimulant release over 30-40 days",
      "Promotes healthy tillering in paddy and wheat",
      "Improves soil aeration and moisture retention",
    ],
  },
  {
    id: "hy-silicon-spread",
    name: "HySpread Max",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Organosilicone Super Spreader & Penetrant",
    formulation: "Liquid Adjuvant",
    targetCrops: ["All Crops (Tank-mix Adjuvant)"],
    targetPestsOrUses: "Superior spray coverage, Rainfastness & Uptake",
    dosage: "5 - 10 ml / 15 L Pump",
    packSizes: ["50 ml", "100 ml", "250 ml", "500 ml"],
    description:
      "Non-ionic organosilicone surfactant that lowers surface tension of spray droplets, ensuring uniform spreading on waxy leaves.",
    highlights: [
      "Enhances efficacy of herbicides, fungicides & foliar feeds",
      "Rapid stomatal penetration reduces wash-off losses",
      "Reduces spray volume wastage",
    ],
  },
];

export const COMPANY_STATS = [
  { label: "Years of Agro Excellence", value: "14+", suffix: "Yrs" },
  { label: "Crop Care Formulations", value: "65+", suffix: "SKUs" },
  { label: "Happy Farmer Network", value: "250K+", suffix: "Farms" },
  { label: "Dealer & Export Reach", value: "18+", suffix: "States" },
];
