import { get } from "@/lib/data";

export default async function PageSchema({ path }: { path: string }) {
  const [row] = await get<{ schema_json: string | null }>(`pages?path=eq.${encodeURIComponent(path)}&select=*`);
  if (!row?.schema_json) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: row.schema_json.replace(/</g, "\\u003c") }} />;
}
