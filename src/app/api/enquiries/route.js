import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;

const getBucket = () => {
  if (!globalThis.__samrajEnquiryBuckets) globalThis.__samrajEnquiryBuckets = new Map();
  return globalThis.__samrajEnquiryBuckets;
};

const isRateLimited = (key) => {
  const buckets = getBucket();
  const now = Date.now();
  const hits = (buckets.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    buckets.set(key, hits);
    return true;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 2000) {
    for (const [k, v] of buckets) {
      if (!v.some((t) => now - t < WINDOW_MS)) buckets.delete(k);
    }
  }
  return false;
};

const clean = (value, max, multiline = false) => {
  let s = typeof value === "string" ? value : value == null ? "" : String(value);
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\r\n?/g, "\n").trim();
  if (!multiline) s = s.replace(/\s+/g, " ");
  return s.slice(0, max);
};

const normalizePhone = (value) => {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
};

export async function POST(request) {
  const ip = (request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes or call us directly." }, { status: 429 });
  }

  const length = Number(request.headers.get("content-length") || 0);
  if (length > 12000) return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (clean(body.website, 80)) return NextResponse.json({ ok: true }, { status: 200 });

  const name = clean(body.name, 60);
  const phone = normalizePhone(body.phone);
  const email = clean(body.email, 160).toLowerCase();
  const area = clean(body.area, 80);
  const service = clean(body.service, 120);
  const acType = clean(body.acType, 40);
  const message = clean(body.message, 500, true);

  if (name.length < 2) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  if (!/^[6-9]\d{9}$/.test(phone)) return NextResponse.json({ ok: false, error: "Please enter a valid 10-digit mobile number." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  if (!service) return NextResponse.json({ ok: false, error: "Please choose a service." }, { status: 400 });

  const sb = createAdminClient();
  if (!sb) return NextResponse.json({ ok: false, error: "Booking is temporarily unavailable. Please call or WhatsApp us." }, { status: 503 });

  try {
    const { error } = await sb.from("enquiries").insert({
      name,
      phone,
      email: email || null,
      area: area || null,
      service,
      ac_type: acType || null,
      message: message || null,
      status: "new",
      source: "website",
    });
    if (error) return NextResponse.json({ ok: false, error: "Could not save your enquiry. Please call or WhatsApp us." }, { status: 500 });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save your enquiry. Please call or WhatsApp us." }, { status: 500 });
  }
}
