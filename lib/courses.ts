// To add a course, just add a new line.
export const CATEGORIES = [
  { id: "tally", name: "Tally & Accounting" },
  { id: "computer", name: "Computer Basics" },
  { id: "it", name: "IT & Web Skills" },
];

export type Course = { name: string; cat: string; icon: string; text: string; image?: string };

export const COURSES: Course[] = [
  { name: "Tally Prime (Basic)", cat: "tally", icon: "📒", text: "Learn company, ledger and voucher entry from the start.", image: "C:\Users\HP\Downloads\tally1.png" },
  { name: "Tally with GST", cat: "tally", icon: "🧾", text: "Sales and purchase entries with GST, plus reports.", image: "excel.png" },
  { name: "Advanced Tally", cat: "tally", icon: "📊", text: "Inventory, bank reconciliation, TDS and payroll basics." , image: "excel.png"},
  { name: "Advanced Excel", cat: "tally", icon: "📈", text: "Formulas, PivotTables and ways to understand data.", image: "excel.png" },
  { name: "GST Simulation", cat: "tally", icon: "🖥️", text: "Practise everyday GST work.", image: "excel.png" },
  { name: "E-Return Filing", cat: "tally", icon: "📤", text: "Learn how to file returns online.", image: "excel.png" },
  { name: "RS-CIT", cat: "computer", icon: "🎓", text: "A course in computer fundamentals.", image: "excel.png" },
  { name: "Basic Computer", cat: "computer", icon: "💻", text: "Learn to use a computer from zero.", image: "excel.png" },
  { name: "Office Automation", cat: "computer", icon: "🗂️", text: "Daily computer tasks used in offices." , image: "excel.png"},
  { name: "Hindi Typing", cat: "computer", icon: "⌨️", text: "Build speed and correct technique in Hindi typing.", image: "excel.png" },
  { name: "English Typing", cat: "computer", icon: "🔤", text: "Build speed and accuracy in English typing.", image: "excel.png" },
  { name: "Digital Marketing", cat: "it", icon: "📣", text: "Basics of online promotion and social media.", image: "excel.png" },
  { name: "Web Designing", cat: "it", icon: "🎨", text: "Design clean and easy-to-use websites.", image: "excel.png" },
  { name: "Web Development", cat: "it", icon: "🛠️", text: "Build websites that work.", image: "excel.png" },
  { name: "HTML, CSS & JavaScript", cat: "it", icon: "🌐", text: "The three core languages of the web.", image: "excel.png" },
];
