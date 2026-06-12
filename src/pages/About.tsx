import Layout from "@/components/Layout";
import teamImg from "@/assets/team.jpg";
import teamJoash from "@/assets/team-joash.jpg";
import teamWycliff from "@/assets/team-wycliff.jpg";
import teamBen from "@/assets/team-ben.jpg";
import teamJames from "@/assets/team-james.jpg";
import teamHezron from "@/assets/team-hezron.jpg";
import teamSylvanos from "@/assets/team-sylvanos.jpg";

const team = [
  { name: "Arch. Joash Obare", role: "CEO & Principal Architect", image: teamJoash },
  { name: "Eng. Wycliff Bokea", role: "COO & Principal Civil Engineer", image: teamWycliff },
  { name: "James Onchwati", role: "CMO & Chief Biomedical Engineer", image: teamJames },
  { name: "Hezron Kereri", role: "CFO & Company Secretary", image: teamHezron },
  { name: "Ben Ali", role: "MEP Engineer", image: teamBen },
  { name: "Sylvanos Oteke", role: "CPO & Urban Planner", image: teamSylvanos },
];

const About = () => {

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            About Us
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl mb-8">
            Building East Africa's future, one structure at a time
          </h1>
          <p className="text-hero-foreground/70 text-lg max-w-2xl leading-relaxed">
            Founded with a vision to deliver world-class infrastructure in Africa, SIEN Group has grown into a trusted partner for architectural design, engineering and construction management across Kenya, Uganda, Tanzania and the DRC.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                SIEN Group was established with a clear mission: to bridge the gap between international design standards and the unique needs of the East African built environment.
              </p>
              <p>
                Operating across Kenya, Uganda, Tanzania and the Democratic Republic of Congo, we have delivered projects spanning healthcare, industrial, residential and purpose-built student accommodation sectors.
              </p>
              <p>
                Our integrated approach — combining architectural design, engineering and construction management under one roof — ensures seamless project delivery from concept to completion.
              </p>
            </div>
          </div>
          <img
            src={teamImg}
            alt="SIEN Group team"
            loading="lazy"
            width={1280}
            height={720}
            className="w-full rounded-lg object-cover aspect-video"
          />
        </div>
      </section>

      {/* Team — grid of headshots */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Leadership
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground mb-16">
            The team behind the vision
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center text-center">
                <div className="relative flex items-center justify-center mb-6 w-44 h-44 md:w-56 md:h-56">
                  <div className="absolute inset-2 rounded-full bg-primary/20" />
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="relative z-10 rounded-full object-cover grayscale w-full h-full"
                  />
                </div>
                <h3 className="font-heading text-lg md:text-xl font-bold text-foreground leading-tight mb-1">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
