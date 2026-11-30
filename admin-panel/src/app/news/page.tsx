"use client";

import React, { useState, useEffect } from "react";
import { Notice } from "../../types";
import { fetchNotices, createNotice, updateNotice, deleteNotice } from "../../lib/db/notices";
import Modal from "../../components/Modal";
import Toast from "../../components/Toast";
import CustomDatePicker from "../../components/CustomDatePicker";
import PdfUploadField from "../../components/PdfUploadField";

const createEmptyNewsForm = (): Partial<Notice> => ({
  title: "",
  category: "News",
  date: new Date().toISOString().split("T")[0],
  urgent: false,
  tag: "",
  summary: "",
  pdfName: "",
  size: "",
});

export default function NewsPage() {
  const [news, setNews] = useState<Notice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeletingAction, setIsDeletingAction] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState<Partial<Notice>>(createEmptyNewsForm);

  useEffect(() => {
    loadNotices();
  }, []);

  const showSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const loadNotices = async () => {
    setIsLoading(true);
    try {
      const data = await fetchNotices();
      setNews(data.filter((n) => n.category === "News"));
    } catch (err) {
      console.error("Failed to fetch notices:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const promptDelete = (id: string) => {
    setItemToDelete(id);
  };

  const confirmDelete = async () => {
    if (itemToDelete) {
      setIsDeletingAction(true);
      setDeletingId(itemToDelete);
      await deleteNotice(itemToDelete);
      showSuccess("News deleted successfully!");
      await loadNotices();
      setItemToDelete(null);
      setIsDeletingAction(false);
      setDeletingId(null);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData(createEmptyNewsForm());
    setIsModalOpen(true);
  };

  const openEditModal = (notice: Notice) => {
    setEditingId(notice.id);
    setFormData({
      title: notice.title,
      category: notice.category || "News",
      date: notice.date || new Date().toISOString().split("T")[0],
      urgent: Boolean(notice.urgent),
      tag: notice.tag || "",
      summary: notice.summary || "",
      pdfName: notice.pdfName || "",
      size: notice.size || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.category && formData.date) {
      setIsSaving(true);
      try {
        const payload: Omit<Notice, "id"> = {
          title: formData.title,
          category: formData.category,
          date: formData.date,
          urgent: Boolean(formData.urgent),
          tag: formData.tag || "",
          summary: formData.summary || "",
          pdfName: formData.pdfName || "",
          size: formData.size || "",
        };
        if (editingId) {
          await updateNotice(editingId, payload);
          showSuccess("News updated successfully!");
        } else {
          await createNotice(payload);
          showSuccess("News published successfully!");
        }
        setIsModalOpen(false);
        setEditingId(null);
        setFormData(createEmptyNewsForm());
        loadNotices();
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <div className="relative">
      <Toast message={successMessage} />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Manage News</h1>
        <button
          onClick={openAddModal}
          className="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition-colors font-medium"
        >
          + Add New News
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-500">Loading notices...</div>
        ) : news.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No news found. Add one above.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="p-4 font-semibold text-sm">Date</th>
                <th className="p-4 font-semibold text-sm">Title</th>
                <th className="p-4 font-semibold text-sm">Category</th>
                <th className="p-4 font-semibold text-sm">Urgent</th>
                <th className="p-4 font-semibold text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {news.map((notice) => (
                <tr key={notice.id} className={`border-b border-slate-100 hover:bg-slate-50 transition-all duration-300 ${deletingId === notice.id ? "opacity-0 scale-95" : "opacity-100"}`}>
                  <td className="p-4 text-sm text-slate-600 whitespace-nowrap">{notice.date}</td>
                  <td className="p-4 text-sm font-medium text-slate-900">{notice.title}</td>
                  <td className="p-4 text-sm text-slate-600">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs">{notice.category}</span>
                  </td>
                  <td className="p-4 text-sm">
                    {notice.urgent ? <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold">Yes</span> : <span className="text-slate-400 text-xs">No</span>}
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(notice)}
                        className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => promptDelete(notice.id)}
                        disabled={deletingId === notice.id}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        {deletingId === notice.id ? (
                          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        )}
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); }} title={editingId ? "Edit News" : "Add New News"} fullWidth>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Title</label>
            <input
              required
              type="text"
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
              <select
                disabled
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-100 text-slate-500 cursor-not-allowed outline-none shadow-sm appearance-none"
                value={formData.category}
              >
                <option value="News">News</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date</label>
              <CustomDatePicker
                value={formData.date || ""}
                onChange={(val) => setFormData({ ...formData, date: val })}
                ariaLabel="News Date"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tag (e.g. NEW, UPDATED)</label>
              <input
                type="text"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
              />
            </div>
            <div className="flex items-center h-full pt-7">
              <label className="inline-flex items-center gap-3 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={Boolean(formData.urgent)}
                  onChange={(e) => setFormData({ ...formData, urgent: e.target.checked })}
                />
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all shadow-sm ${
                    formData.urgent
                      ? "bg-red-700 border-red-700 text-white scale-100"
                      : "bg-slate-50 border-slate-300 group-hover:border-red-400"
                  }`}
                >
                  {formData.urgent && (
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
                <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
                  Mark as Urgent (Red highlight)
                </span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Summary / Description</label>
            <textarea
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm resize-none overflow-y-auto no-scrollbar min-h-[220px]"
              rows={9}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            ></textarea>
          </div>
          <PdfUploadField
            fileName={formData.pdfName || ""}
            fileSize={formData.size || ""}
            onFileNameChange={(pdfName) => setFormData((prev) => ({ ...prev, pdfName }))}
            onFileSizeChange={(size) => setFormData((prev) => ({ ...prev, size }))}
            fileNamePlaceholder="News_2026.pdf"
          />

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => { setIsModalOpen(false); setEditingId(null); }}
              className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-300 font-semibold transition-all shadow-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2.5 bg-red-700 text-white rounded-xl hover:bg-red-800 font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-60"
            >
              {isSaving ? "Saving..." : editingId ? "Update News" : "Save News"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} title="Confirm Deletion">
        <div className="space-y-4">
          <p className="text-slate-600">Are you sure you want to delete this news item? This action cannot be undone.</p>
          <div className="pt-4 flex justify-end gap-3">
            <button
              onClick={() => setItemToDelete(null)}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={isDeletingAction}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors shadow-sm flex items-center gap-2"
            >
              {isDeletingAction ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Deleting...
                </>
              ) : (
                "Yes, Delete"
              )}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
