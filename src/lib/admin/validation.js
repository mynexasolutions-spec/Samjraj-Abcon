import "server-only";
import sanitizeHtml from "sanitize-html";

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_HTML_TAGS = [
  "h2", "h3", "h4", "p", "br", "hr", "strong", "b", "em", "i", "u", "s", "blockquote",
  "ul", "ol", "li", "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "code", "pre",
];

const HTML_OPTIONS = {
  allowedTags: ALLOWED_HTML_TAGS,
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    th: ["colspan", "rowspan"],
    td: ["colspan", "rowspan"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
  },
};

export const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const cleanString = (value, multiline = false) => {
  let s = typeof value === "string" ? value : value == null ? "" : String(value);
  s = s.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS, "");
  if (!multiline) s = s.replace(/\s+/g, " ");
  else s = s.replace(/\n{3,}/g, "\n\n");
  return s.trim();
};

const isRelative = (value) => value.startsWith("/") && !value.startsWith("//");
const isHttp = (value) => /^https?:\/\//i.test(value);
const isSafeAsset = (value) => isRelative(value) || isHttp(value);
const isSafeHref = (value) => isSafeAsset(value) || value.startsWith("#") || /^(mailto:|tel:)/i.test(value);

const toArray = (value, splitter) => {
  if (Array.isArray(value)) return value;
  const s = typeof value === "string" ? value : value == null ? "" : String(value);
  return s.split(splitter);
};

