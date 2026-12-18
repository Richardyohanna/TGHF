import { supabase } from "./supabase";

export type AdminAuthorizationStatus =
  | "missing-session"
  | "authorized"
  | "not-admin"
  | "query-error";

function devAuthLog(event: string, detail?: Record<string, unknown>) {
  if (import.meta.env.DEV) {
    console.info(`[TGHF admin auth] ${event}`, detail ?? {});
  }
}

export const signIn = async (email: string, password: string) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  const result = await supabase.auth.signInWithPassword({ email, password });
  if (result.error) {
    devAuthLog("authentication-failed");
  } else {
    devAuthLog("authentication-succeeded");
  }
  return result;
};

export const signOut = async () => {
  if (!supabase) return;
  await supabase.auth.signOut();
};

export const resetPassword = async (email: string) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/admin/login`,
  });
};

export const getAdminAuthorization = async (): Promise<AdminAuthorizationStatus> => {
  if (!supabase) {
    devAuthLog("query-error", { reason: "Supabase is not configured" });
    return "query-error";
  }

  devAuthLog("restoring-session");
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) {
    devAuthLog("missing-session");
    return "missing-session";
  }

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", session.user.id)
    .maybeSingle();

  if (error) {
    devAuthLog("admin-query-rls-error", { code: error.code });
    return "query-error";
  }
  if (!data) {
    devAuthLog("admin-uuid-not-found");
    return "not-admin";
  }

  devAuthLog("admin-authorized");
  return "authorized";
};

export const isAuthorizedAdmin = async () => (
  await getAdminAuthorization()
) === "authorized";

export const subscribeToAdminAuth = (callback: (event: string) => void) => {
  if (!supabase) return () => undefined;
  const { data } = supabase.auth.onAuthStateChange((event) => {
    devAuthLog("auth-state-changed", { event });
    callback(event);
  });
  return () => data.subscription.unsubscribe();
};
