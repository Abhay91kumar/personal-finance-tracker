import { Bell, Menu, Search } from "lucide-react";
export default function Topbar({ user, onMenu }) {
  return (
    <header className="h-[76px] bg-white border-b border-slate-100 flex items-center justify-between px-5 md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          className="md:hidden p-2 rounded-lg bg-slate-100"
        >
          <Menu size={19} />
        </button>
        <div className="hidden sm:flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 w-64">
          <Search size={17} className="text-slate-400" />
          <input
            className="bg-transparent outline-none text-sm w-full"
            placeholder="Search transactions..."
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500">
          <Bell size={19} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-violet-100 text-violet-700 grid place-items-center font-bold">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">{user?.name || "User"}</p>
            <p className="text-xs text-slate-400">Personal account</p>
          </div>
        </div>
      </div>
    </header>
  );
}
