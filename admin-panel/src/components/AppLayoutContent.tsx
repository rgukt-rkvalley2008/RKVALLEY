"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "./ProtectedRoute";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Portal overview & live activity" },
  "/notices": { title: "Manage Notices", subtitle: "Official circulars & academic updates" },
  "/news": { title: "Manage News", subtitle: "Campus news & priority announcements" },
  "/tenders": { title: "Manage Tenders", subtitle: "Procurement notices & bid schedules" },
  "/faculty-profile": { title: "Faculty Profiles", subtitle: "Directory & account settings" },
};

export default function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, role, loading } = useAuth();

  const isLoginPage = pathname === "/login";
  const pageMeta = PAGE_TITLES[pathname] || { title: "RGUKT Admin", subtitle: "Portal management" };

  if (isLoginPage) {
    return (
      <ProtectedRoute>
        {children}
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen w-full bg-slate-200">
        <AdminSidebar />
        <div className="flex-1 flex flex-col ml-64 min-h-screen">
          <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md px-8 py-3 border-b border-slate-200/80 flex justify-between items-center gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-1.5 h-6 rounded-full bg-red-700 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 leading-tight truncate">
                  {pageMeta.title}
                </p>
                <p className="text-[11px] text-slate-400 leading-tight truncate">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-semibold text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
              <Link
                href="/faculty-profile"
                title="View and edit profile"
                className="flex items-center gap-3 hover:bg-slate-100/80 pl-3 pr-1.5 py-1 rounded-full border border-slate-200/70 transition-colors group"
              >
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-red-700 leading-tight transition-colors">
                    {loading ? "..." : user ? user.email : "Guest"}
                  </span>
                  <span className="text-[11px] text-slate-400 leading-tight capitalize">
                    {loading ? "..." : role || "Unknown Role"}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-800 to-red-600 text-white flex items-center justify-center font-bold text-xs shadow-inner ring-2 ring-white group-hover:scale-105 transition-transform">
                  {user?.email?.charAt(0).toUpperCase() || "U"}
                </div>
              </Link>
            </div>
          </header>
          <main className="p-8 flex-1 bg-transparent animate-slide-up">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
