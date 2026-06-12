import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface AdminProject {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  extraImages?: string[];
  category: string;
  location?: string;
  createdAt: string;
}

export interface AdminArticle {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
  pdfName: string;
  coverUrl: string;
  author: string;
  date: string;
  category: string;
  createdAt: string;
}

export interface AdminInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: "new" | "read" | "archived";
  createdAt: string;
}

interface AdminStoreContextValue {
  projects: AdminProject[];
  articles: AdminArticle[];
  inquiries: AdminInquiry[];
  addProject: (p: Omit<AdminProject, "id" | "createdAt">) => void;
  updateProject: (id: string, p: Omit<AdminProject, "id" | "createdAt">) => void;
  deleteProject: (id: string) => void;
  addArticle: (a: Omit<AdminArticle, "id" | "createdAt">) => void;
  updateArticle: (id: string, a: Omit<AdminArticle, "id" | "createdAt">) => void;
  deleteArticle: (id: string) => void;
  addInquiry: (i: Omit<AdminInquiry, "id" | "createdAt" | "status">) => void;
  setInquiryStatus: (id: string, status: AdminInquiry["status"]) => void;
  deleteInquiry: (id: string) => void;
}

const AdminStoreContext = createContext<AdminStoreContextValue | undefined>(undefined);

const KEYS = {
  projects: "sien_admin_projects",
  articles: "sien_admin_articles",
  inquiries: "sien_admin_inquiries",
};

const sampleInquiries: AdminInquiry[] = [
  {
    id: "inq-1",
    name: "Mary Wanjiku",
    email: "mary.wanjiku@example.com",
    phone: "+254 712 345 678",
    subject: "Healthcare facility design inquiry",
    message: "We are planning a 50-bed hospital in Kisumu and would like to discuss design and project management services.",
    status: "new",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "inq-2",
    name: "David Mwangi",
    email: "d.mwangi@logistics.co.ke",
    subject: "Industrial warehouse — Mombasa",
    message: "Looking for a partner to design and build a 10,000 sqm warehouse facility near the port.",
    status: "read",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AdminStoreProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [articles, setArticles] = useState<AdminArticle[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);

  useEffect(() => {
    setProjects(loadFromStorage<AdminProject[]>(KEYS.projects, []));
    setArticles(loadFromStorage<AdminArticle[]>(KEYS.articles, []));
    setInquiries(loadFromStorage<AdminInquiry[]>(KEYS.inquiries, sampleInquiries));
  }, []);

  useEffect(() => {
    localStorage.setItem(KEYS.projects, JSON.stringify(projects));
  }, [projects]);
  useEffect(() => {
    localStorage.setItem(KEYS.articles, JSON.stringify(articles));
  }, [articles]);
  useEffect(() => {
    localStorage.setItem(KEYS.inquiries, JSON.stringify(inquiries));
  }, [inquiries]);

  const value: AdminStoreContextValue = {
    projects,
    articles,
    inquiries,
    addProject: (p) =>
      setProjects((prev) => [
        { ...p, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
        ...prev,
      ]),
    updateProject: (id, p) =>
      setProjects((prev) => prev.map((x) => (x.id === id ? { ...x, ...p } : x))),
    deleteProject: (id) => setProjects((prev) => prev.filter((x) => x.id !== id)),
    addArticle: (a) =>
      setArticles((prev) => [
        { ...a, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
        ...prev,
      ]),
    updateArticle: (id, a) =>
      setArticles((prev) => prev.map((x) => (x.id === id ? { ...x, ...a } : x))),
    deleteArticle: (id) => setArticles((prev) => prev.filter((x) => x.id !== id)),
    addInquiry: (i) =>
      setInquiries((prev) => [
        { ...i, id: crypto.randomUUID(), status: "new", createdAt: new Date().toISOString() },
        ...prev,
      ]),
    setInquiryStatus: (id, status) =>
      setInquiries((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x))),
    deleteInquiry: (id) => setInquiries((prev) => prev.filter((x) => x.id !== id)),
  };

  return <AdminStoreContext.Provider value={value}>{children}</AdminStoreContext.Provider>;
};

export const useAdminStore = () => {
  const ctx = useContext(AdminStoreContext);
  if (!ctx) throw new Error("useAdminStore must be used inside AdminStoreProvider");
  return ctx;
};

// Helper: read a File as a base64 data URL (for storing images/PDFs in localStorage)
export const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
