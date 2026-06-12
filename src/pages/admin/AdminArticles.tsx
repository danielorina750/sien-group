import { FormEvent, useState } from "react";
import AdminLayout, { AdminPageHeader } from "@/admin/AdminLayout";
import { useAdminStore, fileToDataUrl, AdminArticle } from "@/admin/AdminStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { Plus, Pencil, Trash2, FileUp, ImagePlus, FileText } from "lucide-react";
import { toast } from "sonner";

const categories = ["Insight", "Case Study", "Industry News", "Press Release"];

interface FormState {
  title: string;
  description: string;
  author: string;
  date: string;
  category: string;
  pdfUrl: string;
  pdfName: string;
  coverUrl: string;
}

const emptyForm = (): FormState => ({
  title: "",
  description: "",
  author: "",
  date: new Date().toISOString().slice(0, 10),
  category: categories[0],
  pdfUrl: "",
  pdfName: "",
  coverUrl: "",
});

const AdminArticles = () => {
  const { articles, addArticle, updateArticle, deleteArticle } = useAdminStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminArticle | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [busy, setBusy] = useState(false);

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm());
    setOpen(true);
  };

  const openEdit = (a: AdminArticle) => {
    setEditing(a);
    setForm({
      title: a.title,
      description: a.description,
      author: a.author,
      date: a.date,
      category: a.category,
      pdfUrl: a.pdfUrl,
      pdfName: a.pdfName,
      coverUrl: a.coverUrl,
    });
    setOpen(true);
  };

  const handleCover = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) return toast.error("Cover too large (max 25MB)");
    setBusy(true);
    try {
      const url = await fileToDataUrl(file);
      setForm((f) => ({ ...f, coverUrl: url }));
    } finally {
      setBusy(false);
    }
  };

  const handlePdf = async (file: File | undefined) => {
    if (!file) return;
    if (file.type !== "application/pdf") return toast.error("Must be a PDF file");
    if (file.size > 8 * 1024 * 1024) return toast.error("PDF too large (max 8MB)");
    setBusy(true);
    try {
      const url = await fileToDataUrl(file);
      setForm((f) => ({ ...f, pdfUrl: url, pdfName: file.name }));
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      return toast.error("Title and description are required");
    }
    if (!form.pdfUrl) return toast.error("Please upload a PDF");

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      author: form.author.trim() || "SIEN Group",
      date: form.date,
      category: form.category,
      pdfUrl: form.pdfUrl,
      pdfName: form.pdfName,
      coverUrl: form.coverUrl,
    };
    if (editing) {
      updateArticle(editing.id, payload);
      toast.success("Article updated");
    } else {
      addArticle(payload);
      toast.success("Article published");
    }
    setOpen(false);
  };

  return (
    <AdminLayout>
      <div className="px-10 py-12 max-w-6xl">
        <AdminPageHeader
          title="Articles"
          description="Upload PDF articles and publications for the newsletter section."
          action={
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button onClick={openNew}>
                  <Plus className="h-4 w-4 mr-2" />
                  New article
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-heading text-2xl">
                    {editing ? "Edit article" : "New article"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4 mt-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="author">Author</Label>
                      <Input
                        id="author"
                        value={form.author}
                        onChange={(e) => setForm({ ...form, author: e.target.value })}
                        placeholder="SIEN Group"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      rows={3}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Cover image</Label>
                    <label className="flex items-center gap-4 cursor-pointer border border-dashed border-border rounded-md p-3 hover:bg-muted/40 transition-colors">
                      {form.coverUrl ? (
                        <img src={form.coverUrl} alt="" className="h-16 w-24 rounded object-cover" />
                      ) : (
                        <div className="h-16 w-24 rounded bg-muted flex items-center justify-center">
                          <ImagePlus className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                      <div className="text-sm text-muted-foreground">
                        {form.coverUrl ? "Replace cover" : "Click to upload cover"}
                        <div className="text-xs">PNG / JPG, up to 25MB</div>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleCover(e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <Label>PDF file</Label>
                    <label className="flex items-center gap-4 cursor-pointer border border-dashed border-border rounded-md p-3 hover:bg-muted/40 transition-colors">
                      <div className="h-16 w-24 rounded bg-muted flex items-center justify-center">
                        <FileUp className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="text-sm text-muted-foreground min-w-0 flex-1">
                        {form.pdfName ? (
                          <>
                            <div className="text-foreground font-medium truncate">{form.pdfName}</div>
                            <div className="text-xs">Click to replace</div>
                          </>
                        ) : (
                          <>
                            Click to upload PDF
                            <div className="text-xs">PDF only, up to 8MB</div>
                          </>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) => handlePdf(e.target.files?.[0])}
                      />
                    </label>
                  </div>

                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={busy}>
                      {editing ? "Save changes" : "Publish article"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          }
        />

        {articles.length === 0 ? (
          <div className="border border-dashed border-border rounded-lg p-16 text-center">
            <p className="text-muted-foreground">No articles yet. Click “New article” to publish one.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {articles.map((a) => (
              <article
                key={a.id}
                className="bg-card border border-border rounded-lg p-5 flex items-start gap-5"
              >
                {a.coverUrl ? (
                  <img src={a.coverUrl} alt="" className="h-24 w-32 rounded object-cover shrink-0" />
                ) : (
                  <div className="h-24 w-32 rounded bg-muted shrink-0 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {a.category} · {new Date(a.date).toLocaleDateString()}
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mt-1">
                    {a.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{a.description}</p>
                  <div className="text-xs text-muted-foreground mt-2">
                    By {a.author} · {a.pdfName}
                  </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <Button size="sm" variant="outline" onClick={() => openEdit(a)}>
                    <Pencil className="h-3.5 w-3.5 mr-1.5" />
                    Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete this article?</AlertDialogTitle>
                        <AlertDialogDescription>
                          “{a.title}” will be permanently removed.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            deleteArticle(a.id);
                            toast.success("Article deleted");
                          }}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminArticles;