function parseField(field, rawValue, raw, optionSets, fieldErrors) {
  const fail = (msg) => {
    fieldErrors[field.name] = msg;
    return null;
  };
  const type = field.type;
  const max = field.max || 300;

  if (type === "boolean") {
    if (rawValue === undefined || rawValue === null || rawValue === "") return Boolean(field.default ?? false);
    return rawValue === true || rawValue === "true" || rawValue === "on" || rawValue === 1 || rawValue === "1";
  }

  if (type === "hidden") {
    return cleanString(rawValue, false).slice(0, 300);
  }

  if (type === "number") {
    if (rawValue === "" || rawValue === null || rawValue === undefined) {
      if (field.nullable) return null;
      return field.default ?? 0;
    }
    const n = Number(rawValue);
    if (!Number.isFinite(n)) return fail(`${field.label} must be a number.`);
    if (field.step) {
      return Number(n.toFixed(2));
    }
    if (!Number.isInteger(n)) return fail(`${field.label} must be a whole number.`);
    if (field.min !== undefined && n < field.min) return fail(`${field.label} must be at least ${field.min}.`);
    if (field.max !== undefined && n > field.max) return fail(`${field.label} must be at most ${field.max}.`);
    return n;
  }

  if (type === "datetime") {
    const s = cleanString(rawValue, false);
    if (!s) return null;
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return fail(`${field.label} must be a valid date.`);
    return d.toISOString();
  }

  if (type === "json") {
    let value = rawValue;
    if (typeof value === "string") {
      const s = value.trim();
      if (!s) {
        if (field.name === "locality_groups") return [];
        if (field.name === "whatsapp_messages") return {};
        return null;
      }
      try {
        value = JSON.parse(s);
      } catch {
        return fail(`${field.label} must be valid JSON.`);
      }
    }
    if (value === undefined || value === null) return null;
    if (typeof value !== "object") return fail(`${field.label} must be a JSON object or array.`);
    return value;
  }

  if (type === "tags") {
    const items = toArray(rawValue, /[,\n]/)
      .map((v) => cleanString(v, false))
      .filter(Boolean);
    const unique = [...new Set(items)].slice(0, 50);
    if (unique.some((v) => v.length > 160)) return fail(`${field.label} items must be 160 characters or fewer.`);
    return unique;
  }

  if (type === "lines") {
    const items = toArray(rawValue, /\r?\n/)
      .map((v) => cleanString(v, false))
      .filter(Boolean)
      .slice(0, 80);
    if (items.some((v) => v.length > 600)) return fail(`${field.label} items must be 600 characters or fewer.`);
    return items;
  }

  if (type === "signs") {
    const rawItems = Array.isArray(rawValue) ? rawValue : toArray(rawValue, /\r?\n/);
    const items = [];
    for (const item of rawItems) {
      if (item && typeof item === "object") {
        const title = cleanString(item.title, false).slice(0, 160);
        const text = cleanString(item.text, false).slice(0, 500);
        if (title) items.push({ title, text });
        continue;
      }
      const line = cleanString(item, false);
      if (!line) continue;
      const idx = line.indexOf("|");
      const title = (idx >= 0 ? line.slice(0, idx) : line).trim().slice(0, 160);
      const text = (idx >= 0 ? line.slice(idx + 1) : "").trim().slice(0, 500);
      if (title) items.push({ title, text });
    }
    return items.slice(0, 30);
  }

  if (type === "richtext") {
    const rawString = typeof rawValue === "string" ? rawValue : rawValue == null ? "" : String(rawValue);
    if (rawString.length > max) return fail(`${field.label} must be ${max} characters or fewer.`);
    const cleaned = sanitizeHtml(rawString, HTML_OPTIONS).trim();
    return cleaned || "";
  }

  let value = cleanString(rawValue, type === "textarea");
  if (value.length > max) return fail(`${field.label} must be ${max} characters or fewer.`);

  if (type === "slug") {
    if (!value && field.autoFrom) value = slugify(raw[field.autoFrom]);
    else value = slugify(value);
    if (!value) {
      if (field.required) return fail(`${field.label} is required.`);
      return "";
    }
    if (!SLUG_RE.test(value)) return fail(`${field.label} can only contain lowercase letters, numbers and hyphens.`);
    return value;
  }

  if (type === "select") {
    const options = field.options || optionSets[field.optionsKey] || [];
    if (!value) {
      if (field.required) return fail(`${field.label} is required.`);
      return field.allowEmpty ? null : "";
    }
    const match = options.find((o) => String(o.value) === value);
    if (!match) return fail(`Choose a valid option for ${field.label}.`);
    if (field.optionsKey || field.name === "rating") {
      const n = Number(value);
      return Number.isFinite(n) ? n : value;
    }
    return value;
  }

  if (type === "image" || type === "upload") {
    if (!value) return "";
    if (!isSafeAsset(value)) return fail(`${field.label} must be an uploaded file or a valid https:// or /path URL.`);
    return value;
  }

  if (type === "url") {
    if (!value) return "";
    if (!isSafeHref(value)) return fail(`${field.label} must be a valid URL.`);
    return value;
  }

  if (type === "email") {
    if (!value) return "";
    if (!EMAIL_RE.test(value)) return fail(`${field.label} must be a valid email address.`);
    return value;
  }

  if (type === "tel") {
    if (!value) return "";
    const cleaned = value.replace(/[^\d+\-\s()]/g, "").trim();
    if (cleaned.replace(/\D/g, "").length < 5) return fail(`${field.label} must be a valid phone number.`);
    return cleaned;
  }

  if (type === "text" || type === "textarea") {
    if (value && (field.name.endsWith("_href") || field.name === "canonical_url")) {
      if (!isSafeHref(value)) return fail(`${field.label} must be a valid link.`);
    }
    if (!value && field.required) return fail(`${field.label} is required.`);
    return value;
  }

  if (!value && field.required) return fail(`${field.label} is required.`);
  return value;
}

export function parseEntityPayload(entity, raw, optionSets) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const fieldErrors = {};
  const values = {};
  let firstError = null;

  for (const field of entity.fields) {
    const value = parseField(field, source[field.name], source, optionSets, fieldErrors);
    values[field.name] = value;
    if (!firstError && fieldErrors[field.name]) firstError = fieldErrors[field.name];
    if (!firstError && field.required && (value === "" || value === null || value === undefined)) {
      const msg = `${field.label} is required.`;
      fieldErrors[field.name] = msg;
      firstError = msg;
    }
  }

  if (firstError) {
    return { ok: false, values, fieldErrors, error: firstError };
  }
  return { ok: true, values, fieldErrors: {}, error: null };
}
