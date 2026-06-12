import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroConstruction from "@/assets/hero-construction.jpg";
import heroHealthcare from "@/assets/hero-healthcare.jpg";
import heroResidential from "@/assets/hero-residential.jpg";

const services = [
  {
    number: "01",
    title: "Architecture",
    description:
      "Comprehensive architectural solutions including interior design, urban planning and master planning — creating spaces that inspire across all scales and sectors.",
    image: heroConstruction,
  },
  {
    number: "02",
    title: "Engineering",
    description:
      "Structural, mechanical and electrical engineering services that bring bold architectural visions into buildable, code-compliant reality.",
    image: heroHealthcare,
  },
  {
    number: "03",
    title: "Construction\nManagement",
    description:
      "End-to-end project oversight ensuring quality delivery on time, on budget and to specification — from ground-breaking to handover.",
    image: heroResidential,
  },
];

const ServicesOverview = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-8">
        <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
          <span className="w-8 h-px bg-primary" />
          What We Do
        </span>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-4 mb-12">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground leading-tight max-w-lg">
            Integrated services, singular vision
          </h2>
        </div>
      </div>

      {/* Stacked service cards */}
      <div className="space-y-6 px-4 lg:px-8 pb-20">
        {services.map((service, i) => (
          <div
            key={service.number}
            onClick={() => setActiveIndex(i)}
            className={`group relative grid grid-cols-1 lg:grid-cols-[1fr_0.8fr_1fr] gap-6 lg:gap-0 items-stretch rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer ${
              i === activeIndex ? "min-h-[420px] lg:min-h-[480px]" : "min-h-[120px] lg:min-h-[140px]"
            }`}
          >
            {/* Background overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-muted/80 via-background to-muted/60 rounded-2xl border border-border" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-l-2xl">
              <img
                src={service.image}
                alt={service.title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  i === activeIndex ? "opacity-100 scale-100" : "opacity-40 scale-105 grayscale"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30" />
            </div>

            {/* Title + CTA */}
            <div className="relative flex flex-col justify-center px-8 lg:px-12 py-8">
              <span className="text-primary/60 text-xs font-body mb-2">{service.number}</span>
              <h3 className="font-heading text-2xl md:text-4xl font-semibold text-foreground whitespace-pre-line leading-tight mb-6">
                {service.title}
              </h3>
              <div
                className={`transition-all duration-500 ${
                  i === activeIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <Link
                  to={["/architecture", "/engineering", "/construction-management"][i]}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-muted hover:bg-primary hover:text-primary-foreground text-foreground text-sm font-medium rounded-full border border-border transition-all duration-300"
                >
                  MORE <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            {/* Description */}
            <div
              className={`relative flex items-center px-8 lg:px-12 py-8 transition-all duration-500 ${
                i === activeIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesOverview;
