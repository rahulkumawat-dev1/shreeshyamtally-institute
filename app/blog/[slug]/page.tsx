import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BASE, get, type Post } from "../../../lib/data";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) =>
  (await get<Post>(`posts?published=eq.true&slug=eq.${encodeURIComponent((await params).slug)}`))[0];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.title, description: p.description, alternates: { canonical: `${BASE}/blog/${p.slug}` } } : {};
}

async function Article({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.created_at };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="pagehead"><h1>{p.title}</h1></section>
      {p.image && <img src={p.image} alt="" style={{ display: "block", maxWidth: 820, width: "100%", margin: "32px auto 0", borderRadius: 12 }} />}
      <article className="sec" style={{ maxWidth: 820, margin: "0 auto", whiteSpace: "pre-line" }}>
        {p.content.split(/\n\s*\n/).map((block, i) =>
          block.startsWith("## ") ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i} style={{ marginBottom: 18 }}>{block}</p>)}
      </article>
    </>
  );
}

export default function PostPage({ params }: Props) {
  return <main><Suspense fallback={<p className="sec">Loading…</p>}><Article params={params} /></Suspense></main>;
}
