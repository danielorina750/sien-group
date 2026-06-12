import Layout from "@/components/Layout";
import { ArrowUpRight } from "lucide-react";
import heroHealthcare from "@/assets/hero-healthcare.jpg";
import heroIndustrial from "@/assets/hero-industrial.jpg";
import heroResidential from "@/assets/hero-residential.jpg";
import heroPbsa from "@/assets/hero-pbsa.jpg";

const sectors = [
  {
    title: "Healthcare",
    image: heroHealthcare,
    description: "We design and build healthcare facilities that prioritize patient outcomes, operational flow and regulatory compliance. From clinics to large-scale hospitals, our approach integrates cutting-edge medical planning with architectural excellence.",
    features: ["Hospital Design", "Clinic & Outpatient Facilities", "Laboratory Planning", "Medical Equipment Integration"],
  },
  {
    title: "Industrial",
    image: heroIndustrial,
    description: "Our industrial projects deliver robust, efficient facilities that support manufacturing, logistics and warehousing operations. We engineer spaces that maximize productivity while meeting the highest safety standards.",
    features: ["Warehouses & Logistics", "Manufacturing Plants", "Processing Facilities", "Industrial Parks"],
  },
  {
    title: "Residential",
    image: heroResidential,
    description: "From luxury apartments to mixed-use developments, we create residential spaces that combine contemporary design with functional living. Every detail is considered to enhance the quality of life for residents.",
    features: ["Apartment Complexes", "Mixed-Use Developments", "Gated Communities", "Luxury Housing"],
  },
  {
    title: "PBSA",
    image: heroPbsa,
    description: "Purpose-built student accommodation requires a unique understanding of community living, study environments and modern amenities. We design PBSA projects that attract students and deliver strong returns for investors.",
    features: ["Student Residences", "Common & Study Areas", "Amenity Spaces", "Campus Integration"],
  },
];

const Sectors = () => {
  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Sectors
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Expertise across industries
          </h1>
        </div>
      </section>

      {sectors.map((sector, i) => (
        <section
          key={sector.title}
          className={`section-padding ${i % 2 === 0 ? "bg-background" : "bg-secondary"}`}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">{sector.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{sector.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {sector.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                    <ArrowUpRight size={14} className="text-primary shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <img
              src={sector.image}
              alt={sector.title}
              loading="lazy"
              className={`w-full rounded-lg object-cover aspect-[4/3] ${i % 2 === 1 ? "lg:order-1" : ""}`}
            />
          </div>
        </section>
      ))}
    </Layout>
  );
};

export default Sectors;
