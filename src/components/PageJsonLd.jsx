import { getSeoSetting } from "@/lib/queries";
import { jsonLdString } from "@/lib/seo";
import { normalizeStructuredData } from "@/lib/seo-health";

export default async function PageJsonLd({ pageKey }) {
  if (!pageKey) return null;
  const seo = await getSeoSetting(pageKey);
  const normalized = normalizeStructuredData(seo?.structuredData);
  if (!normalized.ok || normalized.nodes.length === 0) return null;

  return (
    <>
      {normalized.nodes.map((node, index) => (
        <script
          key={`${pageKey}-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(node) }}
        />
      ))}
    </>
  );
}
