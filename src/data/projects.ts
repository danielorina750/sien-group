import heroHealthcare from "@/assets/hero-healthcare.jpg";
import heroIndustrial from "@/assets/hero-industrial.jpg";
import heroResidential from "@/assets/hero-residential.jpg";
import heroPbsa from "@/assets/hero-pbsa.jpg";
import heroConstruction from "@/assets/hero-construction.jpg";
import projHotelInterior from "@/assets/project-hotel-interior.jpg";
import projOfficeInterior from "@/assets/project-office-interior.jpg";
import projResortLandscape from "@/assets/project-resort-landscape.jpg";
import projPlazaLandscape from "@/assets/project-plaza-landscape.jpg";
import projMasterplanCommunity from "@/assets/project-masterplan-community.jpg";

export type Sector =
  | "Residential"
  | "Hospitality"
  | "Commercial"
  | "Industrial"
  | "Sports"
  | "Master planning";

export const sectors: ("All" | Sector)[] = [
  "All",
  "Residential",
  "Hospitality",
  "Commercial",
  "Industrial",
  "Sports",
  "Master planning",
];

export type ArchitectureCategory =
  | "Architectural Design"
  | "Interior Design"
  | "Landscape Design"
  | "Master Planning";

export interface Project {
  slug: string;
  title: string;
  sector: Sector;
  category: ArchitectureCategory;
  location: string;
  image: string;
  extraImages?: string[];
  year: string;
  description: string;
  details: string[];
}

