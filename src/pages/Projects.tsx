import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ArrowUpRight } from "lucide-react";
import { projects as staticProjects, sectors, Project, Sector } from "@/data/projects";
import { useAdminStore } from "@/admin/AdminStore";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<"All" | Sector>("All");
  const { projects: adminProjects } = useAdminStore();

  const projects = useMemo<Project[]>(() => {
    const mapped: Project[] = adminProjects.map((p) => ({
      slug: `admin-${p.id}`,
      title: p.title,
      sector: p.category as Sector,
      category: p.category as Project["category"],
      location: p.location || "",
      image: p.imageUrl,
      extraImages: p.extraImages,
      year: new Date(p.createdAt).getFullYear().toString(),
      description: p.description,
      details: [],
    }));
    return [...mapped, ...staticProjects];
  }, [adminProjects]);

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.sector === activeFilter);

  return (
    <Layout>
      <section className="hero-section section-padding">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            Projects
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-3xl">
            Our Portfolio
          </h1>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Filter pills + result count */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {sectors.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                    activeFilter === cat
                      ? "bg-foreground text-background border-foreground"
                      : "bg-transparent text-foreground/70 border-border hover:border-foreground/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-muted-foreground text-sm">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <Link
                to={`/projects/${project.slug}`}
                key={project.slug}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {project.location}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
