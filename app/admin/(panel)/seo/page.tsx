import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="pages" eyebrow="SEARCH" title="SEO manager" sub="Set the title and description Google shows for each page." addLabel="Add page SEO"
      titleKey="path" subKey="title"
      fields={[
        { key: "path", label: "Page path", type: "select", options: ["/", "/courses", "/about", "/faq", "/contact", "/blog"] },
        { key: "title", label: "SEO title" },
        { key: "description", label: "SEO description" },
        { key: "schema_json", label: "Schema (JSON-LD)", type: "area", help: "Sirf { se } tak JSON paste karein, <script> tag nahi." },
      ]}
    />
  );
}
