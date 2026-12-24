import { requireAdmin } from "@/lib/auth";
import { ADMIN_NAV, ENTITIES } from "@/lib/admin/entities";
import { getNewEnquiryCount } from "@/lib/admin/data";
import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin | Samraj AC Service",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }) {
  const admin = await requireAdmin();
  const newEnquiries = await getNewEnquiryCount();

  const nav = ADMIN_NAV.map((group) => ({
    label: group.label,
    items: group.items.map((item) => {
      const entityKey = item.href.replace("/admin/", "");
      const entity = ENTITIES[entityKey];
      return { ...item, icon: item.icon || entity?.icon || "file" };
    }),
  }));

  return (
    <AdminShell nav={nav} user={admin} newEnquiries={newEnquiries}>
      {children}
    </AdminShell>
  );
}
