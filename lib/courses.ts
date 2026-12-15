// To add a course, just add a new line.
export const CATEGORIES = [
  { id: "tally", name: "Tally & Accounting" },
  { id: "computer", name: "Computer Basics" },
  { id: "it", name: "IT & Web Skills" },
];

export type Course = { name: string; cat: string; icon: string; text: string };

export const COURSES: Course[] = [
  { name: "Tally Prime (Basic)", cat: "tally", icon: "📒", text: "Learn company, ledger and voucher entry from the start." },
  { name: "Tally with GST", cat: "tally", icon: "🧾", text: "Sales and purchase entries with GST, plus reports." },
  { name: "Advanced Tally", cat: "tally", icon: "📊", text: "Inventory, bank reconciliation, TDS and payroll basics." },
  { name: "Advanced Excel", cat: "tally", icon: "📈", text: "Formulas, PivotTables and ways to understand data." },
  { name: "GST Simulation", cat: "tally", icon: "🖥️", text: "Practise everyday GST work." },
  { name: "E-Return Filing", cat: "tally", icon: "📤", text: "Learn how to file returns online." },
  { name: "RS-CIT", cat: "computer", icon: "🎓", text: "A course in computer fundamentals." },
  { name: "Basic Computer", cat: "computer", icon: "💻", text: "Learn to use a computer from zero." },
  { name: "Office Automation", cat: "computer", icon: "🗂️", text: "Daily computer tasks used in offices." },
  { name: "Hindi Typing", cat: "computer", icon: "⌨️", text: "Build speed and correct technique in Hindi typing." },
  { name: "English Typing", cat: "computer", icon: "🔤", text: "Build speed and accuracy in English typing." },
  { name: "Digital Marketing", cat: "it", icon: "📣", text: "Basics of online promotion and social media." },
  { name: "Web Designing", cat: "it", icon: "🎨", text: "Design clean and easy-to-use websites." },
  { name: "Web Development", cat: "it", icon: "🛠️", text: "Build websites that work." },
  { name: "HTML, CSS & JavaScript", cat: "it", icon: "🌐", text: "The three core languages of the web." },
];
