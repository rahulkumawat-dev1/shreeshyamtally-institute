import type { MetadataRoute } from "next";
import { BASE, get, type Post } from "../lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await get<Post>("posts?published=eq.true");
  return [...["", "/courses", "/about", "/faq", "/contact", "/blog"], ...posts.map(p => `/blog/${p.slug}`)].map(path => ({ url: BASE + path }));
}
