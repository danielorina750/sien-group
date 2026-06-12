import Layout from "@/components/Layout";
import { useState } from "react";
import { Mail, MapPin, ArrowRight, CheckCircle, Users, TrendingUp, Heart, Briefcase } from "lucide-react";
import { useAdminStore } from "@/admin/AdminStore";

const cultureValues = [
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "We work as one integrated team — architects, engineers and project managers — sharing knowledge and pushing each other to deliver excellence.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunity",
    description: "From mentorship programmes to cross-border project exposure, we invest in your professional development across East Africa's fastest-growing markets.",
  },
  {
    icon: Heart,
    title: "Purpose-Driven Work",
    description: "Every project we take on — from hospitals to housing — directly impacts communities. Your work here matters beyond the bottom line.",
  },
  {
    icon: Briefcase,
    title: "Regional Exposure",
    description: "Work on diverse projects across Kenya, Uganda, Tanzania and the DRC, gaining experience in different regulatory environments and building typologies.",
  },
];

const openRoles = [
  { title: "Graduate Architect", location: "Nairobi, Kenya", type: "Full-time" },
  { title: "Structural Engineer", location: "Kampala, Uganda", type: "Full-time" },
  { title: "Project Manager", location: "Dar es Salaam, Tanzania", type: "Full-time" },
  { title: "MEP Design Engineer", location: "Nairobi, Kenya", type: "Full-time" },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
  const { addInquiry } = useAdminStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry({
      name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email,
      subject: "Website contact form",
      message: form.message,
    });
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Contact & Careers
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Let's build together
          </h1>
        </div>
      </section>

      {/* Contact Us */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
              <span className="w-8 h-px bg-primary" />
              Contact Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">Get in touch</h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Whether you have a project in mind or want to learn more about our services, we'd love to hear from you.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-body font-semibold text-foreground mb-1">Our Offices</h4>
                  <p className="text-muted-foreground text-sm">Kenya · Uganda · Tanzania · DRC</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-body font-semibold text-foreground mb-1">Email</h4>
                  <p className="text-muted-foreground text-sm">info@siengroup.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary p-8 md:p-10 rounded-lg border border-border">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <CheckCircle size={48} className="text-primary mb-4" />
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">Message Sent</h3>
                <p className="text-muted-foreground">We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                    <input
                      required
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                    <input
                      required
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all group"
                >
                  Send Message
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Careers
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-semibold text-foreground mb-4 max-w-2xl">
            Grow with us
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-2xl">
            Join a team shaping East Africa's built environment. We offer meaningful work, regional exposure and a culture that values every voice.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {cultureValues.map((item) => (
              <div key={item.title} className="bg-background p-6 rounded-lg border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Open Positions</h3>
          <div className="space-y-3">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors"
              >
                <div>
                  <h4 className="font-body font-semibold text-foreground">{role.title}</h4>
                  <p className="text-muted-foreground text-sm">{role.location} · {role.type}</p>
                </div>
                <a
                  href="mailto:careers@siengroup.com"
                  className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:underline"
                >
                  Apply
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
