import { FormEvent, useState } from "react";
import AdminLayout, { AdminPageHeader } from "@/admin/AdminLayout";
import { useAdminStore, fileToDataUrl, AdminProject } from "@/admin/AdminStore";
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
import { Plus, Pencil, Trash2, ImagePlus } from "lucide-react";
import { toast } from "sonner";

const categories = ["Residential", "Hospitality", "Commercial", "Industrial", "Sports", "Master planning"];

interface FormState {
  title: string;
  description: string;
  category: string;
  location: string;
  imageUrl: string;
  extraImages: string[];
}

const emptyForm: FormState = {
  title: "",
  description: "",
  category: categories[0],
  location: "",
  imageUrl: "",
  extraImages: [],
};

const AdminProjects = () => {
  const { projects, addProject, updateProject, deleteProject } = useAdminStore();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProject | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (p: AdminProject) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description,
      category: p.category,
      location: p.location || "",
      imageUrl: p.imageUrl,
      extraImages: p.extraImages || [],
    });
    setOpen(true);
  };

  const handleImage = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      toast.error("Image too large (max 25MB)");
      return;
    }
    setUploading(true);
    try {
      const url = await fileToDataUrl(file);
      setForm((f) => ({ ...f, imageUrl: url }));
    } finally {
      setUploading(false);
    }
  };

  const handleExtraImages = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        if (file.size > 25 * 1024 * 1024) {
          toast.error(`${file.name} too large (max 25MB)`);
          continue;
        }
        urls.push(await fileToDataUrl(file));
      }
      setForm((f) => ({ ...f, extraImages: [...f.extraImages, ...urls] }));
    } finally {
      setUploading(false);
    }
  };

  const removeExtraImage = (idx: number) => {
    setForm((f) => ({ ...f, extraImages: f.extraImages.filter((_, i) => i !== idx) }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Title and description are required");
      return;
    }
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      location: form.location.trim() || undefined,
      imageUrl: form.imageUrl,
      extraImages: form.extraImages,
    };
    if (editing) {
      updateProject(editing.id, payload);
      toast.success("Project updated");
    } else {
      addProject(payload);
      toast.success("Project added");
    }
    setOpen(false);
  };

  return (
    <AdminLayout>
      <div className="px-10 py-12 max-w-6xl">
        <AdminPageHeader
          title="Projects"
          description="Add and manage projects shown in your portfolio."
          action={
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button onClick={openNew}>
                  <Plus className="h-4 w-4 mr-2" />
                  New project
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl">
                <DialogHeader>
                  <DialogTitle className="font-heading text-2xl">
                    {editing ? "Edit project" : "New project"}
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
                      <Label htmlFor="category">Sector</Label>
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
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        placeholder="Nairobi, Kenya"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Main image</Label>
                    <label className="flex items-center gap-4 cursor-pointer border border-dashed border-border rounded-md p-3 hover:bg-muted/40 transition-colors">
                      {form.imageUrl ? (
                        <img
                          src={form.imageUrl}
                          alt=""
                          className="h-16 w-24 rounded object-cover"
                        />
                      ) : (
                        <div className="h-16 w-24 rounded bg-muted flex items-center justify-center">
                          <ImagePlus className="h-5 w-5 text-muted-foreground" />
                        </div>
                      )}
                      <div className="text-sm text-muted-foreground">
                        {form.imageUrl ? "Replace image" : "Click to upload image"}
                        <div className="text-xs">PNG / JPG, up to 25MB</div>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImage(e.target.files?.[0])}
                      />
                    </label>
                  </div>
                  <div className="space-y-2">
                    <Label>Additional images (optional)</Label>
                    <div className="grid grid-cols-4 gap-2">
                      {form.extraImages.map((url, i) => (
                        <div key={i} className="relative group aspect-square">
                          <img src={url} alt="" className="w-full h-full object-cover rounded" />
                          <button
                            type="button"
                            onClick={() => removeExtraImage(i)}
                            className="absolute top-1 right-1 h-6 w-6 rounded-full bg-background/90 border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Remove image"
                          >
                            <Trash2 className="h-3 w-3 text-destructive" />
                          </button>
                        </div>
                      ))}
                      <label className="aspect-square cursor-pointer border border-dashed border-border rounded flex items-center justify-center hover:bg-muted/40 transition-colors">
                        <ImagePlus className="h-5 w-5 text-muted-foreground" />
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => handleExtraImages(e.target.files)}
                        />
                      </label>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Shown as a gallery on the project detail page.
                    </p>
                  </div>

                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={uploading}>
                      {editing ? "Save changes" : "Add project"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          }
        />

        {projects.length === 0 ? (
          <div className="border border-dashed border-border rounded-lg p-16 text-center">
            <p className="text-muted-foreground">No projects yet. Click “New project” to add one.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((p) => (
              <article
                key={p.id}
                className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
              >
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.title} className="w-full h-44 object-cover" />
                ) : (
                  <div className="w-full h-44 bg-muted" />
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {p.category}
                    {p.location ? ` · ${p.location}` : ""}
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mt-1">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-3 flex-1">
                    {p.description}
                  </p>
                  <div className="flex items-center gap-2 mt-5 pt-4 border-t border-border">
                    <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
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
                          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently remove “{p.title}”. This cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              deleteProject(p.id);
                              toast.success("Project deleted");
                            }}
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProjects;
