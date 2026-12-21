"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// purani Markdown posts ko editor ke liye HTML banata hai
const toHtml = (v: string) => !v || v.trim().startsWith("<") ? v : renderToStaticMarkup(<ReactMarkdown remarkPlugins={[remarkGfm]}>{v}</ReactMarkdown>);

export type Field = { key: string; label: string; type?: "area" | "select" | "check" | "image"; options?: string[]; required?: boolean; help?: string };
type Row = Record<string, any>;
type Props = {
  table: string; eyebrow: string; title: string; sub: string; addLabel?: string;
  fields: Field[]; titleKey?: string; subKey?: string; singleton?: boolean; slugFrom?: string;
};

const css = `
.mg-bar{display:flex;gap:12px;margin-bottom:16px}.mg-bar input{flex:1}
.mg-form{display:grid;gap:14px;padding:22px}.mg-form label{display:grid;gap:6px;font-size:13px;font-weight:600}
.mg-form input:not([type=checkbox]),.mg-form select,.mg-form textarea,.mg-bar input{padding:11px 13px;border:1px solid #d5e2f5;border-radius:10px;font:inherit;background:#fff;width:100%}
.mg-form small{font-weight:400;color:#6a7a96}
.blog-editor-area ul{list-style:disc}.blog-editor-area ol{list-style:decimal}.blog-editor-area blockquote{border-left:4px solid #29D9FF;padding-left:14px}.mg-tip{background:#fff7e6;border:1px solid #f3d9a4;border-radius:10px;padding:10px 12px;font-size:13px}
.mg-row{display:flex;align-items:center;gap:14px;padding:14px 18px;border-top:1px solid #e6edf7}
.mg-row img{width:64px;height:44px;object-fit:cover;border-radius:8px;background:#eef2f9}
.mg-row div{flex:1;min-width:0}.mg-row b{display:block}.mg-row small{color:#6a7a96}
.mg-btn{border:1px solid #d5e2f5;background:#fff;border-radius:8px;padding:8px 12px;font-weight:600;cursor:pointer}
.mg-del{color:#c0392b}.mg-msg{margin-bottom:14px;font-weight:700;color:#176b3a}.mg-msg.err{color:#c0392b}
.blog-editor {
  border: 1px solid #d5e2f5;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
}

.blog-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding: 12px;
  background: #f5f8ff;
  border-bottom: 1px solid #d5e2f5;
}

.blog-editor-area {
  min-height: 450px;
  padding: 22px;
  outline: none;
  color: #263449;
  font-size: 16px;
  line-height: 1.8;
}

.blog-editor-area h1 {
  font-size: 32px;
  color: #071a52;
}

.blog-editor-area h2 {
  font-size: 26px;
  color: #071a52;
}

.blog-editor-area h3 {
  font-size: 21px;
  color: #123b80;
}

.blog-editor-area p {
  margin-bottom: 16px;
}

.blog-editor-area ul,
.blog-editor-area ol {
  padding-left: 28px;
}

.blog-editor-area img {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
}

.blog-editor-area table {
  width: 100%;
  border-collapse: collapse;
}

.blog-editor-area th,
.blog-editor-area td {
  border: 1px solid #d5e2f5;
  padding: 10px;
}
`;

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function tips(table: string, r: Row) {
  const out: string[] = [];
  if (table === "posts" || table === "pages") {
    const t = (r.title || "").length, d = (r.description || "").length;
    if (t < 30 || t > 60) out.push(`SEO title is ${t} characters. Aim for about 30 to 60.`);
    if (d < 70 || d > 160) out.push(`Description is ${d} characters. Aim for about 70 to 160.`);
  }
  if (table === "posts") {
    if ((r.content || "").split(/\s+/).filter(Boolean).length < 300) out.push("Article is short. Cover the topic in more detail.");
    if (!/^## |<h2/m.test(r.content || "")) out.push("Add H2 subheadings.");
  }
  return out;
}

function BlogEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({ link: false, underline: false }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { target: "_blank", rel: "noopener noreferrer" },
      }),
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: toHtml(value),
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "blog-editor-area",
        spellcheck: "true",
      },
    },
  });

  if (!editor) return <p>Loading editor...</p>;

  const btn = (label: string, action: () => void, active = false) => (
    <button
      type="button"
      className="mg-btn"
      style={{
        background: active ? "#071a52" : "#fff",
        color: active ? "#fff" : "#071a52",
      }}
      onClick={action}
    >
      {label}
    </button>
  );

  return (
    <div className="blog-editor">
      <div className="blog-toolbar">
        {btn("Paragraph", () => editor.chain().focus().setParagraph().run(), editor.isActive("paragraph"))}
        {btn("Line", () => editor.chain().focus().setHorizontalRule().run())}
        {btn("H1", () => editor.chain().focus().toggleHeading({ level: 1 }).run(), editor.isActive("heading", { level: 1 }))}
        {btn("H2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 }))}
        {btn("H3", () => editor.chain().focus().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 }))}
        {btn("B", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"))}
        {btn("I", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"))}
        {btn("U", () => editor.chain().focus().toggleUnderline().run(), editor.isActive("underline"))}
        {btn("• List", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
        {btn("1. List", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
        {btn("Quote", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}

        {btn("Link", () => {
          const url = window.prompt("Enter link URL:");
          if (url) editor.chain().focus().setLink({ href: url }).run();
        })}

        {btn("Remove Link", () => editor.chain().focus().unsetLink().run())}

        {btn("Image", () => {
          const url = window.prompt("Enter image URL:");
          if (url) editor.chain().focus().setImage({ src: url, alt: "Blog image" }).run();
        })}

        {btn("Table", () => editor.chain().focus().insertTable({
          rows: 3,
          cols: 3,
          withHeaderRow: true,
        }).run())}

        {btn("Undo", () => editor.chain().focus().undo().run())}
        {btn("Redo", () => editor.chain().focus().redo().run())}
      </div>

      <EditorContent editor={editor} />
      <p style={{ fontSize: 12, color: "#718096", marginTop: 8 }}>
        Select text and use the toolbar to format your article.
      </p>
    </div>
  );
}

export default function Manager({ table, eyebrow, title, sub, addLabel, fields, titleKey = "title", subKey, singleton, slugFrom }: Props) {
  const db = useMemo(() => createClient(), []);
  const [rows, setRows] = useState<Row[]>([]);
  const [edit, setEdit] = useState<Row | null>(singleton ? {} : null);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState<[string, boolean] | null>(null);
  const [busy, setBusy] = useState(false);
  const say = (m: string, err = false) => setMsg([m, err]);

  async function load() {
    const { data, error } = await db.from(table).select("*").order("id");
    if (error) return say(error.message, true);
    setRows(data ?? []);
    if (singleton) setEdit(data?.[0] ?? {});
  }
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const set = (key: string, value: unknown) => {
    const next = { ...edit, [key]: value };
    if (slugFrom === key && !edit?.id && !edit?.slugTouched) next.slug = slugify(String(value));
    if (key === "slug") next.slugTouched = true;
    setEdit(next);
  };

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!edit) return;
    const { slugTouched, ...row } = edit;
    void slugTouched;
    if (row.schema_json) { try { JSON.parse(row.schema_json); } catch { return say("Schema is not valid JSON.", true); } }
    if (singleton) row.id = 1;
    setBusy(true);
    const { error } = await db.from(table).upsert(row);
    setBusy(false);
    if (error) return say(error.message, true);
    say("Saved. The website updates in about a minute.");
    if (!singleton) setEdit(null);
    load();
  }

  async function remove(id: number) {
    if (!window.confirm("Delete this item?")) return;
    const { error } = await db.from(table).delete().eq("id", id);
    if (error) return say(error.message, true);
    say("Deleted.");
    load();
  }

  async function upload(key: string, file?: File) {
    if (!file) return;
    setBusy(true);
    const path = `${table}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]+/g, "-")}`;
    const { error } = await db.storage.from("images").upload(path, file);
    setBusy(false);
    if (error) return say(error.message, true);
    set(key, db.storage.from("images").getPublicUrl(path).data.publicUrl);
  }

  const list = rows.filter(r => String(r[titleKey] ?? "").toLowerCase().includes(q.toLowerCase()));
  const imageKey = fields.find(f => f.type === "image")?.key;

  return (
    <div className="admin-page">
      <style>{css}</style>
      <div className="page-heading">
        <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{sub}</p></div>
        {!singleton && !edit && <button className="primary-btn" onClick={() => { setEdit({}); setMsg(null); }}>＋ {addLabel ?? "Add"}</button>}
      </div>
      {msg && <p className={"mg-msg" + (msg[1] ? " err" : "")} role="status">{msg[0]}</p>}

      {edit && (
        <form className="panel mg-form" onSubmit={save}>
         
{fields.map(f => (
  <div key={f.key} style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600 }}>
    {f.label}

    {table === "posts" && f.key === "content" ? (
      <BlogEditor
        key={`blog-${edit.id ?? "new"}`}
        value={edit[f.key] ?? ""}
        onChange={(html) => set(f.key, html)}
      />
    ) : f.type === "area" ? (
      <textarea
        rows={12}
        value={edit[f.key] ?? ""}
        onChange={(e) => set(f.key, e.target.value)}
      />
    ) : f.type === "select" ? (
      <select
        value={edit[f.key] ?? ""}
        required
        onChange={e => set(f.key, e.target.value)}
      >
        <option value="">Choose…</option>
        {f.options!.map(o => <option key={o}>{o}</option>)}
      </select>
    ) : f.type === "check" ? (
      <input
        type="checkbox"
        style={{ width: 22, height: 22 }}
        checked={!!edit[f.key]}
        onChange={e => set(f.key, e.target.checked)}
      />
    ) : f.type === "image" ? (
      <>
        {edit[f.key] && String(edit[f.key]).startsWith("http") && (
          <img
            src={edit[f.key]}
            alt=""
            style={{ width: 200, borderRadius: 10 }}
          />
        )}
        <input
          type="file"
          accept="image/*"
          onChange={e => upload(f.key, e.target.files?.[0])}
        />
        <input
          placeholder="or paste an image link"
          value={edit[f.key] ?? ""}
          onChange={e => set(f.key, e.target.value)}
        />
      </>
    ) : (
      <input
        value={edit[f.key] ?? ""}
        required={f.required}
        onChange={e => set(f.key, e.target.value)}
      />
    )}

    {f.help && <small>{f.help}</small>}
  </div>
))}
                   {tips(table, edit).map(t => <p className="mg-tip" key={t}>💡 {t}</p>)}
          <div style={{ display: "flex", gap: 10 }}>
            <button className="primary-btn" disabled={busy}>{busy ? "Please wait…" : edit.id || singleton ? "Save changes" : "Add"}</button>
            {!singleton && <button type="button" className="mg-btn" onClick={() => setEdit(null)}>Cancel</button>}
          </div>
        </form>
      )}

      {!singleton && (
        <section className="panel" style={{ marginTop: 20, padding: 0 }}>
          <div className="mg-bar" style={{ padding: 18, marginBottom: 0 }}><input placeholder="Search…" aria-label="Search" value={q} onChange={e => setQ(e.target.value)} /></div>
          {list.length === 0 && <p className="muted" style={{ padding: 22 }}>Nothing here yet.</p>}
          {list.map(r => (
            <div className="mg-row" key={r.id}>
              {imageKey && r[imageKey]?.startsWith?.("http") && <img src={r[imageKey]} alt="" />}
              <div><b>{r[titleKey]}</b>{subKey && <small>{r[subKey]}</small>}{table === "posts" && <small>{r.published ? " Published" : " Draft"}</small>}</div>
              <button className="mg-btn" onClick={() => { setEdit({ ...r, slugTouched: true }); setMsg(null); window.scrollTo(0, 0); }}>Edit</button>
              <button className="mg-btn mg-del" onClick={() => remove(r.id)}>Delete</button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
