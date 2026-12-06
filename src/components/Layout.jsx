import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "../lib/icons";
import { navItems, student } from "../data/mockData";
import { useEnrollment } from "../hooks/useEnrollment";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { student: st, demoUsers, activeUser, switchUser } = useEnrollment();

  const isActive = (id) => {
    if (id === "enrollment") return location.pathname.startsWith("/enrollment") || location.pathname === "/";
    if (id === "home") return location.pathname === "/home";
    return location.pathname === `/${id}`;
  };

  return (
    <div className="flex h-full min-h-screen bg-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-[#0f2744] text-white shrink-0">
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
              SLU
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide">
                STUDENT <span className="text-amber-400 italic font-normal">portal</span>
              </div>
            </div>
          </div>
          <div className="mt-3 text-[11px] bg-white/10 rounded px-2 py-1 text-center font-medium">
            FIRST SEMESTER, 2026-2027
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto sidebar-scroll py-2">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id === "enrollment" ? "/enrollment" : item.id === "home" ? "/home" : `/${item.id}`}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive(item.id)
                  ? "bg-blue-600 text-white"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon name={item.icon} className="w-4 h-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] font-bold bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 text-[10px] text-white/50 text-center">
          iSLU · Saint Louis University
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-[#0f2744] text-white flex flex-col">
            <div className="px-4 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                  SLU
                </div>
                <span className="text-sm font-semibold">
                  STUDENT <span className="text-amber-400 italic font-normal">portal</span>
                </span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-2">
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-2">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id === "enrollment" ? "/enrollment" : item.id === "home" ? "/home" : `/${item.id}`}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm ${
                    isActive(item.id) ? "bg-blue-600" : "hover:bg-white/10"
                  }`}
                >
                  <Icon name={item.icon} className="w-4 h-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="bg-[#0f2744] text-white px-3 sm:px-6 py-2.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 -ml-1 rounded hover:bg-white/10"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold">
                SLU
              </div>
              <span className="text-sm font-semibold">
                STUDENT <span className="text-amber-400 italic font-normal">portal</span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 text-sm">
            <select
              value={activeUser?.id || "u1"}
              onChange={(e) => switchUser(e.target.value)}
              className="bg-white/10 text-white text-[11px] sm:text-xs rounded-md border border-white/20 px-2 py-1.5 max-w-[140px] sm:max-w-[200px]"
              title="Switch demo student"
            >
              {(demoUsers || []).map((u) => (
                <option key={u.id} value={u.id} className="text-slate-900">
                  {u.name.split(" ").slice(0, 2).join(" ")} · {u.status === "REGULAR" ? "Reg" : "Irr"}
                </option>
              ))}
            </select>
            <div className="w-8 h-8 rounded-full bg-amber-500/90 flex items-center justify-center text-xs font-bold text-slate-900 shrink-0">
              {st.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>
            <div className="hidden sm:block text-right">
              <div className="font-medium text-amber-300 text-xs sm:text-sm leading-tight">
                {st.name}
              </div>
              <div className="text-[11px] text-white/60">
                {st.status} · {st.yearLevel}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto pb-20 lg:pb-6">{children}</main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex z-30 safe-area-pb">
          {[
            { id: "home", label: "Home", icon: "home", to: "/home" },
            { id: "schedule", label: "Schedule", icon: "calendar", to: "/schedule" },
            { id: "enrollment", label: "Enrollment", icon: "book", to: "/enrollment" },
            { id: "grades", label: "Grades", icon: "bar-chart", to: "/grades" },
          ].map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className={`flex-1 flex flex-col items-center justify-center py-2 text-[11px] gap-0.5 ${
                isActive(item.id) ? "text-blue-700 font-semibold" : "text-slate-500"
              }`}
            >
              <Icon name={item.icon} className="w-5 h-5" />
              {item.label}
              {isActive(item.id) && (
                <span className="absolute bottom-0 w-10 h-0.5 bg-amber-400 rounded-full" />
              )}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
