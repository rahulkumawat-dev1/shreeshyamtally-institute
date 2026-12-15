import type { Metadata } from "next";
import FaqList from "../../components/FaqList";

export const metadata: Metadata = {
  title: "FAQ | Shree Shyam Tally Institute, Bhankrota",
  description: "Common questions about courses, admission, fees and classes.",
};

export default function FaqPage() {
  return (
    <main>
      <FaqList />
    </main>
  );
}
