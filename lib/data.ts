import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { COURSES, type Course } from "./courses";

export const BASE = "https://shreeshyamtally-institute.vercel.app";
export type Post = { slug: string; title: string; description: string; content: string; image?: string; created_at: string };

export async function get<T>(query: string): Promise<T[]> {
  "use cache";
  cacheLife("minutes"); // admin ke badlav lagbhag 1 minute me dikhte hain
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  try {
    const res = await fetch(`${url}/rest/v1/${query}`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY! } });
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
}

export async function seo(path: string, title: string, description: string): Promise<Metadata> {
  const [row] = await get<{ title: string; description: string }>(`pages?path=eq.${encodeURIComponent(path)}`);
  return { title: row?.title || title, description: row?.description || description, alternates: { canonical: BASE + path } };
}

export async function getCourses(): Promise<Course[]> {
  const rows = await get<Course>("courses?order=id");
  return rows.length ? rows : COURSES;
}
