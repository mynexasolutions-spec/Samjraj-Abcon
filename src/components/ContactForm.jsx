"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Loader2,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  Snowflake,
  User,
  Wrench,
} from "lucide-react";
import { WhatsAppIcon } from "./ui/Icons";

const acTypes = ["Split AC", "Window AC", "Inverter AC", "Cassette / Commercial", "Not sure"];
const limits = { name: 60, area: 80, message: 500 };

const field =
  "w-full rounded-xl border border-brand-100 bg-brand-50/40 py-3 pl-11 pr-4 text-sm font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-ink/40 hover:border-brand-300 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100";
const label = "mb-1.5 block text-sm font-extrabold text-ink";
const iconBox = "pointer-events-none absolute left-4 text-brand-500";

const clean = (value, max, multiline = false) =>
  (multiline ? value.replace(/\t/g, " ") : value.replace(/\s+/g, " "))
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);

export default function ContactForm({ services = [] }) {
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  function clearError(key) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    setStatus(null);
    const data = new FormData(e.currentTarget);
    const name = clean(String(data.get("name") ?? ""), limits.name);
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const area = clean(String(data.get("area") ?? ""), limits.area);
    const service = String(data.get("service") ?? "");
    const acType = String(data.get("acType") ?? "");
    const message = clean(String(data.get("message") ?? ""), limits.message, true);
    const website = String(data.get("website") ?? "");

    const next = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit mobile number.";
    if (!services.some((s) => s.title === service) && service !== "Other") next.service = "Please choose a service.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);

    let saved = false;
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, area, service, acType, message, website }),
        keepalive: true,
      });
      const result = await response.json().catch(() => null);
      saved = response.ok && Boolean(result?.ok);
    } catch {
      saved = false;
    } finally {
      setSubmitting(false);
    }

    if (saved) {
      form.reset();
      setErrors({});
      setStatus({
        type: "success",
        message: "Your enquiry has been sent successfully. Our booking team will contact you shortly.",
      });
    } else {
      setStatus({
        type: "warning",
        message: "We couldn't send your enquiry to the booking team. Please try again or call us directly.",
      });
    }
  }

  const err = (k) =>
    errors[k] && (
      <p id={`${k}-error`} role="alert" className="mt-1 text-xs font-bold text-red-600">
        {errors[k]}
      </p>
    );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_60px_-25px_rgb(10_42_107/0.35)] ring-1 ring-brand-100"
    >
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0f7a3f] via-[#128c4a] to-[#25d366] px-6 py-6 text-white sm:px-8">
        <div className="relative flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#128c4a] shadow-lg">
            <WhatsAppIcon className="h-8 w-8" />
          </span>
          <div>
            <h2 className="font-heading text-2xl font-black leading-tight sm:text-[1.7rem]">Book a Service</h2>
            <p className="mt-0.5 text-sm text-white/90">Fill the form and send your enquiry to our booking team.</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>
              Your Name <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <User className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={limits.name}
                placeholder="e.g. Rahul Sharma"
                onChange={() => clearError("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={field}
              />
            </div>
            {err("name")}
          </div>
          <div>
            <label htmlFor="phone" className={label}>
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <Phone className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={14}
                placeholder="10-digit number"
                onChange={() => clearError("phone")}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={field}
              />
            </div>
            {err("phone")}
          </div>
          <div>
            <label htmlFor="service" className={label}>
              Service <span className="text-red-600">*</span>
            </label>
            <div className="relative flex items-center">
              <Wrench className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <select
                id="service"
                name="service"
                defaultValue=""
                onChange={() => clearError("service")}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={`${field} select-themed`}
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
                <option>Other</option>
              </select>
            </div>
            {err("service")}
          </div>
          <div>
            <label htmlFor="acType" className={label}>
              AC Type
            </label>
            <div className="relative flex items-center">
              <Snowflake className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <select id="acType" name="acType" defaultValue="" className={`${field} select-themed`}>
                <option value="">Select (optional)</option>
                {acTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="area" className={label}>
              Area / Address
            </label>
            <div className="relative flex items-center">
              <MapPin className={`${iconBox} h-5 w-5`} aria-hidden="true" />
              <input
                id="area"
                name="area"
                autoComplete="street-address"
                maxLength={limits.area}
                placeholder="e.g. Pali Hill, Bandra West"
                className={field}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={label}>
              Problem / Message
            </label>
            <div className="relative">
              <MessageSquareText className={`${iconBox} top-3.5 h-5 w-5`} aria-hidden="true" />
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={limits.message}
                placeholder="Tell us what's wrong with your AC…"
                className={`${field} resize-y`}
              />
            </div>
          </div>
        </div>

        {status && (
          <div
            role={status.type === "warning" ? "alert" : "status"}
            aria-live="polite"
            className={`mt-5 flex flex-col gap-3 rounded-2xl border px-4 py-3.5 text-sm font-bold sm:flex-row sm:items-center sm:justify-between ${
              status.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-amber-200 bg-amber-50 text-amber-900"
            }`}
          >
            <span className="flex items-start gap-2.5">
              {status.type === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              )}
              <span className="leading-6">{status.message}</span>
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="shine mx-auto mt-7 flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 px-7 py-3.5 text-base font-extrabold text-white shadow-[0_14px_30px_-10px_rgb(13_71_176/0.55)] transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending enquiry…
            </>
          ) : (
            <>
              <Send className="h-5 w-5" aria-hidden="true" /> Send Enquiry
            </>
          )}
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          Your details are sent securely to our booking team through the admin panel.
        </p>
      </div>
    </form>
  );
}
