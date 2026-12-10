import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileCheck2, FilePenLine, Files } from "lucide-react";
import { listAdminImpacts } from "../../services/impactService";
import type { Impact } from "../../types/impact";

const AdminDashboard = () => {
  const [impacts, setImpacts] = useState<Impact[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    listAdminImpacts()
      .then(setImpacts)
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load impacts."));
  }, []);

  const published = impacts.filter((impact) => impact.status === "published").length;
  const drafts = impacts.length - published;

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#07549A]">Dashboard</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#063B70]">Impact overview</h1>
        </div>
        <Link to="/admin/impacts/new" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#063B70] px-5 text-sm font-bold text-white hover:bg-[#07549A]">
          Create New Impact
        </Link>
      </div>

      {error && <p className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Files />} label="Total impacts" value={impacts.length} />
        <StatCard icon={<FileCheck2 />} label="Published" value={published} />
        <StatCard icon={<FilePenLine />} label="Drafts" value={drafts} />
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <h2 className="font-extrabold text-[#063B70]">Recently updated</h2>
          <Link to="/admin/impacts" className="inline-flex items-center gap-1 text-sm font-bold text-[#07549A]">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        {impacts.length === 0 ? (
          <p className="px-6 py-10 text-sm text-slate-500">No impact stories have been created yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {impacts.slice(0, 5).map((impact) => (
              <Link key={impact.id} to={`/admin/impacts/${impact.id}/edit`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 sm:px-6">
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-800">{impact.title}</p>
                  <p className="mt-1 text-xs text-slate-500">Updated {new Date(impact.updated_at).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={impact.status} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <div className="flex items-center justify-between text-[#07549A]">
      {icon}
      <span className="text-3xl font-extrabold text-[#063B70]">{value}</span>
    </div>
    <p className="mt-3 text-sm font-bold text-slate-600">{label}</p>
  </div>
);

export const StatusBadge = ({ status }: { status: "draft" | "published" }) => (
  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${status === "published" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
    {status === "published" ? "Published" : "Draft"}
  </span>
);

export default AdminDashboard;
