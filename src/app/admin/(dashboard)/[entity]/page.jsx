import { notFound } from "next/navigation";
import { TriangleAlert } from "lucide-react";
import { getEntity } from "@/lib/admin/entities";
import { getEntityRows, getOptionSets } from "@/lib/admin/data";
import CrudManager from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { entity: key } = await params;
  const entity = getEntity(key);
  return {
    title: entity ? `${entity.label} | Admin | Samraj AC Service` : "Admin | Samraj AC Service",
    robots: { index: false, follow: false },
  };
}

export default async function AdminEntityPage({ params }) {
  const { entity: key } = await params;
  const entity = getEntity(key);
  if (!entity) notFound();

  const [{ rows, error }, optionSets] = await Promise.all([getEntityRows(entity), getOptionSets()]);

  return (
    <>
      {error && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-[13px] text-amber-900">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-extrabold">Could not load records</p>
            <p className="mt-0.5 font-semibold text-amber-800">{error}</p>
            <p className="mt-1 font-semibold text-amber-800">
              Check that the Supabase migrations are applied and the service role key is configured in .env.
            </p>
          </div>
        </div>
      )}
      <CrudManager entity={entity} initialRows={rows} optionSets={optionSets} />
    </>
  );
}
