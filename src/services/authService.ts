import { supabase } from "./supabase";

export const signIn = async (email: string, password: string) => {
  if (!supabase) throw new Error("Supabase is not configured.");
  return supabase.auth.signInWithPassword({ email, password });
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

export const isAuthorizedAdmin = async () => {
  if (!supabase) return false;
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return false;

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", session.user.id)
    .maybeSingle();

  return !error && Boolean(data);
};
