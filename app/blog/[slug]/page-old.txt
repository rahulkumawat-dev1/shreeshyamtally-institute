
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import DOMPurify from "isomorphic-dompurify";
import { BASE, get, type Post } from "../../../lib/data";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;

  const posts = await get<Post>(
    `posts?select=*&published=eq.true&slug=eq.${encodeURIComponent(slug)}`
  );

  return posts[0];
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const p = await find(params);

  return p
    ? {
        title: p.title,
        description: p.description,
        alternates: {
          canonical: `${BASE}/blog/${p.slug}`,
        },
        openGraph: {
          title: p.title,
          description: p.description,
          images: p.image ? [p.image] : [],
          type: "article",
        },
      }
    : {};
}

function isHtml(content: string) {
  return /<(h[1-6]|p|ul|ol|li|strong|em|table|blockquote|img|a)(\s|>|\/)/i.test(
    content
  );
}

function ArticleContent({ content }: { content: string }) {
  if (isHtml(content)) {
    const clean = DOMPurify.sanitize(content, {
      USE_PROFILES: { html: true },
    });

    return (
      <div
        className="article-rich-content"
        dangerouslySetInnerHTML={{ __html: clean }}
      />
    );
  }

  return (
    <div className="article-rich-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

async function Article({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.created_at,
    image: p.image || undefined,
    mainEntityOfPage: `${BASE}/blog/${p.slug}`,
  };

  return (
    <main className="article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="article-breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <a href="/blog">Blog</a>
        <span>/</span>
        <span>{p.title}</span>
      </div>

      <header className="article-header">
        <span className="article-category">TALLY & ACCOUNTING</span>

        <h1>{p.title}</h1>

        <p className="article-description">{p.description}</p>

        <div className="article-meta">
          <span>Shree Shyam Tally Institute</span>
          <span>•</span>
          <time dateTime={p.created_at}>
            {new Date(p.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>
      </header>

      {p.image && (
        <div className="article-hero-image">
          <img src={p.image} alt={p.title} />
        </div>
      )}

      <div className="article-layout">
        <aside className="article-sidebar">
          <div className="article-sidebar-card">
            <h3>About This Article</h3>
            <p>{p.description}</p>
            <a href="/courses" className="article-cta">
              Explore Courses →
            </a>
          </div>
        </aside>

        <article className="article-body">
          <ArticleContent content={p.content || ""} />

          <div className="article-end">
            <h2>Start Learning Today!</h2>
            <p>
              Interested in practical computer and accounting training?
              Connect with Shree Shyam Tally Institute of Learning,
              Bhankrota, Jaipur.
            </p>
            <a href="/contact" className="article-cta">
              Contact Our Institute →
            </a>
          </div>
        </article>
      </div>

      <section className="article-bottom">
        <h2>Continue Your Learning Journey</h2>
        <p>
          Explore Tally Prime, GST, Advanced Excel and other computer courses.
        </p>
        <a href="/blog" className="article-cta">
          Explore More Blogs →
        </a>
      </section>
    </main>
  );
}

export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="sec">Loading article...</p>}>
      <Article params={params} />
    </Suspense>
  );
}
