import Layout from "@/components/Layout";
import { Check } from "lucide-react";
import imgArchitecturalDesign from "@/assets/arch-architectural-design.jpg";
import imgInteriorDesign from "@/assets/arch-interior-design.jpg";
import imgLandscapeDesign from "@/assets/arch-landscape-design.jpg";
import imgMasterPlanning from "@/assets/arch-master-planning.jpg";

const categories = [
  {
    number: "01",
    title: "Architectural Design",
    image: imgArchitecturalDesign,
    description:
      "Concept-to-completion building design grounded in context, function and timeless aesthetics. We translate client briefs into buildings that perform technically, commercially and culturally — from feasibility studies through detailed design and construction documentation.",
    deliverables: [
      "Feasibility & site analysis",
      "Concept & schematic design",
      "Detailed design & permits",
      "Construction documentation",
    ],
  },
  {
    number: "02",
    title: "Interior Design",
    image: imgInteriorDesign,
    description:
      "Considered interiors that elevate everyday experience through material, light and detail. Our interior practice covers residential, hospitality, healthcare and commercial spaces — selecting finishes, joinery, lighting and furniture that align with your brand and budget.",
    deliverables: [
      "Space planning & layouts",
      "FF&E specification",
      "Lighting & material schedules",
      "3D visualization",
    ],
  },
  {
    number: "03",
    title: "Landscape Design",
    image: imgLandscapeDesign,
    description:
      "Outdoor environments that connect architecture to nature, climate and community. We design gardens, courtyards and public realm spaces that thrive in East African climates while reducing water use and supporting local biodiversity.",
    deliverables: [
      "Site grading & drainage",
      "Planting palettes",
      "Hardscape & water features",
      "Irrigation & maintenance plans",
    ],
  },
  {
    number: "04",
    title: "Master Planning",
    image: imgMasterPlanning,
    description:
      "Long-horizon frameworks that guide phased development across large, complex sites. From mixed-use estates to campuses and new towns, our master plans align infrastructure, architecture and economics into a buildable roadmap.",
    deliverables: [
      "Phasing & infrastructure strategy",
      "Density & yield modelling",
      "Design guidelines & codes",
      "Sustainability framework",
    ],
  },
];

const Architecture = () => {
  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Architecture
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Design services across every scale
          </h1>
          <p className="text-hero-foreground/70 max-w-2xl mt-6 leading-relaxed">
            From single interiors to entire districts, our architectural studio delivers integrated design across four disciplines — each grounded in context, climate and the realities of East African construction.
          </p>
        </div>
      </section>

      {categories.map((cat, i) => (
        <section
          key={cat.title}
          className={`section-padding ${i % 2 === 0 ? "bg-background" : "bg-secondary"}`}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <span className="text-primary/70 text-sm font-medium tracking-wider mb-3 block">
                {cat.number}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">
                {cat.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {cat.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2 text-sm text-foreground">
                    <Check size={16} className="text-primary shrink-0 mt-0.5" />
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <img
              src={cat.image}
              alt={cat.title}
              loading="lazy"
              width={1280}
              height={960}
              className={`w-full rounded-lg object-cover aspect-[4/3] shadow-lg ${i % 2 === 1 ? "lg:order-1" : ""}`}
            />
          </div>
        </section>
      ))}
    </Layout>
  );
};

export default Architecture;
