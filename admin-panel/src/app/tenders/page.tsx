"use client";

import React, { useState, useEffect } from "react";
import { Tender } from "../../types";
import { fetchTenders, createTender, updateTender, deleteTender } from "../../lib/db/tenders";
import Modal from "../../components/Modal";
import Toast from "../../components/Toast";
import CustomDatePicker from "../../components/CustomDatePicker";
import PdfUploadField from "../../components/PdfUploadField";

const createEmptyTenderForm = (): Partial<Tender> => ({
  refNo: "",
  title: "",
  category: "Equipment",
  publishDate: new Date().toISOString().split("T")[0],
  closingDate: "",
  emd: "",
  status: "Active",
  docUrl: "",
});

export default function TendersPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeletingAction, setIsDeletingAction] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState<Partial<Tender>>(createEmptyTenderForm);

  useEffect(() => {
    loadTenders();
  }, []);

  const showSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const loadTenders = async () => {
    setIsLoading(true);
    try {
      const data = await fetchTenders();
      setTenders(data);
    } catch (err) {
      console.error("Failed to fetch tenders:", err);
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
      await deleteTender(itemToDelete);
      showSuccess("Tender deleted successfully!");
      await loadTenders();
      setItemToDelete(null);
      setIsDeletingAction(false);
      setDeletingId(null);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData(createEmptyTenderForm());
    setIsModalOpen(true);
  };

  const openEditModal = (tender: Tender) => {
    setEditingId(tender.id);
    setFormData({
      refNo: tender.refNo,
      title: tender.title,
      category: tender.category || "Equipment",
      publishDate: tender.publishDate || new Date().toISOString().split("T")[0],
      closingDate: tender.closingDate || "",
      emd: tender.emd || "",
      status: tender.status || "Active",
      docUrl: tender.docUrl || "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.refNo && formData.title && formData.status) {
      setIsSaving(true);
      try {
        const payload: Omit<Tender, "id"> = {
          refNo: formData.refNo,
          title: formData.title,
          category: formData.category || "Equipment",
          publishDate: formData.publishDate || new Date().toISOString().split("T")[0],
          closingDate: formData.closingDate || "",
          emd: formData.emd || "",
          status: formData.status,
          docUrl: formData.docUrl || "",
        };
        if (editingId) {
          await updateTender(editingId, payload);
          showSuccess("Tender updated successfully!");
        } else {
          await createTender(payload);
          showSuccess("Tender published successfully!");
        }
        setIsModalOpen(false);
        setEditingId(null);
        setFormData(createEmptyTenderForm());
        loadTenders();
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <div className="relative">
      <Toast message={successMessage} />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Manage Tenders</h1>
        <button
          onClick={openAddModal}
          className="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition-colors font-medium"
        >
          + Add New Tender
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-slate-500">Loading tenders...</div>
        ) : tenders.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No tenders found. Add one above.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="p-4 font-semibold text-sm">Ref No</th>
                <th className="p-4 font-semibold text-sm">Title</th>
                <th className="p-4 font-semibold text-sm">Closing Date</th>
                <th className="p-4 font-semibold text-sm">Status</th>
                <th className="p-4 font-semibold text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenders.map((tender) => (
                <tr key={tender.id} className={`border-b border-slate-100 hover:bg-slate-50 transition-all duration-300 ${deletingId === tender.id ? "opacity-0 scale-95" : "opacity-100"}`}>
                  <td className="p-4 text-sm font-medium text-slate-900">{tender.refNo}</td>
                  <td className="p-4 text-sm text-slate-700">{tender.title}</td>
                  <td className="p-4 text-sm text-slate-600 whitespace-nowrap">{tender.closingDate || "N/A"}</td>
                  <td className="p-4 text-sm">
                    <span className={"px-2 py-1 rounded-full text-xs font-bold " + (
                      tender.status === "Active" ? "bg-green-100 text-green-700" :
                      tender.status === "Under Evaluation" ? "bg-amber-100 text-amber-700" :
                      "bg-slate-100 text-slate-600"
                    )}>
                      {tender.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(tender)}
                        className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => promptDelete(tender.id)}
                        disabled={deletingId === tender.id}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        {deletingId === tender.id ? (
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

      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingId(null); }} title={editingId ? "Edit Tender" : "Add New Tender"} fullWidth>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Reference No</label>
              <input
                required
                type="text"
                placeholder="RGUKT/RKV/..."
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
                value={formData.refNo}
                onChange={(e) => setFormData({ ...formData, refNo: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
              <select
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm appearance-none"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Under Evaluation">Under Evaluation</option>
                <option value="Awarded">Awarded</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tender Title</label>
            <textarea
              required
              rows={2}
              className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm resize-none"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Publish Date</label>
              <CustomDatePicker
                value={formData.publishDate || ""}
                onChange={(val) => setFormData({ ...formData, publishDate: val })}
                ariaLabel="Publish Date"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Closing Date</label>
              <CustomDatePicker
                value={formData.closingDate || ""}
                onChange={(val) => setFormData({ ...formData, closingDate: val })}
                placeholder="Optional closing date"
                ariaLabel="Closing Date"
                allowClear
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
              <input
                type="text"
                placeholder="Equipment, Services, etc."
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">EMD Details</label>
              <input
                type="text"
                placeholder="₹ 50,000"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm outline-none shadow-sm"
                value={formData.emd}
                onChange={(e) => setFormData({ ...formData, emd: e.target.value })}
              />
            </div>
          </div>

          <PdfUploadField
            fileName={formData.docUrl || ""}
            onFileNameChange={(docUrl) => setFormData((prev) => ({ ...prev, docUrl }))}
            fileNameLabel="Document Name / URL"
            fileNamePlaceholder="Tender_Doc.pdf"
            showSizeField={false}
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
              {isSaving ? "Saving..." : editingId ? "Update Tender" : "Save Tender"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!itemToDelete} onClose={() => setItemToDelete(null)} title="Confirm Deletion">
        <div className="space-y-4">
          <p className="text-slate-600">Are you sure you want to delete this tender? This action cannot be undone.</p>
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
