import Layout from "@/components/Layout";
import HeroSlider from "@/components/HeroSlider";
import ServicesOverview from "@/components/ServicesOverview";
import DesignProcess from "@/components/DesignProcess";
import StatsBar from "@/components/StatsBar";
import SectorsPreview from "@/components/SectorsPreview";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <HeroSlider />
      <ServicesOverview />
      <DesignProcess />
      <StatsBar />
      <SectorsPreview />
      
      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground mb-6">
            Ready to build something extraordinary?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-10">
            Let's discuss how SIEN Group can bring your infrastructure vision to life across East Africa.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all duration-300 group"
          >
            Start a Conversation
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
