import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminAuthorization, resetPassword, signIn, signOut } from "../../services/authService";
import { isSupabaseConfigured } from "../../services/supabase";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    void getAdminAuthorization().then((authorization) => {
      if (active && authorization === "authorized") {
        navigate("/admin", { replace: true });
      }
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  if (!isSupabaseConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
          <h1 className="text-2xl font-extrabold text-[#063B70]">Admin CMS</h1>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Supabase is not configured. Add <code>VITE_SUPABASE_URL</code> and{" "}
            <code>VITE_SUPABASE_ANON_KEY</code> to your environment file.
          </p>
        </div>
      </main>
    );
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const { data, error: signInError } = await signIn(email, password);
    if (signInError) {
      setLoading(false);
      setError(signInError.message);
      return;
    }
    if (!data.session) {
      setLoading(false);
      setError("Authentication completed without a usable session. Please try again.");
      return;
    }

    const authorization = await getAdminAuthorization();
    setLoading(false);
    if (authorization === "authorized") {
      navigate("/admin", { replace: true });
      return;
    }
    if (authorization === "not-admin") {
      await signOut();
      setError("This account is authenticated but is not authorized for the admin dashboard.");
      return;
    }
    if (authorization === "query-error") {
      setError("Your account is authenticated, but administrator access could not be verified. Please try again.");
      return;
    }
    setError("Your session could not be restored. Please try signing in again.");
  };

  const forgotPassword = async () => {
    setError("");
    setNotice("");
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    const { error: resetError } = await resetPassword(email);
    if (resetError) setError(resetError.message);
    else setNotice("Password reset instructions have been sent.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[linear-gradient(135deg,#063B70,#07549A)] px-5 py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#07549A]">TGHF</p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#063B70]">Admin login</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in to manage published impact stories.</p>
        {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        {notice && <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</p>}
        <label className="mt-6 block text-sm font-bold text-slate-700">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A] focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="mt-4 block text-sm font-bold text-slate-700">
          Password
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#07549A] focus:ring-2 focus:ring-blue-100" />
        </label>
        <button type="submit" disabled={loading} className="mt-6 w-full rounded-lg bg-[#063B70] px-5 py-3 text-sm font-bold text-white hover:bg-[#07549A] disabled:opacity-60">
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <button type="button" onClick={forgotPassword} className="mt-4 w-full text-sm font-bold text-[#07549A] hover:underline">
          Reset password
        </button>
      </form>
    </main>
  );
};

export default AdminLogin;
