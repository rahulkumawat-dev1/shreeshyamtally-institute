import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="settings" eyebrow="CONFIGURATION" title="Website settings" sub="Google Search Console and schema." singleton
      fields={[
        { key: "gsc_code", label: "Google Search Console code", help: "Paste only the value inside content=\"...\" of the google-site-verification tag." },
        { key: "schema_json", label: "Schema (JSON-LD)", type: "area", help: "Paste valid JSON-LD. It is added to every page." },
      ]}
    />
  );
}
