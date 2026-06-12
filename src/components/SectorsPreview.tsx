import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import heroHealthcare from "@/assets/hero-healthcare.jpg";
import heroIndustrial from "@/assets/hero-industrial.jpg";
import heroResidential from "@/assets/hero-residential.jpg";
import heroPbsa from "@/assets/hero-pbsa.jpg";

const sectors = [
  { title: "Healthcare", image: heroHealthcare, description: "Modern facilities designed for patient care and operational excellence." },
  { title: "Industrial", image: heroIndustrial, description: "Robust structures engineered for productivity and growth." },
  { title: "Residential", image: heroResidential, description: "Living spaces that balance aesthetics with comfort." },
  { title: "PBSA", image: heroPbsa, description: "Purpose-built student accommodation for thriving communities." },
];

const SectorsPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
          <span className="w-8 h-px bg-primary" />
          Sectors
        </span>
        <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground leading-tight mb-16">
          Expertise across industries
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectors.map((sector) => (
            <Link
              to="/sectors"
              key={sector.title}
              className="group relative overflow-hidden rounded-lg aspect-[4/3]"
            >
              <img
                src={sector.image}
                alt={sector.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hero/80 via-hero/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-hero-foreground mb-2">{sector.title}</h3>
                    <p className="text-hero-foreground/70 text-sm max-w-sm">{sector.description}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-hero-foreground/30 flex items-center justify-center text-hero-foreground/60 group-hover:border-primary group-hover:text-primary transition-colors shrink-0 ml-4">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorsPreview;
