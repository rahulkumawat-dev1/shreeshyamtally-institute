import PageSchema from "@/components/PageSchema";
import Link from "next/link";
import { get, seo, type Post } from "../../lib/data";

export const generateMetadata = () => seo("/blog", "Blog | Shree Shyam Tally Institute", "Articles on Tally, GST, Excel and computer skills.");

export default async function Blog() {
  const posts = await get<Post>("posts?published=eq.true&order=created_at.desc");
  return (
    <main>
      <PageSchema path="/blog" />
      <section className="pagehead"><h1>Blog</h1><p>Articles on Tally, GST, Excel and computer skills.</p></section>
      <section className="sec">
        {posts.length === 0 && <p>No articles yet.</p>}
        <div className="groups">
          {posts.map(p => (
            <article className="grp" key={p.slug}>{p.image && <img src={p.image} alt="" style={{ width: "100%", borderRadius: 8, marginBottom: 12 }} />}<h3>{p.title}</h3><p>{p.description}</p><Link className="more" href={`/blog/${p.slug}`}>Read article</Link></article>
          ))}
        </div>
      </section>
    </main>
  );
}
