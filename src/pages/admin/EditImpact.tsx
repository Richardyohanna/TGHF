import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ImpactForm from "../../components/admin/ImpactForm";
import { getAdminImpact, notifyImpactStatus, saveImpact } from "../../services/impactService";
import type { Impact, ImpactInput } from "../../types/impact";

const EditImpact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [impact, setImpact] = useState<Impact | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    getAdminImpact(id)
      .then(setImpact)
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load impact."))
      .finally(() => setLoading(false));
  }, [id]);

  const submit = async (input: ImpactInput) => {
    if (!impact) return;
    setSubmitting(true);
    setError("");
    try {
      const previousStatus = impact.status;
      const saved = await saveImpact(input, impact.id);
      if (previousStatus !== "published" && saved.status === "published") await notifyImpactStatus("published", saved);
      else if (previousStatus === "published" && saved.status === "draft") await notifyImpactStatus("unpublished", saved);
      else if (previousStatus === "published" && saved.status === "published") await notifyImpactStatus("updated", saved);
      navigate("/admin/impacts");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save impact.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading impact...</p>;
  if (!impact) return <p className="text-sm text-red-700">Impact not found.</p>;

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-[#063B70]">Edit Impact</h1>
      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="mt-8"><ImpactForm impact={impact} onSubmit={submit} submitting={submitting} /></div>
    </div>
  );
};

export default EditImpact;
