import PageSchema from "@/components/PageSchema";
import { seo } from "../../lib/data";
import FaqList from "../../components/FaqList";

export const generateMetadata = () => seo("/faq", "FAQ | Shree Shyam Tally Institute, Bhankrota", "Common questions about courses, admission, fees and classes.");

export default function FaqPage() {
  return (
    <main>
      <PageSchema path="/faq" />
      <FaqList />
    </main>
  );
}
