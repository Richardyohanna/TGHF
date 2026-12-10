import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { deleteImpact, listAdminImpacts } from "../../services/impactService";
import type { Impact } from "../../types/impact";
import { StatusBadge } from "./AdminDashboard";

const AdminImpacts = () => {
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = async () => {
    try {
      setImpacts(await listAdminImpacts());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load impacts.");
    }
  };

  useEffect(() => {
    listAdminImpacts()
      .then(setImpacts)
      .catch((loadError) =>
        setError(loadError instanceof Error ? loadError.message : "Unable to load impacts."),
      );
  }, []);

  const visible = impacts.filter((impact) => {
    const matchesSearch =
      !search.trim() ||
      impact.title.toLowerCase().includes(search.toLowerCase()) ||
      impact.category?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || impact.status === filter;
    return matchesSearch && matchesFilter;
  });

  const confirmDelete = async (impact: Impact) => {
    if (!window.confirm(`Permanently delete "${impact.title}" and its images?`)) return;
    setDeleting(impact.id);
    setError("");
    try {
      await deleteImpact(impact);
      await load();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete impact.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#07549A]">Content</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#063B70]">Impacts</h1>
        </div>
        <Link to="/admin/impacts/new" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#063B70] px-5 text-sm font-bold text-white hover:bg-[#07549A]">
          <Plus size={18} /> Create New Impact
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search impact title or category" className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 outline-none focus:border-[#07549A]" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 outline-none focus:border-[#07549A]">
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {visible.length === 0 ? (
          <p className="px-6 py-10 text-sm text-slate-500">No impact stories match this view.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {visible.map((impact) => (
              <article key={impact.id} className="grid gap-4 px-5 py-5 sm:px-6 md:grid-cols-[88px_1fr_auto] md:items-center">
                <div className="h-16 w-24 overflow-hidden rounded-lg bg-slate-100">
                  {impact.featured_image ? <img src={impact.featured_image} alt="" className="h-full w-full object-cover" /> : null}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-extrabold text-slate-800">{impact.title}</h2>
                    <StatusBadge status={impact.status} />
                  </div>
                  <p className="mt-1 line-clamp-1 text-sm text-slate-500">{impact.excerpt || "No description"}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    {impact.category || "Uncategorized"} · Created {new Date(impact.created_at).toLocaleDateString()} · Updated {new Date(impact.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/admin/impacts/${impact.id}/edit`} className="flex h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-bold text-[#07549A] hover:bg-slate-50">
                    <Edit3 size={16} /> Edit
                  </Link>
                  <button type="button" disabled={deleting === impact.id} onClick={() => confirmDelete(impact)} className="flex h-10 items-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-bold text-red-700 hover:bg-red-50 disabled:opacity-50">
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminImpacts;
