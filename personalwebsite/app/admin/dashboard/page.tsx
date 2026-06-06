"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CiEdit, CiTrash } from "react-icons/ci";
import { CATEGORIES, defaultProjects, type Project } from "@/lib/projectsStore";
import Image from "next/image";

type FormState = {
  title: string;
  cat: string;
  desc: string;
  stack: string[];
  url: string;
  github: string;
  featured: boolean;
  mediaUrl: string;
  mediaType: "image" | "none";
};

const emptyForm: FormState = {
  title: "",
  cat: "Classification",
  desc: "",
  stack: [],
  url: "",
  github: "",
  featured: false,
  mediaUrl: "",
  mediaType: "none",
};

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<"all" | "add">("all");
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [tagInput, setTagInput] = useState("");

  const editing = useMemo(
    () => projects.find((p) => p.id === editingId),
    [projects, editingId]
  );

  // Load the persisted list from the server so the dashboard reflects what's
  // actually on disk (not the build-time bundled copy).
  useEffect(() => {
    let active = true;
    fetch("/api/projects")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) setProjects(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  // Optimistically update the UI, then write the whole list to the server.
  async function persist(next: Project[]) {
    const previous = projects;
    setProjects(next);
    try {
      const res = await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error("save failed");
    } catch {
      setProjects(previous); // roll back so the UI matches what's saved
      showToast("Couldn't save — changes reverted");
    }
  }

  function startEdit(p: Project) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      cat: p.cat,
      desc: p.desc,
      stack: [...p.stack],
      url: p.url ?? "",
      github: p.github ?? "",
      featured: !!p.featured,
      mediaUrl: p.mediaUrl ?? "",
      mediaType: p.mediaType ?? "none",
    });
    setTab("add");
  }

  function resetForm() {
    setForm(emptyForm);
    setTagInput("");
    setEditingId(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.desc.trim()) return;
    if (editingId) {
      const next = projects.map((p) =>
        p.id === editingId
          ? {
              ...p,
              title: form.title,
              cat: form.cat,
              desc: form.desc,
              stack: form.stack,
              url: form.url || undefined,
              github: form.github || undefined,
              featured: form.featured,
              mediaUrl: form.mediaUrl || undefined,
              mediaType: form.mediaType !== "none" ? form.mediaType : undefined,
            }
          : p
      );
      persist(next);
      showToast("Project updated ✦");
    } else {
      const newProject: Project = {
        id: crypto.randomUUID(),
        title: form.title,
        cat: form.cat,
        desc: form.desc,
        stack: form.stack,
        url: form.url || undefined,
        github: form.github || undefined,
        featured: form.featured,
        mediaUrl: form.mediaUrl || undefined,
        mediaType: form.mediaType !== "none" ? form.mediaType : undefined,
      };
      persist([newProject, ...projects]);
      showToast("Project added ✦");
    }
    resetForm();
    setTab("all");
  }

  function handleDelete(id: string) {
    persist(projects.filter((p) => p.id !== id));
    setConfirmDelete(null);
    showToast("Project deleted");
  }

  function addTag() {
    const t = tagInput.trim();
    if (!t || form.stack.includes(t)) return;
    setForm({ ...form, stack: [...form.stack, t] });
    setTagInput("");
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast("Invalid file type. Only images are allowed.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast("File too large (max 2MB)");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setForm({
        ...form,
        mediaUrl: dataUrl,
        mediaType: "image",
      });
    };
    reader.readAsDataURL(file);
  };

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  function handleDownloadJson() {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(projects, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "projects.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    showToast("Downloaded projects.json");
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 grid grid-cols-3 items-center">
          <Link href="/" className="font-display text-xl font-bold">
            OM<span className="text-primary">.</span>
          </Link>
          <p className="font-mono-label text-muted-foreground text-center">
            Admin Panel
          </p>
          <div className="flex justify-end">
            <button
              onClick={logout}
              className="text-sm px-4 py-2 rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        {/* Tabs */}
        <div className="flex gap-2 border-b border-border mb-10 items-center">
          <div className="flex gap-2">
            {(
              [
                ["all", "All Projects"],
                ["add", editingId ? "Edit Project" : "Add New Project"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => {
                  if (k === "add" && tab === "all") resetForm();
                  setTab(k);
                }}
                className={`px-5 py-3 font-mono-label transition-colors ${
                  tab === k
                    ? "text-primary border-b-2 border-primary -mb-px"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex-1"></div>
          <button
            onClick={handleDownloadJson}
            className="px-4 py-2 font-mono-label text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors rounded-md border border-primary/20"
          >
            Download JSON
          </button>
        </div>

        {tab === "all" && (
          <div className="grid gap-4">
            {projects.length === 0 && (
              <p className="text-muted-foreground">
                No projects yet. Add your first one.
              </p>
            )}
            {projects.map((p) => (
              <div
                key={p.id}
                className="p-5 rounded-xl bg-surface border border-border flex flex-col md:flex-row md:items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono-label text-primary">
                      {p.cat}
                    </span>
                    {p.featured && (
                      <span className="font-mono-label text-primary">★</span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold truncate">
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {p.stack.join(" · ")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => startEdit(p)}
                    className="h-9 w-9 grid place-items-center rounded-md border border-border hover:border-primary hover:text-primary transition-colors"
                    aria-label="Edit"
                    title="Edit"
                  >
                    <CiEdit className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(p.id)}
                    className="h-9 w-9 grid place-items-center rounded-md border border-border hover:border-destructive hover:text-destructive transition-colors"
                    aria-label="Delete"
                    title="Delete"
                  >
                    <CiTrash className="h-5 w-5 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "add" && (
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl p-8 rounded-2xl bg-surface border border-border space-y-6"
          >
            <div>
              <label className="font-mono-label text-muted-foreground">
                Project Title
              </label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="font-mono-label text-muted-foreground">
                Category
              </label>
              <select
                value={form.cat}
                onChange={(e) => setForm({ ...form, cat: e.target.value })}
                className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} className="bg-background">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-mono-label text-muted-foreground flex justify-between">
                <span>Short Description</span>
                <span
                  className={form.desc.length > 120 ? "text-destructive" : ""}
                >
                  {form.desc.length}/120
                </span>
              </label>
              <textarea
                required
                maxLength={120}
                rows={3}
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none resize-none transition-colors"
              />
            </div>

            <div>
              <label className="font-mono-label text-muted-foreground">
                Tech Stack
              </label>
              <div className="flex flex-wrap gap-2 mt-2 mb-2">
                {form.stack.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 font-mono text-xs px-2 py-1 rounded-md bg-background border border-border"
                  >
                    {t}
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          stack: form.stack.filter((x) => x !== t),
                        })
                      }
                      className="text-muted-foreground hover:text-destructive"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Type and press Enter"
                className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="font-mono-label text-muted-foreground">
                  Project URL
                </label>
                <input
                  type="url"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none transition-colors"
                />
              </div>
              <div>
                <label className="font-mono-label text-muted-foreground">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={form.github}
                  onChange={(e) => setForm({ ...form, github: e.target.value })}
                  className="block w-full bg-transparent py-2 border-b border-border focus:border-primary outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="font-mono-label text-muted-foreground">
                Image Upload (Max 2MB)
              </label>
              <div className="mt-2 flex items-center gap-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30 transition-colors"
                />
                {form.mediaUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, mediaUrl: "", mediaType: "none" })
                    }
                    className="text-sm text-destructive hover:underline"
                  >
                    Clear Image
                  </button>
                )}
              </div>
              {form.mediaUrl && (
                <div className="mt-4">
                  {form.mediaType === "image" ? (
                    <Image
                      width={100}
                      height={100}
                      src={form.mediaUrl}
                      alt="Preview"
                      className="h-32 object-cover rounded-md border border-border"
                    />
                  ) : null}
                </div>
              )}
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--color-primary)]"
              />
              <span className="text-sm">
                Featured (appears first on the portfolio)
              </span>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-6 h-12 rounded-md bg-primary text-primary-foreground font-medium glow-green hover:scale-[1.02] transition-transform"
              >
                {editingId ? "Save Changes →" : "Add Project →"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setTab("all");
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        )}
      </section>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm grid place-items-center px-6"
            onClick={() => setConfirmDelete(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md p-6 rounded-2xl bg-surface border border-border"
            >
              <h3 className="font-display text-xl font-bold">
                Delete project?
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                This will permanently remove it from your portfolio.
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setConfirmDelete(null)}
                  className="px-4 h-10 rounded-md border border-border hover:border-foreground"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(confirmDelete)}
                  className="px-4 h-10 rounded-md bg-destructive text-destructive-foreground"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 px-5 py-3 rounded-md bg-primary text-primary-foreground font-mono-label glow-green z-50"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {editing && tab === "add" && <span className="hidden">{editing.id}</span>}
    </main>
  );
}
