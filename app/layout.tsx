import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Quiz from "../components/Quiz"; // nayi line 1
import "./globals.css";

export const metadata: Metadata = {
  title: "Tally & Computer Courses in Bhankrota, Jaipur | Shree Shyam Tally Institute",
  description:
    "Learn Tally Prime, GST, Advanced Excel, RS-CIT, Digital Marketing, Web Designing, Web Development and Typing in Bhankrota, Jaipur. 3 and 6 month classroom courses.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Quiz /> {/* nayi line 2 */}
      </body>
    </html>
  );
}