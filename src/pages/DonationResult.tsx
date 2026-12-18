import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, CircleAlert, Clock3 } from "lucide-react";
import { supabase } from "../services/supabase";

type ResultState = "loading" | "successful" | "failed" | "pending";
type ReceiptStatus = "pending" | "sent" | "failed";

const DonationResult = () => {
  const [params] = useSearchParams();
  const [state, setState] = useState<ResultState>("loading");
  const [amount, setAmount] = useState<number | null>(null);
  const [currency, setCurrency] = useState("");
  const [receiptStatus, setReceiptStatus] = useState<ReceiptStatus>("pending");
  const txRef = params.get("tx_ref") ?? "";
  const transactionId = params.get("transaction_id") ?? "";
  const redirectStatus = params.get("status");

  useEffect(() => {
    let active = true;
    const verify = async () => {
      if (redirectStatus === "failed" || redirectStatus === "cancelled") {
        if (active) setState("failed");
        return;
      }
      if (!supabase || !txRef || !transactionId) {
        if (active) setState("failed");
        return;
      }
      try {
        const { data, error } = await supabase.functions.invoke("verify-donation", {
          body: { txRef, transactionId },
        });
        if (!active) return;
        if (error) {
          setState("pending");
          return;
        }
        const result = data as {
          status?: string;
          amount?: number;
          currency?: string;
          emailStatuses?: { donor?: ReceiptStatus };
        } | null;
        setAmount(typeof result?.amount === "number" ? result.amount : null);
        setCurrency(result?.currency ?? "");
        setReceiptStatus(result?.emailStatuses?.donor ?? "pending");
        setState(result?.status === "successful" ? "successful" : result?.status === "failed" ? "failed" : "pending");
      } catch {
        if (active) setState("pending");
      }
    };
    void verify();
    return () => {
      active = false;
    };
  }, [redirectStatus, transactionId, txRef]);

  const content = {
    loading: {
      icon: <Clock3 size={42} />,
      title: "Verifying your donation",
      text: "Please wait while we confirm your payment with Flutterwave.",
      tone: "text-primary-blue",
    },
    successful: {
      icon: <CheckCircle2 size={42} />,
      title: "Thank you for your support",
      text: "Your donation has been successfully verified and received.",
      tone: "text-emerald-700",
    },
    pending: {
      icon: <Clock3 size={42} />,
      title: "Payment verification is in progress",
      text: "Your payment is still being processed. Please check again shortly; we will update the record automatically.",
      tone: "text-amber-700",
    },
    failed: {
      icon: <CircleAlert size={42} />,
      title: "Payment not completed",
      text: "The transaction was cancelled or failed. No successful donation is recorded.",
      tone: "text-red-700",
    },
  }[state];

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-5 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:p-10">
        <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 ${content.tone}`}>
          {content.icon}
        </div>
        <h1 className="mt-5 text-3xl font-extrabold text-[#063B70]">{content.title}</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{content.text}</p>
        {state === "successful" && amount !== null && (
          <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 px-5 py-4">
            <p className="text-sm text-slate-600">Confirmed donation</p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-800">
              {currency === "NGN" ? "₦" : "$"}{amount.toLocaleString(undefined, { minimumFractionDigits: currency === "USD" ? 2 : 0, maximumFractionDigits: 2 })}
            </p>
          </div>
        )}
        {state === "successful" && receiptStatus !== "sent" && (
          <p role="status" className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {receiptStatus === "pending"
              ? "Your donation is confirmed. Receipt email delivery is still processing."
              : "Your donation is confirmed, but we could not confirm receipt email delivery. Your donation remains recorded."}
          </p>
        )}
        {txRef && (
          <p className="mt-5 break-all text-xs text-slate-500">
            Transaction reference: <strong className="text-slate-700">{txRef}</strong>
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {(state === "failed" || state === "pending") && (
            <Link to="/" className="min-h-11 rounded-lg bg-[#063B70] px-6 py-3 text-sm font-bold text-white">
              Try Another Donation
            </Link>
          )}
          <Link to="/" className="min-h-11 rounded-lg border border-slate-300 px-6 py-3 text-sm font-bold text-[#07549A]">
            Return to Website
          </Link>
        </div>
      </section>
    </main>
  );
};

export default DonationResult;
