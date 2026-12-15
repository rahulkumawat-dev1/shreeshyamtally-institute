import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="courses" eyebrow="CONTENT" title="Courses" sub="Add, edit or delete the courses shown on your website." addLabel="Add course"
      titleKey="name" subKey="cat"
      fields={[
        { key: "name", label: "Course name", required: true },
        { key: "cat", label: "Category", type: "select", options: ["tally", "computer", "it"], help: "tally = Tally & Accounting, computer = Computer Basics, it = IT & Web Skills" },
        { key: "text", label: "Short description" },
        { key: "image", label: "Course image", type: "image" },
      ]}
    />
  );
}
