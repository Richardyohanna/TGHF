import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ImpactForm from "../../components/admin/ImpactForm";
import { notifyImpactStatus, saveImpact } from "../../services/impactService";
import type { ImpactInput } from "../../types/impact";

const CreateImpact = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (input: ImpactInput) => {
    setSubmitting(true);
    setError("");
    try {
      const impact = await saveImpact(input);
      if (impact.status === "published") await notifyImpactStatus("published", impact);
      navigate("/admin/impacts");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to create impact.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-[#063B70]">Create Impact</h1>
      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <div className="mt-8"><ImpactForm onSubmit={submit} submitting={submitting} /></div>
    </div>
  );
};

export default CreateImpact;
