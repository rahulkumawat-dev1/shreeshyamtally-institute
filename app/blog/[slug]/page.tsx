import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { params: Promise<{ slug: string }> };

async function getPost(slug: string) {
  await connection();
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}

export async function generateMetadata({ params }: Props) {
  const post = await getPost((await params).slug);
  return post ? { title: post.seo_title || post.title, description: post.description } : {};
}

async function Article({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="sec post">
      {post.schema_json && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: post.schema_json.replace(/</g, "\\u003c") }} />}
      <h1>{post.title}</h1>
      {post.image && <img src={post.image} alt={post.title} style={{ maxWidth: "100%" }} />}
      {post.content.trim().startsWith("<")
        ? <div dangerouslySetInnerHTML={{ __html: post.content }} />
        : <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>}
    </article>
  );
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<p className="sec">Loading article...</p>}>
      <Article params={params} />
    </Suspense>
  );
}