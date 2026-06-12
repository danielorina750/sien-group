import { Link } from "react-router-dom";
import AdminLayout, { AdminPageHeader } from "@/admin/AdminLayout";
import { useAdminStore } from "@/admin/AdminStore";
import { FolderKanban, FileText, Inbox, ArrowUpRight } from "lucide-react";

const AdminDashboard = () => {
  const { projects, articles, inquiries } = useAdminStore();
  const newInquiries = inquiries.filter((i) => i.status === "new").length;

  const stats = [
    { label: "Projects", value: projects.length, to: "/admin/projects", icon: FolderKanban },
    { label: "Articles", value: articles.length, to: "/admin/articles", icon: FileText },
    {
      label: "Inquiries",
      value: inquiries.length,
      sub: `${newInquiries} new`,
      to: "/admin/inquiries",
      icon: Inbox,
    },
  ];

  return (
    <AdminLayout>
      <div className="px-10 py-12 max-w-6xl">
        <AdminPageHeader
          title="Dashboard"
          description="Overview of your content and recent activity."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stats.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="group bg-card border border-border rounded-lg p-6 hover:border-foreground/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center">
                  <s.icon className="h-4 w-4 text-foreground" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <div className="mt-6">
                <div className="font-heading text-4xl font-semibold text-foreground">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {s.label}
                  {s.sub && <span className="ml-2 text-foreground">· {s.sub}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
              Recent inquiries
            </h2>
            {inquiries.slice(0, 4).length === 0 ? (
              <p className="text-sm text-muted-foreground">No inquiries yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {inquiries.slice(0, 4).map((i) => (
                  <li key={i.id} className="py-3 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{i.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{i.subject}</div>
                    </div>
                    {i.status === "new" && (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-foreground text-background">
                        New
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-card border border-border rounded-lg p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4">
              Latest projects
            </h2>
            {projects.slice(0, 4).length === 0 ? (
              <p className="text-sm text-muted-foreground">No projects yet. Add your first one.</p>
            ) : (
              <ul className="divide-y divide-border">
                {projects.slice(0, 4).map((p) => (
                  <li key={p.id} className="py-3 flex items-center gap-4">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt=""
                        className="h-10 w-10 rounded object-cover bg-muted"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded bg-muted" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-foreground truncate">{p.title}</div>
                      <div className="text-xs text-muted-foreground truncate">{p.category}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
