"use client";

import React from "react";
import { Plus, Trash2, Table as TableIcon, FileText, X } from "lucide-react";
import type { CustomFacultySection } from "../app/actions/profile";

interface CustomSectionsBuilderProps {
  sections: CustomFacultySection[];
  onChange: (sections: CustomFacultySection[]) => void;
}

export default function CustomSectionsBuilder({
  sections,
  onChange,
}: CustomSectionsBuilderProps) {
  const createId = () =>
    `sec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const addTextSection = () => {
    onChange([
      ...sections,
      {
        id: createId(),
        title: "",
        type: "text",
        content: "",
      },
    ]);
  };

  const addTableSection = () => {
    onChange([
      ...sections,
      {
        id: createId(),
        title: "",
        type: "table",
        columns: ["Column 1", "Column 2", "Column 3"],
        rows: [
          ["", "", ""],
          ["", "", ""],
        ],
      },
    ]);
  };

  const removeSection = (id: string) => {
    onChange(sections.filter((s) => s.id !== id));
  };

  const updateSection = (id: string, patch: Partial<CustomFacultySection>) => {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const addColumn = (section: CustomFacultySection) => {
    const cols = section.columns || ["Column 1"];
    const nextCols = [...cols, `Column ${cols.length + 1}`];
    const nextRows = (section.rows || []).map((row) => [...row, ""]);
    updateSection(section.id, { columns: nextCols, rows: nextRows });
  };

  const removeColumn = (section: CustomFacultySection, colIdx: number) => {
    const cols = section.columns || [];
    if (cols.length <= 1) return;
    const nextCols = cols.filter((_, idx) => idx !== colIdx);
    const nextRows = (section.rows || []).map((row) =>
      row.filter((_, idx) => idx !== colIdx)
    );
    updateSection(section.id, { columns: nextCols, rows: nextRows });
  };

  const updateColumnName = (
    section: CustomFacultySection,
    colIdx: number,
    value: string
  ) => {
    const nextCols = [...(section.columns || [])];
    nextCols[colIdx] = value;
    updateSection(section.id, { columns: nextCols });
  };

  const addRow = (section: CustomFacultySection) => {
    const colCount = (section.columns || []).length || 1;
    const nextRows = [
      ...(section.rows || []),
      Array.from({ length: colCount }, () => ""),
    ];
    updateSection(section.id, { rows: nextRows });
  };

  const removeRow = (section: CustomFacultySection, rowIdx: number) => {
    const rows = section.rows || [];
    if (rows.length <= 1) return;
    updateSection(section.id, {
      rows: rows.filter((_, idx) => idx !== rowIdx),
    });
  };

  const updateCell = (
    section: CustomFacultySection,
    rowIdx: number,
    colIdx: number,
    value: string
  ) => {
    const nextRows = (section.rows || []).map((row, rIdx) =>
      rIdx === rowIdx
        ? row.map((cell, cIdx) => (cIdx === colIdx ? value : cell))
        : row
    );
    updateSection(section.id, { rows: nextRows });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/80 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <TableIcon className="w-4 h-4 text-red-700" />
          4. Custom Sections &amp; Tables
        </h3>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={addTextSection}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-red-700" />
            <span>Add Custom Section</span>
          </button>
          <button
            type="button"
            onClick={addTableSection}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 hover:bg-red-100 text-red-800 border border-red-200/70 transition-colors"
          >
            <TableIcon className="w-3.5 h-3.5" />
            <span>Add Custom Table</span>
          </button>
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
          <p className="text-sm font-medium text-slate-600">
            No custom sections or tables added yet.
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Add custom text sections (e.g., Projects, Grants) or structured tables (e.g., Publications, Courses) to display on your public profile.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((section, idx) => (
            <div
              key={section.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold uppercase bg-white border border-slate-200 text-slate-600 shrink-0">
                    {section.type === "table" ? (
                      <>
                        <TableIcon className="w-3 h-3 text-red-700" /> Table
                      </>
                    ) : (
                      <>
                        <FileText className="w-3 h-3 text-blue-600" /> Section
                      </>
                    )}
                    <span className="text-slate-400">#{idx + 1}</span>
                  </span>
                  <input
                    type="text"
                    value={section.title}
                    onChange={(e) =>
                      updateSection(section.id, { title: e.target.value })
                    }
                    placeholder={
                      section.type === "table"
                        ? "Table Title (e.g. Research Publications)"
                        : "Section Title (e.g. Funded Projects)"
                    }
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeSection(section.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 transition-colors shrink-0"
                  title="Remove section"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {section.type === "text" ? (
                <textarea
                  rows={3}
                  value={section.content || ""}
                  onChange={(e) =>
                    updateSection(section.id, { content: e.target.value })
                  }
                  placeholder="Enter details for this section (supports multiple lines)..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                />
              ) : (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => addColumn(section)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> Add Column
                    </button>
                    <button
                      type="button"
                      onClick={() => addRow(section)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                    >
                      <Plus className="w-3 h-3" /> Add Row
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-100/80 border-b border-slate-200">
                          {(section.columns || []).map((col, colIdx) => (
                            <th key={colIdx} className="p-2 min-w-[140px]">
                              <div className="flex items-center gap-1">
                                <input
                                  type="text"
                                  value={col}
                                  onChange={(e) =>
                                    updateColumnName(
                                      section,
                                      colIdx,
                                      e.target.value
                                    )
                                  }
                                  placeholder={`Column ${colIdx + 1}`}
                                  className="w-full px-2 py-1 text-xs font-bold text-slate-800 bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#85060A]"
                                />
                                {(section.columns || []).length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeColumn(section, colIdx)
                                    }
                                    className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors shrink-0"
                                    title="Remove column"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </th>
                          ))}
                          <th className="w-9 p-2" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(section.rows || []).map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {(section.columns || []).map((_, colIdx) => (
                              <td key={colIdx} className="p-2">
                                <input
                                  type="text"
                                  value={row[colIdx] || ""}
                                  onChange={(e) =>
                                    updateCell(
                                      section,
                                      rowIdx,
                                      colIdx,
                                      e.target.value
                                    )
                                  }
                                  placeholder="Enter value..."
                                  className="w-full px-2.5 py-1.5 text-xs text-slate-700 bg-slate-50 focus:bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#85060A]"
                                />
                              </td>
                            ))}
                            <td className="p-2 text-center">
                              {(section.rows || []).length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeRow(section, rowIdx)}
                                  className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                                  title="Remove row"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
