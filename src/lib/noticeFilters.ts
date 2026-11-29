import { Notice } from "@/data/rguktData";

export type DatePreset = "all" | "today" | "7d" | "30d" | "custom";
export type SortOrder = "newest" | "oldest";

export interface NoticeFilterState {
  datePreset: DatePreset;
  fromDate: string;
  toDate: string;
  urgentOnly: boolean;
  hasPdfOnly: boolean;
  sortOrder: SortOrder;
}

export const INITIAL_NOTICE_FILTERS: NoticeFilterState = {
  datePreset: "all",
  fromDate: "",
  toDate: "",
  urgentOnly: false,
  hasPdfOnly: false,
  sortOrder: "newest",
};

/**
 * Parses a notice date string into a local-midnight timestamp, or null if invalid.
 */
export function parseNoticeTimestamp(dateStr: string): number | null {
  if (!dateStr) return null;
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const [, y, m, d] = isoMatch;
    return new Date(Number(y), Number(m) - 1, Number(d)).getTime();
  }
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return null;
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate()).getTime();
}

export function getPresetRange(preset: DatePreset): { from: string; to: string } {
  if (preset === "all" || preset === "custom") return { from: "", to: "" };
  const now = new Date();
  const toIso = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(end);

  if (preset === "7d") {
    start.setDate(end.getDate() - 6);
  } else if (preset === "30d") {
    start.setDate(end.getDate() - 29);
  }
  return { from: toIso(start), to: toIso(end) };
}

export function filterAndSortNotices(
  items: Notice[],
  filters: NoticeFilterState,
  searchQuery: string
): Notice[] {
  const q = searchQuery.trim().toLowerCase();
  const fromTs = filters.fromDate ? parseNoticeTimestamp(filters.fromDate) : null;
  const toTs = filters.toDate ? parseNoticeTimestamp(filters.toDate) : null;

  const filtered = items.filter((item) => {
    if (q) {
      const match =
        item.title.toLowerCase().includes(q) ||
        (item.summary || "").toLowerCase().includes(q) ||
        (item.date || "").toLowerCase().includes(q) ||
        (item.tag || "").toLowerCase().includes(q);
      if (!match) return false;
    }

    if (filters.urgentOnly && !item.urgent) return false;
    if (filters.hasPdfOnly && !item.pdfName?.trim()) return false;

    if (fromTs !== null || toTs !== null) {
      const itemTs = parseNoticeTimestamp(item.date);
      if (itemTs === null) return false;
      if (fromTs !== null && itemTs < fromTs) return false;
      if (toTs !== null && itemTs > toTs) return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    const aTs = parseNoticeTimestamp(a.date) ?? 0;
    const bTs = parseNoticeTimestamp(b.date) ?? 0;
    if (aTs === bTs) return 0;
    return filters.sortOrder === "newest" ? bTs - aTs : aTs - bTs;
  });
}
