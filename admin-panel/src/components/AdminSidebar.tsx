"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { 
  LayoutDashboard, 
  FileText, 
  Newspaper, 
  Briefcase, 
  Users, 
  Settings, 
  LogOut 
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const { role, logout } = useAuth();

  const links = [];
  if (role === "admin") {
    links.push(
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
      { name: "Manage Notices", href: "/notices", icon: FileText },
      { name: "Manage News", href: "/news", icon: Newspaper },
      { name: "Manage Tenders", href: "/tenders", icon: Briefcase },
      { name: "Faculty Profiles", href: "/faculty-profile", icon: Users },
      { name: "Settings", href: "#", icon: Settings }
    );
  } else if (role === "faculty") {
    links.push({ name: "My Profile", href: "/faculty-profile", icon: Users });
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-slate-800 border-r border-slate-700/70 z-50 flex flex-col shadow-xl">
      <div className="p-6 border-b border-slate-700/70 flex items-center gap-3 bg-slate-800/80">
        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-red-950/30">
          R
        </div>
        <div>
          <h2 className="font-bold text-lg text-white leading-tight">RGUKT Admin</h2>
          <p className="text-xs text-slate-400 font-medium">Portal Management</p>
        </div>
      </div>
      
      <nav className="p-4 flex-1 space-y-1.5 overflow-y-auto">
        {links.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive 
                  ? "bg-red-600 text-white shadow-md shadow-red-950/30" 
                  : "text-slate-300 hover:bg-slate-700/70 hover:text-white"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700/70 bg-slate-800/80">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-700/70 rounded-xl w-full transition-colors"
        >
          <LogOut className="w-4 h-4 text-slate-400" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
