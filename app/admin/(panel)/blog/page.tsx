import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="posts" eyebrow="CONTENT" title="Blog posts" sub="Write articles. Published posts appear on /blog." addLabel="New post"
      slugFrom="title"
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "URL slug", required: true, help: "Example: what-is-gst" },
        { key: "seo_title", label: "SEO title (khaali ho to Title lagega)" },
        { key: "description", label: "SEO description" },
        { key: "schema_json", label: "Schema (JSON-LD)", type: "area" },
        { key: "image", label: "Cover image", type: "image" },
{ key: "content", label: "Article", type: "area" },
        { key: "published", label: "Published", type: "check" },
      ]}
    />
  );
}
