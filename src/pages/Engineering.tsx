import Layout from "@/components/Layout";
import { Check } from "lucide-react";
import imgStructural from "@/assets/eng-structural.jpg";
import imgMechanical from "@/assets/eng-mechanical.jpg";
import imgElectrical from "@/assets/eng-electrical.jpg";
import imgCivil from "@/assets/eng-civil.jpg";

const categories = [
  {
    number: "01",
    title: "Structural Engineering",
    image: imgStructural,
    description:
      "Robust structural solutions for buildings of every scale — from low-rise residential to multi-storey commercial and industrial frames. We combine rigorous analysis with constructable detailing tuned to local materials and labour.",
    deliverables: [
      "Structural analysis & modelling",
      "Foundation design",
      "RC, steel & timber detailing",
      "Seismic & wind compliance",
    ],
  },
  {
    number: "02",
    title: "Mechanical Engineering",
    image: imgMechanical,
    description:
      "HVAC, plumbing and fire protection systems engineered for comfort, energy efficiency and code compliance. We size, route and specify mechanical services that integrate cleanly with the architecture.",
    deliverables: [
      "HVAC design & load analysis",
      "Plumbing & drainage",
      "Fire detection & suppression",
      "Energy modelling",
    ],
  },
  {
    number: "03",
    title: "Electrical Engineering",
    image: imgElectrical,
    description:
      "Power distribution, lighting and low-voltage systems designed for safety, reliability and future growth. We deliver coordinated electrical solutions from utility connection to the last fixture.",
    deliverables: [
      "Power & distribution design",
      "Lighting & emergency systems",
      "Data, security & ELV",
      "Solar & backup integration",
    ],
  },
  {
    number: "04",
    title: "Civil & Infrastructure",
    image: imgCivil,
    description:
      "Site infrastructure that makes development possible — roads, drainage, water and wastewater. We engineer the systems that connect buildings to the city and to each other.",
    deliverables: [
      "Roads & site grading",
      "Stormwater & drainage",
      "Water supply & sewerage",
      "External services coordination",
    ],
  },
];

const Engineering = () => {
  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Engineering
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Engineering that makes design buildable
          </h1>
          <p className="text-hero-foreground/70 max-w-2xl mt-6 leading-relaxed">
            Structural, mechanical, electrical and civil engineering services delivered in-house — fully coordinated with our architectural and construction teams across East Africa.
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

export default Engineering;