export const projects: Project[] = [
  // Architectural Design
  {
    slug: "nairobi-medical-centre",
    title: "Nairobi Medical Centre",
    sector: "Commercial",
    category: "Architectural Design",
    location: "Nairobi, Kenya",
    image: heroHealthcare,
    year: "2024",
    description: "A state-of-the-art 200-bed medical facility designed for patient wellbeing, operational efficiency and future expansion. The centre integrates biophilic design principles with cutting-edge medical infrastructure.",
    details: [
      "200-bed capacity across 5 specialist wings",
      "Biophilic design with natural ventilation corridors",
      "Full MEP engineering by SIEN Group",
      "LEED Silver certification target",
    ],
  },
  {
    slug: "dar-es-salaam-residences",
    title: "Dar es Salaam Residences",
    sector: "Residential",
    category: "Architectural Design",
    location: "Dar es Salaam, Tanzania",
    image: heroResidential,
    year: "2024",
    description: "A premium residential development blending contemporary tropical architecture with functional family living. The project delivers 120 units across low-rise clusters with shared amenities.",
    details: [
      "120 residential units in low-rise clusters",
      "Tropical contemporary architectural language",
      "Community amenities and green courtyards",
      "Full architectural and structural delivery",
    ],
  },
  {
    slug: "kinshasa-office-tower",
    title: "Kinshasa Office Tower",
    sector: "Commercial",
    category: "Architectural Design",
    location: "Kinshasa, DRC",
    image: heroConstruction,
    year: "2023",
    description: "A landmark 18-storey commercial tower in Kinshasa's business district. The project delivers Grade A office space with panoramic city views and modern building services.",
    details: [
      "18-storey Grade A office tower",
      "Full structural and MEP engineering",
      "High-speed elevator systems",
      "Curtain wall facade engineering",
    ],
  },

  // Interior Design
  {
    slug: "savanna-hotel-lobby",
    title: "Savanna Hotel & Lobby",
    sector: "Hospitality",
    category: "Interior Design",
    location: "Nairobi, Kenya",
    image: projHotelInterior,
    year: "2024",
    description: "A signature hotel lobby and ground-floor public spaces blending warm African materiality with contemporary luxury. Custom joinery, layered lighting and bespoke furniture set a refined arrival experience.",
    details: [
      "Double-height lobby with custom chandelier",
      "Locally sourced timber and stone palette",
      "Bespoke FF&E specification",
      "Full lighting design and 3D visualization",
    ],
  },
  {
    slug: "westlands-corporate-hq",
    title: "Westlands Corporate HQ Fit-out",
    sector: "Commercial",
    category: "Interior Design",
    location: "Nairobi, Kenya",
    image: projOfficeInterior,
    year: "2024",
    description: "A 4,500 sqm corporate headquarters fit-out across three floors. The design balances open collaboration zones with focused work and meeting environments, anchored by biophilic interventions.",
    details: [
      "Open-plan workstations for 250 staff",
      "Glass meeting rooms with acoustic treatment",
      "Biophilic planting and breakout zones",
      "Branded reception and client suite",
    ],
  },
  {
    slug: "university-living-nairobi",
    title: "University Living Nairobi",
    sector: "Residential",
    category: "Interior Design",
    location: "Nairobi, Kenya",
    image: heroPbsa,
    year: "2025",
    description: "Purpose-built student accommodation interiors designed for modern learning communities. 800 beds with integrated study, social and wellness spaces.",
    details: [
      "800-bed student accommodation",
      "Co-working and study pod integration",
      "Ground-floor retail and dining amenities",
      "Durable, easy-maintenance material palette",
    ],
  },

  // Landscape Design
  {
    slug: "diani-resort-grounds",
    title: "Diani Resort Grounds",
    sector: "Hospitality",
    category: "Landscape Design",
    location: "Diani, Kenya",
    image: projResortLandscape,
    year: "2024",
    description: "A coastal resort landscape weaving infinity pools, native planting and flagstone walkways through a sloping tropical site. The scheme prioritises microclimate, water reuse and guest journeys.",
    details: [
      "1.8 ha resort landscape masterplan",
      "Infinity pool and water features",
      "Drought-tolerant native planting",
      "Stone hardscape and shaded pathways",
    ],
  },
  {
    slug: "central-park-plaza",
    title: "Central Park Plaza",
    sector: "Master planning",
    category: "Landscape Design",
    location: "Kampala, Uganda",
    image: projPlazaLandscape,
    year: "2023",
    description: "A 3-hectare public plaza and park transforming an underused city block into a civic destination. The design layers shaded lawns, water features and event spaces around a central fountain.",
    details: [
      "3 ha civic plaza and park",
      "Central fountain and event lawn",
      "Mature tree canopy for shade",
      "Inclusive paving and seating design",
    ],
  },

  // Master Planning
  {
    slug: "kampala-logistics-hub",
    title: "Kampala Logistics Hub",
    sector: "Industrial",
    category: "Master Planning",
    location: "Kampala, Uganda",
    image: heroIndustrial,
    year: "2023",
    description: "A modern logistics and warehousing complex master plan designed for high-throughput operations. Flexible bay configurations and integrated fleet management infrastructure across three phases.",
    details: [
      "45,000 sqm warehousing across 3 phases",
      "Phased infrastructure delivery",
      "Solar-integrated roof systems",
      "Automated loading dock infrastructure",
    ],
  },
  {
    slug: "mombasa-industrial-park",
    title: "Mombasa Industrial Park",
    sector: "Industrial",
    category: "Master Planning",
    location: "Mombasa, Kenya",
    image: heroIndustrial,
    year: "2024",
    description: "A mixed-use industrial park master plan near Mombasa port, designed for manufacturing, assembly and distribution operations with scalable infrastructure.",
    details: [
      "80,000 sqm industrial park masterplan",
      "Port-adjacent logistics optimisation",
      "Phased infrastructure delivery",
      "Water treatment and utility networks",
    ],
  },
  {
    slug: "thika-new-community",
    title: "Thika New Community",
    sector: "Master planning",
    category: "Master Planning",
    location: "Thika, Kenya",
    image: projMasterplanCommunity,
    year: "2025",
    description: "A 60-hectare mixed-use community master plan integrating residential neighbourhoods, schools, retail and public open space around a central lake park.",
    details: [
      "60 ha integrated community master plan",
      "Residential, retail and education zones",
      "Central lake park and green network",
      "Sustainability and phasing framework",
    ],
  },
];



export const architectureCategories: ("All" | ArchitectureCategory)[] = [
  "All",
  "Architectural Design",
  "Interior Design",
  "Landscape Design",
  "Master Planning",
];
