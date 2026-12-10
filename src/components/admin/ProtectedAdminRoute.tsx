import { useEffect, useState, type ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAuthorizedAdmin } from "../../services/authService";
import { isSupabaseConfigured } from "../../services/supabase";

const ProtectedAdminRoute = ({ children }: { children?: ReactNode }) => {
  const [status, setStatus] = useState<"loading" | "authorized" | "unauthorized">(
    isSupabaseConfigured ? "loading" : "unauthorized",
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }
    isAuthorizedAdmin()
      .then((authorized) => setStatus(authorized ? "authorized" : "unauthorized"))
      .catch(() => setStatus("unauthorized"));
  }, []);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-[#07549A]" />
      </div>
    );
  }
  if (status === "unauthorized") return <Navigate to="/admin/login" replace />;
  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedAdminRoute;
