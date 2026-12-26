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
  packImage: string;
  description: string;
  highlights: string[];
}

export const COMPANY_INFO = {
  name: "Hyganics Agrotech Pvt Ltd",
  tagline: "Prosperous Agriculture and Farmers",
  cin: "U73100HR2026PTC142021",
  phone: "+91 8571029319",
  email: "info@hyganicsagrotech.com",
  website: "www.hyganicsagrotech.com",
  address:
    "Vpo. Dagroli (JhoJhu), Teh. Badhra Distt. Charkhi Dadri, Haryana - 127310",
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
    productCount: 3,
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
    productCount: 5,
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
    productCount: 8,
  },
  {
    slug: "biologicals",
    name: "Biologicals",
    shortDesc:
      "Eco-friendly mycorrhiza bio-fertilizers and botanical bio-insecticides for sustainable soil health.",
    description:
      "Residue-free biological solutions powered by beneficial mycorrhiza and botanical extracts to restore soil microbiome balance and support export-grade farming.",
    accentColor: "#009639",
    badgeBg: "bg-brand-green-light text-brand-green-dark",
    image: "/images/cat-biologicals.jpg",
    productCount: 2,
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
      "Humic, fulvic, amino, and nutrient-rich vitality boosters for stress resilience and yield.",
    description:
      "Next-generation bio-stimulants that enhance root proliferation, nutrient uptake efficiency, and abiotic stress tolerance during drought or temperature swings.",
    accentColor: "#009639",
    badgeBg: "bg-brand-green-light text-brand-green-dark",
    image: "/images/bio-growth.jpg",
    productCount: 4,
  },
];

