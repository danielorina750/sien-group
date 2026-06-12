import Layout from "@/components/Layout";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle, Download, FileText, TrendingUp, Building2, GraduationCap, Leaf, Factory, MapPin } from "lucide-react";
import { useAdminStore } from "@/admin/AdminStore";

type ArticleItem = {
  title: string;
  category: string;
  description: string;
  date: string;
  file: string;
  cover?: string;
  icon: typeof FileText;
};

const staticArticles: ArticleItem[] = [
  {
    title: "East Africa Construction Market Forecast 2025",
    category: "Market Research",
    description: "Infrastructure investment trends across Kenya, Uganda, Tanzania and DRC — covering healthcare, industrial and residential sectors.",
    date: "March 2025",
    file: "/downloads/sien-article-1.pdf",
    icon: TrendingUp,
  },
  {
    title: "Design Trends in Healthcare Architecture",
    category: "Design Insights",
    description: "Biophilic design, modular construction and patient-centric layouts shaping modern healthcare facilities.",
    date: "February 2025",
    file: "/downloads/sien-article-2.pdf",
    icon: Building2,
  },
  {
    title: "PBSA Market Report — East Africa",
    category: "Market Research",
    description: "Student accommodation demand drivers, supply pipeline and investment outlook across key university cities.",
    date: "January 2025",
    file: "/downloads/sien-article-3.pdf",
    icon: GraduationCap,
  },
  {
    title: "Sustainable Construction Practices Guide",
    category: "Technical Guide",
    description: "Energy-efficient building design, green materials and LEED certification best practices for tropical climates.",
    date: "December 2024",
    file: "/downloads/sien-article-4.pdf",
    icon: Leaf,
  },
  {
    title: "Industrial Parks Development Outlook",
    category: "Market Research",
    description: "Industrial zone development near major ports and logistics corridors in Kenya, Uganda and Tanzania.",
    date: "November 2024",
    file: "/downloads/sien-article-5.pdf",
    icon: Factory,
  },
  {
    title: "Urban Master Planning Principles",
    category: "Design Insights",
    description: "Mixed-use urban development, transit-oriented design and community-centred planning frameworks.",
    date: "October 2024",
    file: "/downloads/sien-article-6.pdf",
    icon: MapPin,
  },
];

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [filter, setFilter] = useState("All");
  const { articles: adminArticles } = useAdminStore();

  const articles = useMemo<ArticleItem[]>(() => {
    const mapped: ArticleItem[] = adminArticles.map((a) => ({
      title: a.title,
      category: a.category || "Publication",
      description: a.description,
      date: a.date || new Date(a.createdAt).toLocaleDateString(undefined, { month: "long", year: "numeric" }),
      file: a.pdfUrl,
      cover: a.coverUrl,
      icon: FileText,
    }));
    return [...mapped, ...staticArticles];
  }, [adminArticles]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  const filtered = filter === "All" ? articles : articles.filter((a) => a.category === filter);

  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Newsletter & Insights
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Research & Publications
          </h1>
        </div>
      </section>

      {/* Subscribe section */}
      <section className="px-6 py-16 md:px-12 lg:px-24 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3">
            Subscribe to our newsletter
          </h2>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Get industry insights, project updates and new publications delivered to your inbox.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-primary">
              <CheckCircle size={24} />
              <span className="font-medium">Thank you for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all group text-sm"
              >
                Subscribe
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Articles */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                    filter === cat
                      ? "bg-foreground text-background border-foreground"
                      : "bg-transparent text-foreground/70 border-border hover:border-foreground/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-muted-foreground text-sm">
              {filtered.length} publication{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => {
              const Icon = article.icon;
              return (
                <div
                  key={article.title}
                  className="group bg-secondary/50 border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground">{article.date}</span>
                  </div>

                  <span className="text-xs font-medium text-primary tracking-wider uppercase mb-2">
                    {article.category}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-3 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {article.description}
                  </p>

                  <div className="flex items-center gap-3">
                    <a
                      href={article.file}
                      download
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:bg-primary/90 transition-all"
                    >
                      <Download size={14} /> Download PDF
                    </a>
                    <a
                      href={article.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                    >
                      <FileText size={14} /> Preview
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Newsletter;
