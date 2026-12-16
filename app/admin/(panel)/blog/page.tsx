import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="posts" eyebrow="CONTENT" title="Blog posts" sub="Write articles. Published posts appear on /blog." addLabel="New post"
      slugFrom="title"
      fields={[
        { key: "title", label: "Title", required: true },
        { key: "slug", label: "URL slug", required: true, help: "Example: what-is-gst" },
        { key: "description", label: "SEO description" },
        { key: "image", label: "Cover image", type: "image" },
{
  key: "content",
  label: "Article",
  type: "area",
  help: "Use Markdown: ## Heading, ### Subheading, **Bold**, *Italic*, - Bullet, 1. Numbered list, [Link](URL)."
},
        { key: "published", label: "Published", type: "check" },
      ]}
    />
  );
}
