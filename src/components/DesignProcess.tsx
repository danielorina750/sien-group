import { ArrowUpRight } from "lucide-react";

const principles = [
  "Plans developed for flow, efficiency and spatial clarity",
  "Designed to meet regulations without compromising creativity",
  "Future-ready frameworks that scale with your business",
];

const DesignProcess = () => {
  return (
    <section className="bg-background py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top label */}
        <div className="mb-20">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase">
            architecture
            <span className="w-2 h-2 bg-primary rounded-full" />
          </span>
        </div>

        {/* Main content: heading left, description right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 mb-28 lg:mb-36">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1]">
            Aligning your{" "}
            <br className="hidden md:block" />
            vision <span className="font-bold">with{" "}
            <br className="hidden md:block" />
            structure</span>
          </h2>

          <div className="lg:pt-4">
            <p className="text-foreground text-lg leading-relaxed mb-6">
              Architecture at <strong>SIEN Group</strong> begins with understanding how your business operates and what it needs from a space.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We plan, structure and shape tailored environments that align with your operational needs, regulatory context and long-term vision.
            </p>
          </div>
        </div>

        {/* Bottom principles row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {principles.map((text, i) => (
            <div key={i} className="flex items-start gap-4">
              <ArrowUpRight size={20} className="text-primary shrink-0 mt-0.5" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;
