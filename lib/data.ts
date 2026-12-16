
import type { Metadata } from "next";
import { COURSES, type Course } from "./courses";

export const BASE = "https://shreeshyamtally-institute.vercel.app";

export type Post = {
  slug: string;
  title: string;
  description: string;
  content: string;
  image?: string;
  created_at: string;
};

export async function get<T>(query: string): Promise<T[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.error("Supabase URL or ANON KEY is missing.");
    return [];
  }

  try {
    const res = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/${query}`,
      {
        cache: "no-store",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
      }
    );

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Supabase API Error:", res.status, errorText);
      return [];
    }

    return await res.json();
  } catch (error) {
    console.error("Supabase Fetch Error:", error);
    return [];
  }
}

export async function seo(
  path: string,
  title: string,
  description: string
): Promise<Metadata> {
  const [row] = await get<{
    title: string;
    description: string;
  }>(`pages?path=eq.${encodeURIComponent(path)}&select=*`);

  return {
    title: row?.title || title,
    description: row?.description || description,
    alternates: {
      canonical: BASE + path,
    },
  };
}

export async function getCourses(): Promise<Course[]> {
  const rows = await get<Course>("courses?order=id&select=*");
  return rows.length ? rows : COURSES;
}
