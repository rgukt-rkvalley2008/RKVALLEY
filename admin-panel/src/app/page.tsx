"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { 
  FileText, 
  Briefcase, 
  Newspaper, 
  GraduationCap, 
  Plus, 
  RefreshCw, 
  ArrowUpRight, 
  Calendar
} from "lucide-react";
import { fetchNotices } from "../lib/db/notices";
import { fetchTenders } from "../lib/db/tenders";
import type { Notice, Tender } from "../types";

interface ActivityItem {
  id: string;
  title: string;
  type: "Notice" | "News" | "Tender";
  date: string;
  category: string;
  href: string;
}

export default function AdminDashboard() {
  const [noticesCount, setNoticesCount] = useState<number>(0);
  const [tendersCount, setTendersCount] = useState<number>(0);
  const [newsCount, setNewsCount] = useState<number>(0);
  const [recentItems, setRecentItems] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadDashboardData = useCallback(async (manual = false) => {
    if (manual) setIsRefreshing(true);
    try {
      const [noticesData, tendersData] = await Promise.all([
        fetchNotices().catch(() => [] as Notice[]),
        fetchTenders().catch(() => [] as Tender[])
      ]);

      const academicNotices = noticesData.filter((n) => n.category !== "News");
      const newsItems = noticesData.filter((n) => n.category === "News");
      const activeTenders = tendersData.filter((t) => !t.status || t.status === "Active");

      setNoticesCount(academicNotices.length);
      setNewsCount(newsItems.length);
      setTendersCount(activeTenders.length);

      const combined: ActivityItem[] = [
        ...academicNotices.map((n) => ({
          id: n.id,
          title: n.title,
          type: "Notice" as const,
          date: n.date,
          category: n.category,
          href: "/notices"
        })),
        ...newsItems.map((n) => ({
          id: n.id,
          title: n.title,
          type: "News" as const,
          date: n.date,
          category: "News",
          href: "/news"
        })),
        ...tendersData.map((t) => ({
          id: t.id,
          title: t.title,
          type: "Tender" as const,
          date: t.publishDate || "",
          category: t.category || "Tender",
          href: "/tenders"
        }))
      ];

      combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setRecentItems(combined.slice(0, 5));
      setLastUpdated(new Date());
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setIsLoading(false);
      if (manual) setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();

    const interval = setInterval(() => {
      loadDashboardData();
    }, 4000);

    const handleFocus = () => loadDashboardData();
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
    };
  }, [loadDashboardData]);

  const totalItems = noticesCount + tendersCount + newsCount;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Real-time live synchronization active
            {lastUpdated && (
              <span className="text-slate-400">
                · Last synced {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            )}
          </p>
        </div>

        <button
          onClick={() => loadDashboardData(true)}
          disabled={isRefreshing}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-sm transition-all duration-200 active:scale-95 disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 text-slate-500 ${isRefreshing ? "animate-spin text-red-600" : ""}`} />
          <span>{isRefreshing ? "Syncing..." : "Sync Now"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/notices"
          className="group bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md hover:ring-blue-200 transition-all duration-300 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Total Notices
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
              {isLoading ? "-" : noticesCount}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {noticesCount === 0 ? "No notices added yet" : `${noticesCount} published notice${noticesCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-500 text-white flex items-center justify-center text-2xl shadow-inner shadow-blue-600/30 group-hover:scale-105 transition-transform">
            <FileText className="w-7 h-7" />
          </div>
        </Link>

        <Link
          href="/tenders"
          className="group bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md hover:ring-emerald-200 transition-all duration-300 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Active Tenders
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">
              {isLoading ? "-" : tendersCount}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {tendersCount === 0 ? "No tenders added yet" : `${tendersCount} active tender${tendersCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-2xl shadow-inner shadow-emerald-600/30 group-hover:scale-105 transition-transform">
            <Briefcase className="w-7 h-7" />
          </div>
        </Link>

        <Link
          href="/news"
          className="group bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md hover:ring-purple-200 transition-all duration-300 flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Recent News
            </p>
            <h3 className="text-3xl font-extrabold text-slate-900 group-hover:text-purple-600 transition-colors">
              {isLoading ? "-" : newsCount}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {newsCount === 0 ? "No news added yet" : `${newsCount} published news item${newsCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-purple-500 text-white flex items-center justify-center text-2xl shadow-inner shadow-purple-600/30 group-hover:scale-105 transition-transform">
            <Newspaper className="w-7 h-7" />
          </div>
        </Link>
      </div>

      {totalItems === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm ring-1 ring-slate-200/50 p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-800 to-red-500"></div>

          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6 ring-8 ring-red-50/50 shadow-inner text-red-700">
            <GraduationCap className="w-10 h-10" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">
            Welcome to RGUKT Admin
          </h2>
          <p className="text-slate-500 max-w-lg text-base leading-relaxed mb-8">
            The portal is currently empty with no records. When you publish new notices, circulars, news updates, or tenders, they will lively appear and update here in real time.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/notices"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-xl text-sm shadow-sm transition-all hover:shadow"
            >
              <Plus className="w-4 h-4" />
              Add Notice
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-sm shadow-sm transition-all hover:shadow"
            >
              <Plus className="w-4 h-4" />
              Add News
            </Link>
            <Link
              href="/tenders"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm shadow-sm transition-all hover:shadow"
            >
              <Plus className="w-4 h-4" />
              Add Tender
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm ring-1 ring-slate-200/50 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <h2 className="text-lg font-bold text-slate-900">Recently Added Items</h2>
              <span className="text-xs px-2.5 py-1 bg-slate-100 text-slate-600 font-semibold rounded-full">
                {totalItems} total
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/notices"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-red-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Notice
              </Link>
              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-purple-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add News
              </Link>
              <Link
                href="/tenders"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-emerald-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Tender
              </Link>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {recentItems.map((item) => (
              <div
                key={`${item.type}-${item.id}`}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`mt-1 px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${
                      item.type === "Notice"
                        ? "bg-blue-100 text-blue-700"
                        : item.type === "News"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {item.type}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 leading-snug">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date || "No date"}
                      </span>
                      {item.category && (
                        <span>· {item.category}</span>
                      )}
                    </div>
                  </div>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-700 self-end sm:self-center transition-colors"
                >
                  Manage
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
