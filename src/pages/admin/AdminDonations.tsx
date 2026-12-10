import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";

type Donation = {
  id: string;
  tx_ref: string;
  donor_name: string | null;
  donor_email: string | null;
  amount: number;
  currency: "NGN" | "USD";
  is_anonymous: boolean;
  payment_status: "pending" | "successful" | "failed";
  created_at: string;
  paid_at: string | null;
};

const AdminDonations = () => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [error, setError] = useState(supabase ? "" : "Supabase is not configured.");
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) {
      return;
    }
    supabase
      .from("donations")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error: loadError }) => {
        if (loadError) setError(loadError.message);
        else setDonations((data ?? []) as Donation[]);
        setLoading(false);
      });
  }, []);

  const successful = donations.filter((donation) => donation.payment_status === "successful");
  const ngnTotal = successful
    .filter((donation) => donation.currency === "NGN")
    .reduce((total, donation) => total + Number(donation.amount), 0);
  const usdTotal = successful
    .filter((donation) => donation.currency === "USD")
    .reduce((total, donation) => total + Number(donation.amount), 0);

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#07549A]">Payments</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#063B70]">Donation overview</h1>
      {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      {loading ? (
        <p className="mt-8 text-sm text-slate-500">Loading donations...</p>
      ) : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <TotalCard label="Successful donations" value={String(successful.length)} />
            <TotalCard label="Successful NGN" value={`₦${ngnTotal.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`} />
            <TotalCard label="Successful USD" value={`$${usdTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {donations.length === 0 ? (
              <p className="px-6 py-10 text-sm text-slate-500">No donations have been recorded.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {donations.map((donation) => (
                  <article key={donation.id} className="grid gap-3 px-5 py-5 sm:px-6 md:grid-cols-[1fr_180px_150px] md:items-center">
                    <div className="min-w-0">
                      <p className="font-extrabold text-slate-800">
                        {donation.is_anonymous ? "Anonymous donor" : donation.donor_name || "Unnamed donor"}
                      </p>
                      <p className="mt-1 truncate text-sm text-slate-500">
                        {donation.is_anonymous ? "Email hidden" : donation.donor_email || "No email"}
                      </p>
                      <p className="mt-1 break-all text-xs text-slate-400">{donation.tx_ref}</p>
                    </div>
                    <div>
                      <p className="font-bold text-[#063B70]">
                        {donation.currency === "NGN" ? "₦" : "$"}
                        {Number(donation.amount).toLocaleString(donation.currency === "NGN" ? "en-NG" : "en-US", {
                          minimumFractionDigits: donation.currency === "USD" ? 2 : 0,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{donation.currency}</p>
                    </div>
                    <div>
                      <Status status={donation.payment_status} />
                      <p className="mt-2 text-xs text-slate-500">
                        {new Date(donation.paid_at ?? donation.created_at).toLocaleString()}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const TotalCard = ({ label, value }: { label: string; value: string }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <p className="text-sm font-bold text-slate-500">{label}</p>
    <p className="mt-3 text-2xl font-extrabold text-[#063B70]">{value}</p>
  </div>
);

const Status = ({ status }: { status: "pending" | "successful" | "failed" }) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
    status === "successful"
      ? "bg-emerald-50 text-emerald-700"
      : status === "failed"
        ? "bg-red-50 text-red-700"
        : "bg-amber-50 text-amber-700"
  }`}>
    {status[0].toUpperCase() + status.slice(1)}
  </span>
);

export default AdminDonations;
