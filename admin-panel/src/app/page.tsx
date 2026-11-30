"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  Briefcase,
  Newspaper,
  GraduationCap,
  Plus,
  RefreshCw,
  ArrowUpRight,
  Calendar,
  AlertCircle,
  FileCheck2,
  Users,
  Sparkles,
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
  urgent?: boolean;
  hasPdf?: boolean;
  href: string;
}

type FilterTab = "All" | "Notice" | "News" | "Tender";

export default function AdminDashboard() {
  const [noticesList, setNoticesList] = useState<Notice[]>([]);
  const [tendersList, setTendersList] = useState<Tender[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const loadDashboardData = useCallback(async (manual = false) => {
    if (manual) setIsRefreshing(true);
    try {
      const [noticesData, tendersData] = await Promise.all([
        fetchNotices().catch(() => [] as Notice[]),
        fetchTenders().catch(() => [] as Tender[]),
      ]);

      setNoticesList(noticesData);
      setTendersList(tendersData);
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

  const academicNotices = useMemo(
    () => noticesList.filter((n) => n.category !== "News"),
    [noticesList]
  );
  const newsItems = useMemo(
    () => noticesList.filter((n) => n.category === "News"),
    [noticesList]
  );
  const activeTenders = useMemo(
    () => tendersList.filter((t) => !t.status || t.status === "Active"),
    [tendersList]
  );
  const urgentCount = useMemo(
    () => noticesList.filter((n) => n.urgent).length,
    [noticesList]
  );
  const pdfCount = useMemo(
    () =>
      noticesList.filter((n) => Boolean(n.pdfName?.trim())).length +
      tendersList.filter((t) => Boolean(t.docUrl?.trim())).length,
    [noticesList, tendersList]
  );

  const combinedActivity = useMemo<ActivityItem[]>(() => {
    const items: ActivityItem[] = [
      ...academicNotices.map((n) => ({
        id: n.id,
        title: n.title,
        type: "Notice" as const,
        date: n.date,
        category: n.category,
        urgent: n.urgent,
        hasPdf: Boolean(n.pdfName?.trim()),
        href: "/notices",
      })),
      ...newsItems.map((n) => ({
        id: n.id,
        title: n.title,
        type: "News" as const,
        date: n.date,
        category: "News",
        urgent: n.urgent,
        hasPdf: Boolean(n.pdfName?.trim()),
        href: "/news",
      })),
      ...tendersList.map((t) => ({
        id: t.id,
        title: t.title,
        type: "Tender" as const,
        date: t.publishDate || "",
        category: t.category || "Tender",
        hasPdf: Boolean(t.docUrl?.trim()),
        href: "/tenders",
      })),
    ];

    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return items;
  }, [academicNotices, newsItems, tendersList]);

  const filteredActivity = useMemo(() => {
    const list =
      activeTab === "All"
        ? combinedActivity
        : combinedActivity.filter((item) => item.type === activeTab);
    return list.slice(0, 6);
  }, [combinedActivity, activeTab]);

  const totalItems = academicNotices.length + tendersList.length + newsItems.length;
  const pct = (count: number) =>
    totalItems > 0 ? Math.round((count / totalItems) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Live Sync</span>
            {lastUpdated && (
              <span className="text-slate-400">
                · Updated {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => loadDashboardData(true)}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-xl shadow-xs transition-all active:scale-95 disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${isRefreshing ? "animate-spin text-red-700" : ""}`} />
            <span>{isRefreshing ? "Syncing..." : "Sync Now"}</span>
          </button>
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-xl shadow-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Publish Update</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <Link
          href="/notices"
          className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <FileText className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Official Notices</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-3xl font-extrabold text-slate-900">
              {isLoading ? "–" : academicNotices.length}
            </h3>
            <span className="text-xs font-medium text-slate-500">Circulars</span>
          </div>
        </Link>

        <Link
          href="/news"
          className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-red-300 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center group-hover:bg-red-700 group-hover:text-white transition-colors">
              <Newspaper className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-red-700 transition-colors" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Important News</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-3xl font-extrabold text-slate-900">
              {isLoading ? "–" : newsItems.length}
            </h3>
            <span className="text-xs font-medium text-slate-500">Announcements</span>
          </div>
        </Link>

        <Link
          href="/tenders"
          className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Briefcase className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Tenders</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-3xl font-extrabold text-slate-900">
              {isLoading ? "–" : activeTenders.length}
            </h3>
            <span className="text-xs font-medium text-slate-500">
              of {tendersList.length} total
            </span>
          </div>
        </Link>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
              {pdfCount} PDFs
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Urgent Flagged</p>
          <div className="flex items-baseline justify-between mt-1">
            <h3 className="text-3xl font-extrabold text-slate-900">
              {isLoading ? "–" : urgentCount}
            </h3>
            <span className="text-xs font-medium text-slate-500">Priority items</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      {totalItems === 0 && !isLoading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-10 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-5 text-red-700">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Welcome to RGUKT Admin</h2>
          <p className="text-slate-500 max-w-md text-sm leading-relaxed mb-6">
            No notices, news, or tenders have been published yet. Use the quick actions below to publish your first update.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/notices" className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-xl text-sm transition-colors">
              <Plus className="w-4 h-4" /> Add Notice
            </Link>
            <Link href="/news" className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl text-sm transition-colors">
              <Plus className="w-4 h-4" /> Add News
            </Link>
            <Link href="/tenders" className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-colors">
              <Plus className="w-4 h-4" /> Add Tender
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-slate-900">Recent Activity</h2>
                <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 font-semibold rounded-full">
                  {totalItems} total
                </span>
              </div>

              <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
                {(["All", "Notice", "News", "Tender"] as FilterTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === tab
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {tab === "All" ? "All" : `${tab}s`}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100 flex-1">
              {filteredActivity.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-400">
                  No {activeTab === "All" ? "items" : activeTab.toLowerCase() + "s"} found.
                </div>
              ) : (
                filteredActivity.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`mt-0.5 px-2.5 py-1 text-[11px] font-bold rounded-lg uppercase tracking-wider shrink-0 ${
                          item.type === "Notice"
                            ? "bg-blue-50 text-blue-700"
                            : item.type === "News"
                            ? "bg-red-50 text-red-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.type}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-semibold text-slate-900 truncate max-w-md">
                            {item.title}
                          </h4>
                          {item.urgent && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-red-100 text-red-700">
                              Urgent
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {item.date || "No date"}
                          </span>
                          {item.category && <span>· {item.category}</span>}
                          {item.hasPdf && (
                            <span className="inline-flex items-center gap-1 text-slate-500">
                              <FileCheck2 className="w-3 h-3" /> PDF
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50/60 shrink-0 transition-colors"
                    >
                      <span>Manage</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Column: Quick Actions & Breakdown */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-red-700" />
                <h2 className="text-base font-bold text-slate-900">Quick Actions</h2>
              </div>
              <div className="space-y-2.5">
                <Link
                  href="/notices"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200/60 hover:border-blue-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">Manage Notices</p>
                      <p className="text-xs text-slate-400">Circulars & exam alerts</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700" />
                </Link>

                <Link
                  href="/news"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-red-50/70 border border-slate-200/60 hover:border-red-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center">
                      <Newspaper className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-red-700">Manage News</p>
                      <p className="text-xs text-slate-400">Campus highlights</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-red-700" />
                </Link>

                <Link
                  href="/tenders"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/60 hover:border-emerald-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700">Manage Tenders</p>
                      <p className="text-xs text-slate-400">Procurement & bids</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700" />
                </Link>

                <Link
                  href="/faculty-profile"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Faculty Directory</p>
                      <p className="text-xs text-slate-400">Profiles & departments</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
              <h2 className="text-base font-bold text-slate-900 mb-4">Content Distribution</h2>
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-slate-600">Notices</span>
                    <span className="text-slate-800">{academicNotices.length} ({pct(academicNotices.length)}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${pct(academicNotices.length)}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-slate-600">News</span>
                    <span className="text-slate-800">{newsItems.length} ({pct(newsItems.length)}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-700 rounded-full transition-all duration-500" style={{ width: `${pct(newsItems.length)}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-slate-600">Tenders</span>
                    <span className="text-slate-800">{tendersList.length} ({pct(tendersList.length)}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full transition-all duration-500" style={{ width: `${pct(tendersList.length)}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
