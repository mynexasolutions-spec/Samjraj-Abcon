"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CircleAlert, Loader2, Save, X } from "lucide-react";
import { saveEntity } from "@/app/admin/actions";
import { getSeoCounter, SEO_PREVIEW_ENTITY_KEYS } from "@/lib/seo-health";
import MediaUploader from "./MediaUploader";
import RichTextEditor from "./RichTextEditor";
import SeoPreviewPanel from "./SeoPreviewPanel";

const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";

function isoToIstInput(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (type) => parts.find((p) => p.type === type)?.value || "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

function istInputToIso(value) {
  const s = String(value || "").trim();
  if (!s) return "";
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) {
    const d = new Date(`${s}:00+05:30`);
    return Number.isNaN(d.getTime()) ? s : d.toISOString();
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(s)) {
    const d = new Date(`${s}+05:30`);
    return Number.isNaN(d.getTime()) ? s : d.toISOString();
  }
  return s;
}

function slugifyClient(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function fileIdFieldFor(entity, field) {
  const candidate =
    field.fileIdField || (field.name.endsWith("_url") ? field.name.replace(/_url$/, "_file_id") : null);
  if (!candidate) return null;
  return entity.fields.some((f) => f.name === candidate) ? candidate : null;
}

function buildInitialValues(entity, row, optionSets, rows) {
  const values = {};
  const maxSort = (rows || []).reduce((max, r) => Math.max(max, Number(r.sort_order) || 0), 0);

  for (const field of entity.fields) {
    const raw = row ? row[field.name] : undefined;

    if (field.type === "boolean") {
      values[field.name] = row ? Boolean(raw) : Boolean(field.default ?? false);
      continue;
    }
    if (field.type === "json") {
      values[field.name] =
        raw === null || raw === undefined || raw === "" ? "" : typeof raw === "string" ? raw : JSON.stringify(raw, null, 2);
      continue;
    }
    if (field.type === "tags") {
      values[field.name] = Array.isArray(raw) ? raw.join(", ") : raw == null ? "" : String(raw);
      continue;
    }
    if (field.type === "lines") {
      values[field.name] = Array.isArray(raw) ? raw.join("\n") : raw == null ? "" : String(raw);
      continue;
    }
    if (field.type === "signs") {
      values[field.name] = Array.isArray(raw)
        ? raw
            .map((item) => (item && typeof item === "object" ? `${item.title || ""} | ${item.text || ""}`.trim() : String(item)))
            .join("\n")
        : raw == null
          ? ""
          : String(raw);
      continue;
    }
    if (field.type === "hidden") {
      values[field.name] = raw == null ? "" : String(raw);
      continue;
    }
    if (field.type === "datetime") {
      values[field.name] = row ? isoToIstInput(raw) : field.default ? isoToIstInput(field.default) : "";
      continue;
    }

    let initial;
    if (row) initial = raw;
    else if (field.name === "sort_order" && field.type === "number") initial = maxSort + 1;
    else initial = field.default;

    if (initial === undefined || initial === null) {
      if (field.type === "select" && !field.allowEmpty) {
        const options = field.options || optionSets[field.optionsKey] || [];
        initial = options[0]?.value ?? "";
      } else {
        initial = "";
      }
    }
    values[field.name] = String(initial);
  }
  return values;
}

const INPUT_BASE =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-slate-800 outline-none transition placeholder:font-medium placeholder:text-slate-400 hover:border-slate-300 focus:ring-4 disabled:bg-slate-50";
const OK_TONE = "border-slate-200 focus:border-blue-500 focus:ring-blue-100";
const ERR_TONE = "border-red-300 focus:border-red-500 focus:ring-red-100";

export default function EntityForm({ entity, row = null, rows = [], optionSets = {}, onClose, onSaved }) {
  const [values, setValues] = useState(() => buildInitialValues(entity, row, optionSets, rows));
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const bodyRef = useRef(null);
  const dialogRef = useRef(null);

  const hiddenFields = useMemo(() => entity.fields.filter((f) => f.type === "hidden"), [entity]);
  const showSeoPreview = SEO_PREVIEW_ENTITY_KEYS.includes(entity.key);
  const sections = useMemo(() => {
    const list = [];
    for (const field of entity.fields) {
      if (field.type === "hidden") continue;
      const sectionName = field.section || "Details";
      let section = list.find((s) => s.name === sectionName);
      if (!section) {
        section = { name: sectionName, fields: [] };
        list.push(section);
      }
      section.fields.push(field);
    }
    return list;
  }, [entity]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && !saving) onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [saving, onClose]);

  function update(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function makeMediaHandlers(field) {
    const fileField = fileIdFieldFor(entity, field);
    return {
      onChange: (url) => {
        setValues((prev) => {
          const next = { ...prev, [field.name]: url };
          if (fileField) next[fileField] = "";
          return next;
        });
        setFieldErrors((prev) => {
          if (!prev[field.name]) return prev;
          const next = { ...prev };
          delete next[field.name];
          return next;
        });
      },
      onFileId: (id) => {
        if (!fileField) return;
        setValues((prev) => ({ ...prev, [fileField]: id || "" }));
      },
      onUploaded: (data) => {
        if (!data || entity.key !== "gallery") return;
        setValues((prev) => {
          const next = { ...prev };
          if (data.fileType === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(data.url || "")) next.media_type = "video";
          else if (data.fileType === "image") next.media_type = "image";
          if (data.thumbnailUrl) next.thumbnail_url = data.thumbnailUrl;
          if (data.width != null) next.width = String(data.width);
          if (data.height != null) next.height = String(data.height);
          if (data.duration != null) next.duration = String(data.duration);
          return next;
        });
        if (data.fileType === "video") {
          setFieldErrors((prev) => {
            const next = { ...prev };
            delete next.url;
            return next;
          });
        }
      },
      fileField,
    };
  }

  function renderField(field) {
    const id = `admin-field-${entity.key}-${field.name}`;
    const value = values[field.name];
    const err = fieldErrors[field.name];
    const tone = err ? ERR_TONE : OK_TONE;
    const inputClass = `${INPUT_BASE} ${tone}`;
    const describedBy = err ? `${id}-error` : field.help ? `${id}-help` : undefined;
    const common = { id, name: field.name, disabled: saving, "aria-invalid": Boolean(err), "aria-describedby": describedBy };

    if (field.type === "boolean") {
      return (
        <div key={field.name} className="sm:col-span-2">
          <label
            htmlFor={id}
            className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 transition hover:border-blue-200 hover:bg-blue-50/40"
          >
            <span>
              <span className="block text-[13.5px] font-extrabold text-slate-800">{field.label}</span>
              {field.help && <span className="mt-0.5 block text-[11.5px] font-semibold text-slate-500">{field.help}</span>}
            </span>
            <span className="relative mt-0.5 inline-flex shrink-0">
              <input
                {...common}
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => update(field.name, e.target.checked)}
                className="peer sr-only"
              />
              <span className="h-6 w-11 rounded-full bg-slate-300 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-blue-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-200" />
            </span>
          </label>
        </div>
      );
    }

    if (field.type === "richtext") {
      return (
        <div key={field.name} className="sm:col-span-2">
          <FieldLabel field={field} id={id} />
          <RichTextEditor
            value={typeof value === "string" ? value : ""}
            onChange={(v) => update(field.name, v)}
            disabled={saving}
          />
          <FieldError id={id} err={err} help={field.help} />
        </div>
      );
    }

    if (field.type === "image" || field.type === "upload") {
      const media = makeMediaHandlers(field);
      const isUpload = field.type === "upload";
      const linkedId = media.fileField ? values[media.fileField] || "" : "";
      return (
        <div key={field.name} className="sm:col-span-2">
          <FieldLabel field={field} id={id} />
          <MediaUploader
            value={typeof value === "string" ? value : ""}
            fileId={linkedId}
            onChange={media.onChange}
            onFileId={media.onFileId}
            onUploaded={media.onUploaded}
            accept={isUpload ? field.accept || "image/*,video/*" : IMAGE_ACCEPT}
            previewVideo={entity.key === "gallery" && values.media_type === "video"}
            disabled={saving}
          />
          <FieldError id={id} err={err} help={field.help} />
        </div>
      );
    }

    if (field.type === "textarea" || field.type === "lines" || field.type === "signs" || field.type === "json") {
      const isCode = field.type === "json";
      const placeholder =
        field.placeholder ||
        (field.type === "signs"
          ? "Low cooling | AC runs but does not cool the room"
          : field.type === "lines"
            ? "One item per line"
            : field.type === "json"
              ? "{}"
              : "");
      return (
        <div key={field.name} className="sm:col-span-2">
          <FieldLabel field={field} id={id} />
          <textarea
            {...common}
            rows={field.rows || (field.type === "lines" || field.type === "signs" ? 5 : 3)}
            value={value ?? ""}
            onChange={(e) => update(field.name, e.target.value)}
            placeholder={placeholder}
            maxLength={field.max && field.max <= 5000 ? field.max : undefined}
            spellCheck={!isCode}
            className={`${inputClass} resize-y leading-6 ${isCode ? "font-mono text-[12.5px]" : ""}`}
          />
          <FieldError id={id} err={err} help={field.help} />
          <FieldCounter field={field} value={value} />
        </div>
      );
    }

    if (field.type === "select") {
      const options = field.options || optionSets[field.optionsKey] || [];
      return (
        <div key={field.name}>
          <FieldLabel field={field} id={id} />
          <select
            {...common}
            value={value ?? ""}
            onChange={(e) => update(field.name, e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            {field.allowEmpty && <option value="">{field.emptyLabel || "None"}</option>}
            {options.map((option) => (
              <option key={String(option.value)} value={String(option.value)}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError id={id} err={err} help={field.help} />
        </div>
      );
    }

    if (field.type === "tags") {
      return (
        <div key={field.name}>
          <FieldLabel field={field} id={id} />
          <input
            {...common}
            type="text"
            value={value ?? ""}
            onChange={(e) => update(field.name, e.target.value)}
            placeholder={field.placeholder || "Tag one, tag two"}
            className={inputClass}
          />
          <FieldError id={id} err={err} help={field.help || "Separate keywords or tags with commas."} />
        </div>
      );
    }

    if (field.type === "number") {
      const isDecimal = Boolean(field.step);
      return (
        <div key={field.name}>
          <FieldLabel field={field} id={id} />
          <input
            {...common}
            type="number"
            inputMode={isDecimal ? "decimal" : "numeric"}
            step={isDecimal ? String(field.step) : "1"}
            min={typeof field.min === "number" ? field.min : undefined}
            max={typeof field.max === "number" ? field.max : undefined}
            value={value ?? ""}
            onChange={(e) => update(field.name, e.target.value)}
            placeholder={field.nullable ? "Optional" : "0"}
            className={inputClass}
          />
          <FieldError id={id} err={err} help={field.help} />
        </div>
      );
    }

    if (field.type === "datetime") {
      return (
        <div key={field.name}>
          <FieldLabel field={field} id={id} />
          <input
            {...common}
            type="datetime-local"
            value={value ?? ""}
            onChange={(e) => update(field.name, e.target.value)}
            className={inputClass}
          />
          <FieldError id={id} err={err} help={field.help || "Time is in IST. Leave blank to set automatically."} />
        </div>
      );
    }

    const type = field.type === "email" ? "email" : field.type === "tel" ? "tel" : field.type === "url" ? "url" : "text";
    const autoSlug = field.type === "slug" && field.autoFrom;
    return (
      <div key={field.name}>
        <FieldLabel field={field} id={id} />
        <input
          {...common}
          type={type}
          value={value ?? ""}
          onChange={(e) => update(field.name, e.target.value)}
          onBlur={(e) => {
            if (autoSlug && !e.target.value.trim() && values[field.autoFrom]) {
              update(field.name, slugifyClient(values[field.autoFrom]));
            }
          }}
          maxLength={field.max || undefined}
          placeholder={field.placeholder || (autoSlug ? "Auto-generated from title if left empty" : "")}
          autoComplete="off"
          className={inputClass}
        />
        <FieldError id={id} err={err} help={field.help} />
        <FieldCounter field={field} value={value} />
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");

    const payload = { ...values };
    if (row?.id) payload.id = row.id;
    for (const field of entity.fields) {
      if (field.type === "datetime" && payload[field.name]) {
        payload[field.name] = istInputToIso(payload[field.name]);
      }
    }

    try {
      const result = await saveEntity(entity.key, payload);
      if (!result?.ok) {
        setSaving(false);
        setError(result?.error || "Could not save changes. Please try again.");
        const nextFieldErrors = result?.fieldErrors || {};
        setFieldErrors(nextFieldErrors);
        if (Object.keys(nextFieldErrors).length) {
          requestAnimationFrame(() => {
            bodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
          });
        }
        return;
      }
      onSaved?.(result);
    } catch {
      setSaving(false);
      setError("Could not save changes. Check your connection and try again.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-[2px] sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose?.();
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="entity-form-title"
        tabIndex={-1}
        className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:max-h-[92vh] sm:rounded-3xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600">
              {row ? `Editing record #${row.id}` : "Create new record"}
            </p>
            <h2 id="entity-form-title" className="mt-0.5 text-[20px] font-black tracking-tight text-slate-900">
              {row ? `Edit ${entity.singular}` : `Add ${entity.singular}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => !saving && onClose?.()}
            disabled={saving}
            aria-label="Close form"
            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div ref={bodyRef} className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
            {hiddenFields.map((field) => (
              <input key={field.name} type="hidden" name={field.name} value={values[field.name] ?? ""} readOnly />
            ))}

            {error && (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-bold text-red-700">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {sections.map((section) => (
              <fieldset key={section.name} className="min-w-0">
                <legend className="mb-3 flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                  {section.name}
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">{section.fields.map(renderField)}</div>
              </fieldset>
            ))}

            {showSeoPreview && <SeoPreviewPanel entityKey={entity.key} values={values} />}
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
            <p className="hidden text-[11.5px] font-semibold text-slate-500 sm:block">
              Changes go live as soon as you save.
            </p>
            <div className="ml-auto flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => !saving && onClose?.()}
                disabled={saving}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-extrabold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-[13px] font-extrabold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {saving ? "Saving…" : row ? "Save changes" : `Create ${entity.singular.toLowerCase()}`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function FieldLabel({ field, id }) {
  return (
    <label htmlFor={id} className="mb-1.5 block text-[13px] font-extrabold text-slate-700">
      {field.label}
      {field.required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}

function FieldError({ id, err, help }) {
  if (err) {
    return (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[11.5px] font-extrabold text-red-600">
        {err}
      </p>
    );
  }
  if (!help) return null;
  return (
    <p id={`${id}-help`} className="mt-1.5 text-[11.5px] font-semibold leading-5 text-slate-500">
      {help}
    </p>
  );
}

const COUNTER_TONE = {
  empty: "text-slate-400",
  good: "text-emerald-600",
  warn: "text-amber-600",
  bad: "text-red-600",
};

function FieldCounter({ field, value }) {
  const counter = getSeoCounter(field.name, value);
  if (!counter) return null;
  return (
    <div className="mt-1.5 flex items-center justify-between gap-3 text-[11px] font-bold">
      <span className="text-slate-400">
        Recommended {counter.min}–{counter.max} characters
      </span>
      <span className={`shrink-0 tabular-nums ${COUNTER_TONE[counter.status] || COUNTER_TONE.empty}`}>
        {counter.length} characters
      </span>
    </div>
  );
}
