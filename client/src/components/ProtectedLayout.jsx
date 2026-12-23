import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
export default function ProtectedLayout() {
  const { user, logout } = useFinance();
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  if (!localStorage.getItem("fintrack_token"))
    return <Navigate to="/login" replace state={{ from: location }} />;
  return (
    <div className="min-h-screen flex">
      <div
        className={`${menu ? "block" : "hidden"} md:block fixed md:static z-40`}
      >
        <Sidebar onNavigate={() => setMenu(false)} onLogout={logout} />
      </div>
      {menu && (
        <div
          onClick={() => setMenu(false)}
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
        />
      )}
      <div className="min-w-0 flex-1">
        <Topbar user={user} onMenu={() => setMenu(!menu)} />
        <main className="p-5 md:p-8 max-w-[1500px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
