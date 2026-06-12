import Layout from "@/components/Layout";
import { Check } from "lucide-react";
import imgPM from "@/assets/cm-project-management.jpg";
import imgCost from "@/assets/cm-cost-control.jpg";
import imgQuality from "@/assets/cm-quality.jpg";
import imgSafety from "@/assets/cm-safety.jpg";

const categories = [
  {
    number: "01",
    title: "Project Management",
    image: imgPM,
    description:
      "End-to-end leadership from ground-breaking to handover. Our project managers coordinate consultants, contractors and suppliers against a clear programme — keeping every package aligned with scope, budget and schedule.",
    deliverables: [
      "Master programme & milestones",
      "Consultant coordination",
      "Procurement strategy",
      "Stakeholder reporting",
    ],
  },
  {
    number: "02",
    title: "Cost Management",
    image: imgCost,
    description:
      "Disciplined cost control from feasibility to final account. We produce cost plans, BOQs, valuations and variation assessments that keep capital investment predictable and defensible.",
    deliverables: [
      "Feasibility & cost planning",
      "Bills of Quantities (BOQ)",
      "Tender evaluation",
      "Valuations & final account",
    ],
  },
  {
    number: "03",
    title: "Quality Assurance",
    image: imgQuality,
    description:
      "Site quality systems that catch issues before they cost you. We implement inspection regimes, materials testing and snagging protocols that hold every trade to the specification.",
    deliverables: [
      "Inspection & test plans",
      "Materials sampling",
      "Snagging & defects management",
      "Handover documentation",
    ],
  },
  {
    number: "04",
    title: "Health, Safety & Environment",
    image: imgSafety,
    description:
      "Zero-harm site culture backed by trained supervisors, daily briefings and clear method statements. We manage HSE risk so your project is delivered without incident — and without delay.",
    deliverables: [
      "Site HSE plans",
      "Risk assessments & method statements",
      "Toolbox talks & training",
      "Environmental compliance",
    ],
  },
];

const ConstructionManagement = () => {
  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Construction Management
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Delivered on time, on budget, on spec
          </h1>
          <p className="text-hero-foreground/70 max-w-2xl mt-6 leading-relaxed">
            Full construction management services covering programme, cost, quality and safety — protecting your investment from breaking ground to keys-in-hand.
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

export default ConstructionManagement;
