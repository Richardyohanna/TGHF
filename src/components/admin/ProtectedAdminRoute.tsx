import { useEffect, useState, type ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import {
  getAdminAuthorization,
  subscribeToAdminAuth,
  type AdminAuthorizationStatus,
} from "../../services/authService";
import { isSupabaseConfigured } from "../../services/supabase";

const ProtectedAdminRoute = ({ children }: { children?: ReactNode }) => {
  const [status, setStatus] = useState<"loading" | "authorized" | "missing-session" | "not-admin" | "query-error">(
    isSupabaseConfigured ? "loading" : "query-error",
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }
    let active = true;
    const checkAuthorization = async () => {
      setStatus("loading");
      try {
        const result: AdminAuthorizationStatus = await getAdminAuthorization();
        if (active) setStatus(result === "authorized" ? "authorized" : result);
      } catch {
        if (active) setStatus("query-error");
      }
    };

    void checkAuthorization();
    const unsubscribe = subscribeToAdminAuth((event) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "SIGNED_OUT") {
        void checkAuthorization();
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-[#07549A]" />
      </div>
    );
  }
  if (status === "missing-session") return <Navigate to="/admin/login" replace />;
  if (status === "not-admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="text-2xl font-extrabold text-[#063B70]">Access denied</h1>
          <p className="mt-3 text-sm text-slate-600">
            This account is signed in but is not authorized to access the TGHF admin dashboard.
          </p>
        </div>
      </div>
    );
  }
  if (status === "query-error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="text-2xl font-extrabold text-[#063B70]">Administrator access unavailable</h1>
          <p className="mt-3 text-sm text-slate-600">
            Your session is active, but administrator access could not be verified. Please try again.
          </p>
        </div>
      </div>
    );
  }
  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedAdminRoute;
