import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Quiz from "../components/Quiz";
import { BASE, get, seo } from "../lib/data";
import "./globals.css";

type Settings = { gsc_code: string; schema_json: string };

export async function generateMetadata(): Promise<Metadata> {
  const [s] = await get<Settings>("settings");
  return {
    ...(await seo("/", "Shree Shyam Tally Institute | Computer Courses in Jaipur",
      "Learn Tally Prime with GST, Advanced Excel, RS-CIT, Basic Computer and accounting courses at Shree Shyam Tally Institute, Bhankrota, Jaipur. Join today!")),
    metadataBase: new URL(BASE),
    verification: s?.gsc_code ? { google: s.gsc_code } : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [s] = await get<Settings>("settings");
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {s?.schema_json && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: s.schema_json.replace(/</g, "\\u003c") }} />}
        <Suspense><Header /></Suspense>
        {children}
        <Footer />
        <Quiz />
      </body>
    </html>
  );
}
