import { useState } from "react";
import AdminLayout, { AdminPageHeader } from "@/admin/AdminLayout";
import { useAdminStore, AdminInquiry } from "@/admin/AdminStore";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Mail, Trash2, Archive, Eye } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Filter = "all" | "new" | "read" | "archived";

const AdminInquiries = () => {
  const { inquiries, setInquiryStatus, deleteInquiry } = useAdminStore();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<AdminInquiry | null>(null);

  const filtered = inquiries.filter((i) => filter === "all" || i.status === filter);
  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === "new").length,
    read: inquiries.filter((i) => i.status === "read").length,
    archived: inquiries.filter((i) => i.status === "archived").length,
  };

  const openInquiry = (i: AdminInquiry) => {
    setSelected(i);
    if (i.status === "new") setInquiryStatus(i.id, "read");
  };

  return (
    <AdminLayout>
      <div className="px-10 py-12 max-w-6xl">
        <AdminPageHeader
          title="Inquiries"
          description="Messages submitted through your contact form."
        />

        <div className="flex items-center gap-2 mb-6 border-b border-border">
          {(["all", "new", "read", "archived"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2.5 text-sm font-medium capitalize border-b-2 -mb-px transition-colors",
                filter === f
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {f}{" "}
              <span className="ml-1 text-xs text-muted-foreground">({counts[f]})</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed border-border rounded-lg p-16 text-center">
            <Mail className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No inquiries to show.</p>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <ul className="divide-y divide-border">
              {filtered.map((i) => (
                <li
                  key={i.id}
                  className="px-5 py-4 flex items-start gap-4 hover:bg-muted/40 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-foreground">{i.name}</span>
                      <span className="text-sm text-muted-foreground">·</span>
                      <span className="text-sm text-muted-foreground truncate">{i.email}</span>
                      {i.status === "new" && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-foreground text-background">
                          New
                        </span>
                      )}
                      {i.status === "archived" && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-muted text-muted-foreground">
                          Archived
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-medium text-foreground truncate">
                      {i.subject}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground line-clamp-1">
                      {i.message}
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      {new Date(i.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => openInquiry(i)}>
                      <Eye className="h-3.5 w-3.5 mr-1.5" />
                      View
                    </Button>
                    {i.status !== "archived" && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setInquiryStatus(i.id, "archived");
                          toast.success("Archived");
                        }}
                      >
                        <Archive className="h-3.5 w-3.5 mr-1.5" />
                        Archive
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete this inquiry?</AlertDialogTitle>
                          <AlertDialogDescription>
                            The message from {i.name} will be permanently removed.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              deleteInquiry(i.id);
                              toast.success("Deleted");
                            }}
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">{selected?.subject}</DialogTitle>
            </DialogHeader>
            {selected && (
              <div className="space-y-4 mt-2">
                <div className="text-sm">
                  <div className="font-medium text-foreground">{selected.name}</div>
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
                  >
                    {selected.email}
                  </a>
                  {selected.phone && (
                    <div className="text-muted-foreground mt-0.5">{selected.phone}</div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(selected.createdAt).toLocaleString()}
                </div>
                <div className="bg-muted/50 border border-border rounded-md p-4 text-sm text-foreground whitespace-pre-wrap">
                  {selected.message}
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="outline" onClick={() => setSelected(null)}>
                    Close
                  </Button>
                  <a href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}>
                    <Button>
                      <Mail className="h-4 w-4 mr-2" />
                      Reply by email
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminInquiries;