export const PRODUCTS: Product[] = [
  // 1. HERBICIDES (3)
  {
    id: "checks",
    name: "Checks",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Broad-Spectrum Selective Herbicide Formulation",
    formulation: "Liquid Concentrate",
    targetCrops: ["Wheat", "Soybean", "Cotton", "Paddy"],
    targetPestsOrUses:
      "Effective pre- and early post-emergence control of annual grasses, sedges, and stubborn broadleaf weeds without harming primary crops.",
    dosage: "400 - 500 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    packImage: "/images/pack-herbicide.jpg",
    description:
      "Effective pre- and early post-emergence control of annual grasses, sedges, and stubborn broadleaf weeds without harming primary crops.",
    highlights: [
      "Fast weed knockdown & clean field establishment",
      "Long residual barrier against emerging weeds",
      "Uniform spray dispersion in hard & soft water",
    ],
  },
  {
    id: "pufen",
    name: "Pufen",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Post-Emergence Selective Herbicide",
    formulation: "Emulsifiable Concentrate (EC)",
    targetCrops: ["Soybean", "Groundnut", "Cotton", "Pulses"],
    targetPestsOrUses:
      "Controls grassy and narrow-leaf weeds such as Echinochloa and Cynodon in broadleaf field crops.",
    dosage: "300 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-herbicide.jpg",
    description:
      "Controls grassy and narrow-leaf weeds such as Echinochloa and Cynodon in broadleaf field crops.",
    highlights: [
      "Rapid foliar absorption within 2 hours",
      "Safe for pulse and oilseed crops",
      "Stops weed competition early in growth cycle",
    ],
  },
  {
    id: "poxa",
    name: "Poxa",
    categorySlug: "herbicides",
    categoryName: "Herbicides",
    technicalName: "Systemic Grass & Broadleaf Herbicide",
    formulation: "Soluble Liquid (SL)",
    targetCrops: ["Paddy", "Wheat", "Maize", "Sugarcane"],
    targetPestsOrUses:
      "Targeted post-emergence control of broadleaf weeds and sedges across cereal and plantation crops.",
    dosage: "250 - 400 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-herbicide.jpg",
    description:
      "Targeted post-emergence control of broadleaf weeds and sedges across cereal and plantation crops.",
    highlights: [
      "Systemic translocation down to weed roots",
      "Wide application window",
      "Improves crop nutrient and sunlight uptake",
    ],
  },

  // 2. FUNGICIDES (5)
  {
    id: "azofen",
    name: "Azofen",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Azoxystrobin + Difenoconazole / Triazole SC",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Chilli", "Tomato", "Grapes", "Wheat"],
    targetPestsOrUses:
      "Preventive and curative protection against Sheath Blight, Powdery Mildew, Anthracnose, and Fruit Rot.",
    dosage: "200 - 250 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-fungicide.jpg",
    description:
      "Preventive and curative protection against Sheath Blight, Powdery Mildew, Anthracnose, and Fruit Rot.",
    highlights: [
      "Dual-mode systemic protection",
      "Visible phytotonic greening effect on leaves",
      "Enhances grain filling and fruit quality",
    ],
  },
  {
    id: "cropcore",
    name: "Cropcore",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Systemic & Contact Broad-Spectrum Fungicide",
    formulation: "Wettable Powder / SC",
    targetCrops: ["Potato", "Tomato", "Paddy", "Groundnut", "Chilli"],
    targetPestsOrUses:
      "Controls Early & Late Blight, Leaf Spot, Blast, and Collar Rot with both protective and curative action.",
    dosage: "300 - 400 g / Acre",
    packSizes: ["250 g", "500 g", "1 kg"],
    packImage: "/images/pack-fungicide.jpg",
    description:
      "Controls Early & Late Blight, Leaf Spot, Blast, and Collar Rot with both protective and curative action.",
    highlights: [
      "Multi-site disease control prevents resistance",
      "Ideal for foliar spray and seed dressing",
      "Long-lasting leaf surface protection",
    ],
  },
  {
    id: "manco",
    name: "Manco",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Mancozeb 75% WP",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Potato", "Tomato", "Onion", "Grapes", "Mango"],
    targetPestsOrUses:
      "Broad-spectrum contact fungicide against Downy Mildew, Early & Late Blight, and Leaf Blight.",
    dosage: "500 - 600 g / Acre",
    packSizes: ["250 g", "500 g", "1 kg"],
    packImage: "/images/pack-fungicide.jpg",
    description:
      "Broad-spectrum contact fungicide against Downy Mildew, Early & Late Blight, and Leaf Blight.",
    highlights: [
      "Supplies essential Zinc and Manganese nutrients",
      "Fine micronized particles for uniform coverage",
      "Cost-effective preventive disease shield",
    ],
  },
  {
    id: "metazen",
    name: "Metazen",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Metalaxyl 8% + Mancozeb 64% WP",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Potato", "Tomato", "Grapes", "Chilli", "Tobacco"],
    targetPestsOrUses:
      "Systemic and contact control of Late Blight, Downy Mildew, and Damping-off in nurseries and field crops.",
    dosage: "400 - 500 g / Acre",
    packSizes: ["100 g", "250 g", "500 g", "1 kg"],
    packImage: "/images/pack-fungicide.jpg",
    description:
      "Systemic and contact control of Late Blight, Downy Mildew, and Damping-off in nurseries and field crops.",
    highlights: [
      "Rapid systemic uptake protects new emerging shoots",
      "Stops oomycete fungal spread even in humid weather",
      "High suspensibility with zero nozzle clogging",
    ],
  },
  {
    id: "thiozen",
    name: "Thiozen",
    categorySlug: "fungicides",
    categoryName: "Fungicides",
    technicalName: "Thiophanate Methyl 70% WP",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Apple", "Grapes", "Paddy", "Papaya", "Vegetables"],
    targetPestsOrUses:
      "Systemic fungicide effective against Anthracnose, Powdery Mildew, Scab, and Fusarium Wilt.",
    dosage: "250 - 350 g / Acre",
    packSizes: ["100 g", "250 g", "500 g", "1 kg"],
    packImage: "/images/pack-fungicide.jpg",
    description:
      "Systemic fungicide effective against Anthracnose, Powdery Mildew, Scab, and Fusarium Wilt.",
    highlights: [
      "Both preventive and curative systemic activity",
      "Safe for beneficial soil organisms at recommended doses",
      "Ideal for drenching and foliar sprays",
    ],
  },

  // 3. INSECTICIDES (8)
  {
    id: "profogen",
    name: "Profogen",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Profenofos 40% + Cypermethrin 4% EC",
    formulation: "Emulsifiable Concentrate (EC)",
    targetCrops: ["Cotton", "Soybean", "Chilli", "Okra", "Brinjal"],
    targetPestsOrUses:
      "Dual-action control against Bollworms, Aphids, Jassids, Thrips, and Whitefly with rapid knockdown.",
    dosage: "350 - 400 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Dual-action control against Bollworms, Aphids, Jassids, Thrips, and Whitefly with rapid knockdown.",
    highlights: [
      "Strong contact, stomach, and ovicidal action",
      "Controls both chewing and sucking pests together",
      "Longer residual effect in hot weather",
    ],
  },
  {
    id: "pestzen",
    name: "Pestzen",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Broad-Spectrum Systemic & Contact Insecticide",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Cotton", "Vegetables", "Pulses"],
    targetPestsOrUses:
      "Effective against Thrips, Brown Plant Hopper, Stem Borer, and Leaf Folder across field crops.",
    dosage: "200 - 300 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Effective against Thrips, Brown Plant Hopper, Stem Borer, and Leaf Folder across field crops.",
    highlights: [
      "Controls pests resistant to conventional chemistries",
      "Promotes root vigor and healthy crop canopy",
      "Rainfast and long-lasting protection",
    ],
  },
  {
    id: "rivo",
    name: "Rivo",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Chlorantraniliprole / Diamide Formulation",
    formulation: "Suspension Concentrate (SC)",
    targetCrops: ["Paddy", "Sugarcane", "Cotton", "Tomato", "Brinjal"],
    targetPestsOrUses:
      "Targeted control of Stem Borer, Fruit & Shoot Borer, Pod Borer, and Diamondback Moth.",
    dosage: "60 - 80 ml / Acre",
    packSizes: ["30 ml", "60 ml", "150 ml", "500 ml"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Targeted control of Stem Borer, Fruit & Shoot Borer, Pod Borer, and Diamondback Moth.",
    highlights: [
      "Stops pest feeding within minutes of ingestion",
      "Up to 21 days of residual caterpillar control",
      "Safe for pollinators and beneficial predators",
    ],
  },
  {
    id: "calvyn",
    name: "Calvyn",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "High-Efficacy Larvicide & Sucking Pest Control",
    formulation: "Liquid Concentrate (EC)",
    targetCrops: ["Cotton", "Chilli", "Groundnut", "Mustard"],
    targetPestsOrUses:
      "Rapid knockdown of caterpillars, termites, root grubs, and sucking insects in field & orchard crops.",
    dosage: "300 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Rapid knockdown of caterpillars, termites, root grubs, and sucking insects in field & orchard crops.",
    highlights: [
      "Triple action: contact, stomach, and vapor",
      "Effective for both foliar spray and soil drench",
      "Consistent performance under diverse field conditions",
    ],
  },
  {
    id: "thiax",
    name: "Thiax",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Thiamethoxam 25% WG",
    formulation: "Water Dispersible Granule (WG)",
    targetCrops: ["Cotton", "Paddy", "Mango", "Okra", "Mustard"],
    targetPestsOrUses:
      "Systemic control of Aphids, Jassids, Whitefly, Thrips, and Hoppers with rapid leaf uptake.",
    dosage: "80 - 100 g / Acre",
    packSizes: ["100 g", "250 g", "500 g", "1 kg"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Systemic control of Aphids, Jassids, Whitefly, Thrips, and Hoppers with rapid leaf uptake.",
    highlights: [
      "Fast uptake via leaves and roots",
      "Protects new emerging shoots from viral vectors",
      "Dust-free WG granules dissolve instantly",
    ],
  },
  {
    id: "emax",
    name: "Emax",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Emamectin Benzoate 5% SG",
    formulation: "Soluble Granule (SG)",
    targetCrops: ["Cotton", "Okra", "Cabbage", "Chilli", "Chickpea"],
    targetPestsOrUses:
      "Translaminar larvicide for Pod Borer, Fruit & Shoot Borer, Bollworms, and Diamondback Moth.",
    dosage: "80 - 100 g / Acre",
    packSizes: ["50 g", "100 g", "250 g", "500 g"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Translaminar larvicide for Pod Borer, Fruit & Shoot Borer, Bollworms, and Diamondback Moth.",
    highlights: [
      "Strong translaminar movement reaches leaf undersides",
      "Rapidly dissolves in water with zero residue",
      "Ideal fit for Integrated Pest Management (IPM)",
    ],
  },
  {
    id: "danpro",
    name: "Danpro",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Diafenthiuron / Broad-Spectrum Miticide-Insecticide",
    formulation: "Wettable Powder (WP)",
    targetCrops: ["Cotton", "Chilli", "Brinjal", "Tea", "Cardamom"],
    targetPestsOrUses:
      "Controls Whitefly, Mites, Aphids, Thrips, and Diamondback Moth with vapor and translaminar action.",
    dosage: "200 - 250 g / Acre",
    packSizes: ["100 g", "250 g", "500 g"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Controls Whitefly, Mites, Aphids, Thrips, and Diamondback Moth with vapor and translaminar action.",
    highlights: [
      "Breaks the lifecycle of whiteflies and red mites",
      "Vapor action reaches dense crop canopies",
      "Long-duration pest suppression",
    ],
  },
  {
    id: "trozo",
    name: "Trozo",
    categorySlug: "insecticides",
    categoryName: "Insecticides",
    technicalName: "Triazophos / Systemic & Contact Insecticide",
    formulation: "Emulsifiable Concentrate (EC)",
    targetCrops: ["Cotton", "Paddy", "Soybean", "Chilli"],
    targetPestsOrUses:
      "Effective against Whitefly, Leaf Hopper, Stem Borer, and Bollworms in cotton and paddy.",
    dosage: "300 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Effective against Whitefly, Leaf Hopper, Stem Borer, and Bollworms in cotton and paddy.",
    highlights: [
      "Deep penetration into plant tissues",
      "Strong ovicidal activity against pest eggs",
      "High compatibility with standard tank mixes",
    ],
  },

  // 4. BIOLOGICALS (2)
  {
    id: "solvana-rrhiza",
    name: "Solvana Rrhiza",
    categorySlug: "biologicals",
    categoryName: "Biologicals",
    technicalName: "Mycorrhiza Bio Fertilizer (VAM Granules / Powder)",
    formulation: "Granular / Water Soluble Bio-Fertilizer",
    targetCrops: ["All Field Crops", "Vegetables", "Fruits", "Sugarcane"],
    targetPestsOrUses:
      "Establishes symbiotic root network to boost phosphorus uptake, white-root growth, and drought resilience.",
    dosage: "4 kg / Acre (Granular) or 100 - 200 g / Acre (Soluble)",
    packSizes: ["100 g", "500 g", "1 kg", "4 kg"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Establishes symbiotic root network to boost phosphorus uptake, white-root growth, and drought resilience.",
    highlights: [
      "100% organic & residue-free bio-fertilizer",
      "Expands effective root surface area up to 10x",
      "Improves soil structure and fertilizer use efficiency",
    ],
  },
  {
    id: "neemzen",
    name: "Neemzen",
    categorySlug: "biologicals",
    categoryName: "Biologicals",
    technicalName: "Azadirachtin 0.15% EC (1500 PPM) Bio Insecticide",
    formulation: "Botanical Emulsifiable Concentrate",
    targetCrops: ["Vegetables", "Fruits", "Cotton", "Tea", "Pulses"],
    targetPestsOrUses:
      "Eco-friendly antifeedant and repellent against Whitefly, Thrips, Aphids, Mites, and young caterpillars.",
    dosage: "400 - 600 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Eco-friendly antifeedant and repellent against Whitefly, Thrips, Aphids, Mites, and young caterpillars.",
    highlights: [
      "Zero chemical residue—safe for export produce",
      "Harmless to honeybees and earthworms",
      "Prevents pest resistance in IPM schedules",
    ],
  },

  // 5. PLANT GROWTH REGULATORS (3)
  {
    id: "kernova",
    name: "Kernova",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Precision Phyto-Hormone & Flowering Regulator",
    formulation: "Liquid PGR",
    targetCrops: ["Cotton", "Chilli", "Tomato", "Paddy", "Orchards"],
    targetPestsOrUses:
      "Optimizes vegetative-to-reproductive balance, reduces flower drop, and boosts uniform fruit setting.",
    dosage: "150 - 250 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-insecticide.jpg",
    description:
      "Optimizes vegetative-to-reproductive balance, reduces flower drop, and boosts uniform fruit setting.",
    highlights: [
      "Reduces premature flower and bud shedding",
      "Improves fruit size, weight, and market grade",
      "Enhances chlorophyll and photosynthetic vigor",
    ],
  },
  {
    id: "gibrova",
    name: "Gibrova",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Gibberellic Acid 0.001% L",
    formulation: "Liquid PGR",
    targetCrops: ["Grapes", "Paddy", "Banana", "Sugarcane", "Vegetables"],
    targetPestsOrUses:
      "Stimulates cell elongation, uniform panicle emergence, berry sizing, and overall harvest yield.",
    dosage: "250 - 400 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L", "5 L"],
    packImage: "/images/pack-herbicide.jpg",
    description:
      "Stimulates cell elongation, uniform panicle emergence, berry sizing, and overall harvest yield.",
    highlights: [
      "Promotes vigorous shoot and leaf expansion",
      "Improves grain filling and fruit luster",
      "Boosts recovery after abiotic crop stress",
    ],
  },
  {
    id: "silivora",
    name: "Silivora",
    categorySlug: "plant-growth-regulators",
    categoryName: "Plant Growth Regulators",
    technicalName: "Bio-Available Ortho Silicic Acid + PGR Complex",
    formulation: "Concentrated Liquid",
    targetCrops: ["Paddy", "Wheat", "Sugarcane", "Vegetables", "Fruits"],
    targetPestsOrUses:
      "Strengthens cell walls, reduces crop lodging, and enhances resistance to heat, drought, and sucking pests.",
    dosage: "200 - 300 ml / Acre",
    packSizes: ["250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-herbicide.jpg",
    description:
      "Strengthens cell walls, reduces crop lodging, and enhances resistance to heat, drought, and sucking pests.",
    highlights: [
      "Thickens leaf cuticle against pest & fungal attack",
      "Prevents stem lodging in paddy and wheat",
      "Improves fruit shelf life and firmness",
    ],
  },

  // 6. BIO-STIMULANTS (4)
  {
    id: "nurigold",
    name: "Nurigold",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Seaweed + Amino Acid + Micronutrient Bio-Stimulant",
    formulation: "Concentrated Liquid / Granules",
    targetCrops: ["All Field Crops", "Vegetables", "Fruits", "Pulses"],
    targetPestsOrUses:
      "Boosts early seedling vigor, profuse branching, flowering, and balanced nutrition across all growth stages.",
    dosage: "250 - 300 ml / Acre (Foliar) or 4 kg / Acre (Granules)",
    packSizes: ["250 ml", "500 ml", "1 L", "4 kg"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Boosts early seedling vigor, profuse branching, flowering, and balanced nutrition across all growth stages.",
    highlights: [
      "Enhances nutrient absorption and root mass",
      "Improves fruit weight, color, and brix level",
      "Ideal for both foliar spray and drip fertigation",
    ],
  },
  {
    id: "humivora",
    name: "Humivora",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Potassium Humate 98% + Fulvic Acid Bio-Stimulant",
    formulation: "100% Water Soluble Shiny Flakes / Liquid",
    targetCrops: ["All Crops", "Horticulture", "Field Crops", "Floriculture"],
    targetPestsOrUses:
      "Triggers explosive white-root proliferation, unlocks fixed soil nutrients, and improves soil CEC.",
    dosage: "500 g - 1 kg / Acre (Soil / Drip)",
    packSizes: ["250 g", "500 g", "1 kg", "5 kg"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Triggers explosive white-root proliferation, unlocks fixed soil nutrients, and improves soil CEC.",
    highlights: [
      "Chelates locked NPK and micronutrients for rapid uptake",
      "100% soluble—zero drip emitter clogging",
      "Boosts soil moisture retention and microbial life",
    ],
  },
  {
    id: "hy-power",
    name: "Hy Power",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "High-Potency Amino Acid + Seaweed + Humic Granules",
    formulation: "Slow-Release Shiny Granules / Liquid",
    targetCrops: ["Paddy", "Wheat", "Sugarcane", "Cotton", "Potato"],
    targetPestsOrUses:
      "Energizes root zone, increases productive tillers, and maximizes final grain/tuber yield.",
    dosage: "4 - 5 kg / Acre (Granular) or 250 ml / Acre (Liquid)",
    packSizes: ["500 ml", "1 L", "4 kg", "5 kg", "10 kg"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Energizes root zone, increases productive tillers, and maximizes final grain/tuber yield.",
    highlights: [
      "Steady nutrient release over 30-40 days",
      "Promotes healthy tillering in paddy and wheat",
      "Dust-free granules for easy broadcasting",
    ],
  },
  {
    id: "kair",
    name: "Kair",
    categorySlug: "bio-stimulants",
    categoryName: "Bio-Stimulants",
    technicalName: "Flowering & Stress-Shield Bio-Stimulant",
    formulation: "Liquid Bio-Stimulant",
    targetCrops: ["Chilli", "Tomato", "Cotton", "Soybean", "Orchards"],
    targetPestsOrUses:
      "Stimulates profuse flowering, improves pollen viability, and protects crops during heat or drought stress.",
    dosage: "200 - 300 ml / Acre",
    packSizes: ["100 ml", "250 ml", "500 ml", "1 L"],
    packImage: "/images/pack-biostimulant.jpg",
    description:
      "Stimulates profuse flowering, improves pollen viability, and protects crops during heat or drought stress.",
    highlights: [
      "Fast recovery from weather shock and transplanting stress",
      "Increases pod and fruit retention per plant",
      "Compatible with fungicides and insecticides",
    ],
  },
];

export const COMPANY_STATS = [
  { label: "Years of Agro Excellence", value: "14+", suffix: "Yrs" },
  { label: "Crop Care Formulations", value: "25+", suffix: "SKUs" },
  { label: "Happy Farmer Network", value: "250K+", suffix: "Farms" },
  { label: "Dealer & Export Reach", value: "18+", suffix: "States" },
];
