const stats = [
  { value: "4", label: "Countries" },
  { value: "50+", label: "Projects Delivered" },
  { value: "15+", label: "Years Experience" },
  { value: "4", label: "Core Sectors" },
];

const StatsBar = () => {
  return (
    <section className="bg-hero section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
            <p className="text-hero-foreground/60 text-sm tracking-wider uppercase">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBar;
