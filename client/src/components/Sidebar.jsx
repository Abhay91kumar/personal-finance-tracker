import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  UserRound,
  ChartNoAxesCombined,
  LogOut,
  Coins,
} from "lucide-react";
const links = [
  ["/", "Overview", LayoutDashboard],
  ["/transactions", "Transactions", ArrowLeftRight],
  ["/budgets", "Budgets", Wallet],
  ["/analytics", "Analytics", ChartNoAxesCombined],
  ["/profile", "My profile", UserRound],
];
export default function Sidebar({ onNavigate, onLogout }) {
  return (
    <aside className="w-64 shrink-0 bg-[#171c2e] text-white min-h-screen p-5 flex flex-col">
      <div className="flex items-center gap-3 px-2 py-4 mb-8">
        <div className="bg-brand rounded-xl p-2">
          <Coins size={22} />
        </div>
        <div>
          <div className="font-bold text-lg">FinTrack</div>
          <div className="text-xs text-slate-400">Personal finance</div>
        </div>
      </div>
      <p className="text-[10px] tracking-[.18em] text-slate-500 font-bold px-3 mb-3">
        WORKSPACE
      </p>
      <nav className="space-y-1">
        {links.map(([to, label, Icon]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto">
        <div className="rounded-2xl bg-[#222940] p-4 mb-4">
          <p className="text-sm font-semibold">Stay on track</p>
          <p className="text-xs text-slate-400 mt-1">
            Small steps make a big difference.
          </p>
        </div>
        <button onClick={onLogout} className="sidebar-link w-full">
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
