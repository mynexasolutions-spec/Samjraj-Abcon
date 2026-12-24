"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleAlert,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  TriangleAlert,
  Video,
  X,
} from "lucide-react";
import { deleteEntity, reorderEntity } from "@/app/admin/actions";
import EntityForm from "./EntityForm";

const BADGE_STYLES = {
  published: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  draft: "bg-slate-100 text-slate-700 ring-slate-200",
  video: "bg-violet-100 text-violet-800 ring-violet-200",
  image: "bg-sky-100 text-sky-800 ring-sky-200",
  new: "bg-orange-100 text-orange-800 ring-orange-200",
  contacted: "bg-blue-100 text-blue-800 ring-blue-200",
  closed: "bg-emerald-100 text-emerald-800 ring-emerald-200",
};

function formatDate(value, withTime = false) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  const date = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
  if (!withTime) return date;
  const time = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(d);
  return `${date}, ${time}`;
}

function rowLabel(row) {
  if (!row) return "";
  const keys = ["title", "name", "question_hi", "business_name", "page_label", "label", "label_1", "platform", "text"];
  for (const key of keys) {
    const value = row[key];
    if (value !== null && value !== undefined && String(value).trim()) return String(value).trim().slice(0, 100);
  }
  return `#${row.id}`;
}

export default function CrudManager({ entity, initialRows = [], optionSets = {} }) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRows);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setRows(initialRows || []);
  }, [initialRows]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!deleteTarget) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !deleting) setDeleteTarget(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [deleteTarget, deleting]);

  const displayColumns = useMemo(() => {
    if (entity.columns?.length) return entity.columns;
    const limit = entity.singleton ? 3 : 4;
    return entity.fields
      .filter((f) => f.type !== "hidden")
      .slice(0, limit)
      .map((f) => ({
        field: f.name,
        label: f.label,
        type: ["boolean", "image"].includes(f.type) ? f.type : "text",
      }));
  }, [entity]);

  const searchFields = useMemo(
    () => (entity.searchFields?.length ? entity.searchFields : displayColumns.map((c) => c.field)),
    [entity, displayColumns],
  );

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      searchFields.some((field) => {
        const value = row[field];
        if (value === null || value === undefined) return false;
        const text = Array.isArray(value)
          ? value.map((item) => (item && typeof item === "object" ? JSON.stringify(item) : String(item))).join(" ")
          : String(value);
        return text.toLowerCase().includes(q);
      }),
    );
  }, [rows, query, searchFields]);

  const searchActive = query.trim().length > 0;
  const canCreate = entity.create !== false && !(entity.singleton && rows.length > 0);
  const canDelete = entity.delete !== false && !entity.singleton;

  async function moveRow(index, direction) {
    if (busy || searchActive) return;
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const previous = rows;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    const renumbered = next.map((row, i) => ({ ...row, sort_order: i + 1 }));
    setRows(renumbered);
    setBusy(true);
    try {
      const result = await reorderEntity(entity.key, renumbered.map((r) => r.id));
      if (!result?.ok) {
        setRows(previous);
        setToast({ type: "error", text: result?.error || "Could not change order." });
      } else {
        setToast({ type: "success", text: "Order updated." });
        router.refresh();
      }
    } catch {
      setRows(previous);
      setToast({ type: "error", text: "Could not change order. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const result = await deleteEntity(entity.key, deleteTarget.id);
      if (!result?.ok) {
        setDeleteError(result?.error || "Could not delete this record.");
        return;
      }
      setDeleteTarget(null);
      setToast({ type: "success", text: `${entity.singular} deleted.` });
      router.refresh();
    } catch {
      setDeleteError("Could not delete this record. Please try again.");
    } finally {
      setDeleting(false);
    }
  }

  function handleSaved() {
    const wasEditing = Boolean(form?.row);
    setForm(null);
    setToast({ type: "success", text: wasEditing ? "Changes saved." : `${entity.singular} created.` });
    router.refresh();
  }

  function renderCell(row, column) {
    const value = row[column.field];
    const type = column.type || "text";

    if (type === "image") {
      const rawSrc = value || (column.fallbackField ? row[column.fallbackField] : "");
      const isVideoWithoutThumb = row.media_type === "video" && !value;
      const src = isVideoWithoutThumb ? "" : rawSrc;
      if (!src) {
        return (
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-400">
            {isVideoWithoutThumb ? <Video className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
          </span>
        );
      }
      return (
        <img
          src={src}
          alt=""
          loading="lazy"
          className="h-11 w-11 rounded-xl border border-slate-200 bg-slate-50 object-cover"
        />
      );
    }

    if (type === "boolean") {
      const truthy = Boolean(value);
      const field = column.field || "";
      const trueText = field.includes("published")
        ? "Published"
        : field.includes("visible")
          ? "Visible"
          : field.includes("popular")
            ? "Popular"
            : field.includes("active")
              ? "Active"
              : "Yes";
      const falseText = field.includes("published")
        ? "Draft"
        : field.includes("visible")
          ? "Hidden"
          : field.includes("popular")
            ? "No"
            : field.includes("active")
              ? "Hidden"
              : "No";
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ring-1 ${
            truthy ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-100 text-slate-500 ring-slate-200"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${truthy ? "bg-emerald-500" : "bg-slate-400"}`} />
          {truthy ? trueText : falseText}
        </span>
      );
    }

    if (type === "badge") {
      const text = String(value || "—");
      const key = text.toLowerCase();
      return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold capitalize ring-1 ${BADGE_STYLES[key] || "bg-slate-100 text-slate-700 ring-slate-200"}`}>
          {text}
        </span>
      );
    }

    if (type === "date") {
      return (
        <span className="whitespace-nowrap text-[12.5px] font-semibold text-slate-600">
          {formatDate(value, column.field === "created_at" || column.field === "updated_at")}
        </span>
      );
    }

    if (type === "option") {
      const options = optionSets[column.optionsKey] || [];
      const match = options.find((opt) => String(opt.value) === String(value));
      return (
        <span className="text-[13px] font-semibold text-slate-600">
          {match ? match.label : value === null || value === undefined || value === "" ? column.emptyLabel || "—" : String(value)}
        </span>
      );
    }

    if (type === "number") {
      return <span className="tabular-nums text-[13px] font-bold text-slate-700">{value ?? "—"}</span>;
    }

    const text = value === null || value === undefined || value === "" ? "" : String(value);
    if (!text) return <span className="text-slate-300">—</span>;
    const display = text.length > 72 ? `${text.slice(0, 72)}…` : text;
    return (
      <span className="text-[13px] font-semibold text-slate-700" title={text.length > 72 ? text : undefined}>
        {display}
      </span>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-blue-600">Content</p>
          <div className="mt-1 flex flex-wrap items-center gap-2.5">
            <h1 className="text-[26px] font-black tracking-tight text-slate-900 sm:text-[30px]">{entity.label}</h1>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11.5px] font-extrabold text-blue-700 ring-1 ring-blue-100">
              {rows.length} {rows.length === 1 ? "record" : "records"}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-[13.5px] font-semibold text-slate-500">{entity.description}</p>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => router.refresh()}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12.5px] font-extrabold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800 sm:min-h-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          {canCreate && (
            <button
              type="button"
              onClick={() => setForm({ row: null })}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-[13px] font-extrabold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 sm:min-h-0"
            >
              <Plus className="h-4 w-4" />
              Add {entity.singular}
            </button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${entity.label.toLowerCase()}…`}
              aria-label={`Search ${entity.label}`}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-9 text-[13px] font-semibold text-slate-800 outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            {searchActive && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <p className="text-[12px] font-semibold text-slate-500">
            {searchActive ? `${filteredRows.length} of ${rows.length} shown` : entity.reorder ? "Use the move buttons in each record to reorder items." : `Showing all ${rows.length} ${rows.length === 1 ? "record" : "records"}.`}
          </p>
        </div>

        {filteredRows.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Search className="h-6 w-6" />
            </span>
            <p className="mt-4 text-[15px] font-extrabold text-slate-800">
              {searchActive ? "No matching records" : `No ${entity.label.toLowerCase()} yet`}
            </p>
            <p className="mt-1 max-w-sm text-[12.5px] font-semibold text-slate-500">
              {searchActive ? "Try a different search term or clear the search." : entity.description}
            </p>
            {searchActive ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-xl border border-slate-200 px-4 py-2 text-[12.5px] font-extrabold text-slate-700 hover:bg-slate-50"
              >
                Clear search
              </button>
            ) : (
              canCreate && (
                <button
                  type="button"
                  onClick={() => setForm({ row: null })}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-[12.5px] font-extrabold text-white hover:bg-blue-800"
                >
                  <Plus className="h-4 w-4" />
                  Add {entity.singular}
                </button>
              )
            )}
          </div>
        ) : (
          <>
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                  {displayColumns.map((column, index) => (
                    <th key={`${column.field}-${index}`} className="whitespace-nowrap px-4 py-3 first:pl-5">
                      {column.label}
                    </th>
                  ))}
                  <th className="whitespace-nowrap px-4 py-3 pr-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row, index) => (
                  <tr key={row.id ?? index} className="transition hover:bg-blue-50/30">
                    {displayColumns.map((column, colIndex) => (
                      <td key={`${column.field}-${colIndex}`} className="px-4 py-3 align-middle first:pl-5">
                        {renderCell(row, column)}
                      </td>
                    ))}
                    <td className="whitespace-nowrap px-4 py-3 pr-5 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        {entity.reorder && (
                          <>
                            <button
                              type="button"
                              title={searchActive ? "Clear search to reorder" : "Move up"}
                              aria-label={`Move ${rowLabel(row)} up`}
                              disabled={busy || searchActive || index === 0}
                              onClick={() => moveRow(index, -1)}
                              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ChevronUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              title={searchActive ? "Clear search to reorder" : "Move down"}
                              aria-label={`Move ${rowLabel(row)} down`}
                              disabled={busy || searchActive || index === filteredRows.length - 1}
                              onClick={() => moveRow(index, 1)}
                              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                              <ChevronDown className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => setForm({ row })}
                          title={`Edit ${entity.singular.toLowerCase()}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] font-extrabold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteError("");
                              setDeleteTarget(row);
                            }}
                            title={`Delete ${entity.singular.toLowerCase()}`}
                            aria-label={`Delete ${rowLabel(row)}`}
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divide-y divide-slate-100 sm:hidden">
            {filteredRows.map((row, index) => {
              const imageColumn = displayColumns.find((column) => column.type === "image");
              const rowTitle = rowLabel(row);
              const detailColumns = displayColumns
                .filter((column) => column.type !== "image")
                .filter((column) => String(row[column.field] ?? "").trim() !== rowTitle)
                .slice(0, 4);

              return (
                <article key={row.id ?? index} className="p-4">
                  <div className="flex min-w-0 items-start gap-3">
                    {imageColumn && <div className="shrink-0">{renderCell(row, imageColumn)}</div>}
                    <div className="min-w-0 flex-1">
                      <h2 className="break-words text-[16px] font-extrabold leading-6 text-slate-900">{rowTitle}</h2>
                      {imageColumn && (
                        <p className="mt-1 text-[12px] font-semibold text-slate-500">{row[imageColumn.field] ? "Media attached" : "No media"}</p>
                      )}
                    </div>
                  </div>

                  {detailColumns.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {detailColumns.map((column) => (
                        <div key={column.field} className="min-w-0 rounded-xl bg-slate-50 px-3 py-2">
                          <p className="text-[10.5px] font-extrabold uppercase tracking-wide text-slate-400">{column.label}</p>
                          <div className="mt-0.5 min-w-0 break-words text-[13px] font-bold leading-5 text-slate-700">{renderCell(row, column)}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    {entity.reorder && (
                      <>
                        <button
                          type="button"
                          title={searchActive ? "Clear search to reorder" : "Move up"}
                          aria-label={`Move ${rowTitle} up`}
                          disabled={busy || searchActive || index === 0}
                          onClick={() => moveRow(index, -1)}
                          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ChevronUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          title={searchActive ? "Clear search to reorder" : "Move down"}
                          aria-label={`Move ${rowTitle} down`}
                          disabled={busy || searchActive || index === filteredRows.length - 1}
                          onClick={() => moveRow(index, 1)}
                          className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setForm({ row })}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[13px] font-extrabold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                    >
                      <Pencil className="h-4 w-4" />
                      Edit
                    </button>
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteError("");
                          setDeleteTarget(row);
                        }}
                        title={`Delete ${entity.singular.toLowerCase()}`}
                        aria-label={`Delete ${rowTitle}`}
                        className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          </>
        )}
      </div>

      {form && (
        <EntityForm
          key={form.row?.id ?? "new"}
          entity={entity}
          row={form.row}
          rows={rows}
          optionSets={optionSets}
          onClose={() => setForm(null)}
          onSaved={handleSaved}
        />
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) setDeleteTarget(null);
          }}
          role="presentation"
        >
          <div role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <TriangleAlert className="h-6 w-6" />
            </span>
            <h2 id="delete-title" className="mt-4 text-[19px] font-black tracking-tight text-slate-900">
              Delete this {entity.singular.toLowerCase()}?
            </h2>
            <p className="mt-1.5 text-[13px] font-semibold leading-6 text-slate-500">
              <span className="font-extrabold text-slate-800">{rowLabel(deleteTarget)}</span> will be permanently removed. This action cannot be undone.
            </p>
            {deleteError && (
              <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[12.5px] font-bold text-red-700">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {deleteError}
              </p>
            )}
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-extrabold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                {deleting ? "Deleting…" : "Delete permanently"}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-[70] flex max-w-sm items-start gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-extrabold text-white shadow-2xl ${
            toast.type === "error" ? "bg-red-600" : "bg-emerald-600"
          }`}
        >
          {toast.type === "error" ? <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>{toast.text}</span>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification" className="ml-1 rounded p-0.5 text-white/80 hover:bg-white/20 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
