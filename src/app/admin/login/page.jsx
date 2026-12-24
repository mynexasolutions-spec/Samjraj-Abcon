import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAdminUser } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Admin Login | Samraj AC Service",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({ searchParams }) {
  const admin = await getAdminUser();
  const params = await searchParams;
  const nextRaw = typeof params?.next === "string" ? params.next : "/admin";
  const next = nextRaw.startsWith("/admin") && !nextRaw.startsWith("//") ? nextRaw : "/admin";

  if (admin) redirect(next);

  return (
    <div className="admin-root relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f2f6fd] px-5 py-10 text-slate-800 sm:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgb(196_220_253_/_0.52),transparent_36%),linear-gradient(145deg,#f7faff_0%,#eef5fd_52%,#f7fbff_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-1/3 h-80 w-80 rounded-full bg-brand-200/45 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 bottom-1/4 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />

      <main className="relative w-full max-w-[468px]">
        <div className="relative rounded-[22px] border border-white bg-white p-6 shadow-[0_28px_80px_-32px_rgb(10_42_107_/_0.38)] sm:p-9">
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-1.5 w-[calc(100%-3rem)] -translate-x-1/2 rounded-t-full bg-gradient-to-r from-brand-900 via-brand-600 to-sky-400 sm:w-[calc(100%-4.5rem)]" />

          <div className="mb-8 text-center">
            <Link href="/" aria-label="Samraj AC Service home" className="mx-auto mb-5 inline-flex rounded-full transition hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/30">
              <Image
                src="/images/logo-v5.webp"
                alt="Samraj AC Service"
                width={512}
                height={512}
                priority
                className="h-[92px] w-[92px] rounded-full object-contain shadow-[0_14px_35px_-18px_rgb(47_127_240_/_0.8)] sm:h-[104px] sm:w-[104px]"
              />
            </Link>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-brand-700">Samraj AC Service</p>
            <h1 className="mt-2 font-heading text-[26px] font-black tracking-tight text-slate-900 sm:text-[29px]">Admin Dashboard</h1>
            <p className="mt-1 text-[14px] font-semibold text-slate-500">Management portal</p>
          </div>

          <LoginForm next={next} />
        </div>

        <p className="mt-6 text-center text-[13px] font-semibold text-slate-500">
          Authorised staff only ·{" "}
          <Link href="/" className="text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-brand-800">
            Return to website
          </Link>
        </p>
      </main>
    </div>
  );
}
