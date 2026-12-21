import Manager from "@/components/admin/Manager";

export default function Page() {
  return (
    <Manager
      table="students" eyebrow="PEOPLE" title="Students" sub="Student records, sirf admin dekh sakta hai." addLabel="Add student"
      titleKey="name" subKey="phone"
      fields={[
        { key: "name", label: "Name", required: true },
        { key: "phone", label: "Phone" },
        { key: "course", label: "Course" },
        { key: "joined", label: "Joining date" },
        { key: "notes", label: "Notes (fees, batch)", type: "area" },
      ]}
    />
  );
}
