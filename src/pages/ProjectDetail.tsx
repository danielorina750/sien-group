import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { projects as staticProjects, Project } from "@/data/projects";
import { useAdminStore } from "@/admin/AdminStore";
import { ArrowLeft, MapPin, Calendar, X } from "lucide-react";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects: adminProjects } = useAdminStore();
  const [lightbox, setLightbox] = useState<string | null>(null);

  const adminMapped: Project[] = adminProjects.map((p) => ({
    slug: `admin-${p.id}`,
    title: p.title,
    sector: p.category as Project["sector"],
    category: p.category as Project["category"],
    location: p.location || "",
    image: p.imageUrl,
    extraImages: p.extraImages,
    year: new Date(p.createdAt).getFullYear().toString(),
    description: p.description,
    details: [],
  }));
  const projects = [...adminMapped, ...staticProjects];
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Layout>
        <section className="section-padding bg-background text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Project not found</h1>
          <Link to="/projects" className="text-primary hover:underline">
            Back to projects
          </Link>
        </section>
      </Layout>
    );
  }

  const related = projects
    .filter((p) => p.sector === project.sector && p.slug !== project.slug)
    .slice(0, 2);

  const gallery = (project.extraImages || []).filter(Boolean);

  return (
    <Layout>
      {/* Hero image */}
      <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hero/90 via-hero/40 to-hero/20" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end pb-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-hero-foreground/70 hover:text-hero-foreground text-sm mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Back to projects
          </Link>
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-3">
            {project.sector}
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-hero-foreground leading-tight max-w-4xl">
            {project.title}
          </h1>
          <div className="flex items-center gap-6 mt-4 text-hero-foreground/60 text-sm">
            {project.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {project.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} /> {project.year}
            </span>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding bg-background">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium tracking-wider uppercase mb-6">
            <span className="w-8 h-px bg-primary" />
            About the Project
          </span>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed whitespace-pre-line">
            {project.description}
          </p>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="pb-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-10">
              Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setLightbox(src)}
                  className="group relative overflow-hidden rounded-lg aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <img
                    src={src}
                    alt={`${project.title} — image ${i + 1}`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <img
            src={lightbox}
            alt=""
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Related projects */}
      {related.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-10">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {related.map((p) => (
                <Link
                  to={`/projects/${p.slug}`}
                  key={p.slug}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-lg aspect-[16/10] mb-4">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">{p.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProjectDetail;
