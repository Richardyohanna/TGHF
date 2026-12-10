import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, LayoutList, LogOut, Plus, ShieldCheck, WalletCards } from "lucide-react";
import { signOut } from "../../services/authService";

const AdminLayout = () => {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-slate-200 bg-[#063B70] text-white lg:min-h-screen lg:border-b-0 lg:border-r lg:border-white/10">
        <div className="flex items-center justify-between px-5 py-5 lg:px-6 lg:py-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
              TGHF
            </p>
            <p className="mt-1 text-lg font-extrabold">Impact Admin</p>
          </div>
          <ShieldCheck className="text-blue-200 lg:hidden" size={22} />
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-3 lg:block lg:space-y-2 lg:px-4">
          <AdminNavLink to="/admin" icon={<BarChart3 size={18} />} label="Overview" end />
          <AdminNavLink to="/admin/impacts" icon={<LayoutList size={18} />} label="Impacts" />
          <AdminNavLink to="/admin/donations" icon={<WalletCards size={18} />} label="Donations" />
          <AdminNavLink to="/admin/impacts/new" icon={<Plus size={18} />} label="Create Impact" />
        </nav>
        <button
          type="button"
          onClick={logout}
          className="mx-3 mb-4 flex w-[calc(100%-1.5rem)] items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-blue-100 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>
      <main className="min-w-0">
        <header className="border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
          <p className="text-sm font-semibold text-slate-500">The George Hopenest Foundation</p>
        </header>
        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const AdminNavLink = ({
  to,
  icon,
  label,
  end = false,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  end?: boolean;
}) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition-colors ${
        isActive ? "bg-white text-[#063B70]" : "text-blue-100 hover:bg-white/10 hover:text-white"
      }`
    }
  >
    {icon}
    {label}
  </NavLink>
);

export default AdminLayout;
