import Link from "next/link";
import LogoutButton from "./LogoutButton";

const nav = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/courses", label: "Courses", icon: "▤" },
  { href: "/admin/blog", label: "Blog posts", icon: "✎" },
  { href: "/admin/students", label: "Students", icon: "☺" },
  { href: "/admin/seo", label: "SEO manager", icon: "⌕" },
  { href: "/admin/settings", label: "Settings", icon: "⚙" },
];

export default function AdminShell({ children, email }: { children: React.ReactNode; email: string }) {
  return <div className="admin-shell"><aside className="admin-sidebar">
    <Link href="/admin" className="admin-brand"><span className="brand-mark small-mark">SS</span><span><b>Institute Admin</b><small>Website management</small></span></Link>
    <p className="nav-caption">WORKSPACE</p><nav className="admin-nav">{nav.map(item => <Link href={item.href} key={item.href}><span className="nav-icon">{item.icon}</span>{item.label}</Link>)}</nav>
    <div className="sidebar-bottom"><div className="user-chip"><div className="avatar">A</div><div><b>Administrator</b><small>{email}</small></div></div><LogoutButton /></div>
  </aside><main className="admin-main"><header className="admin-topbar"><span>Shree Shyam Tally Institute <span className="topbar-divider">/</span> Admin</span><Link href="/" target="_blank">View website ↗</Link></header>{children}</main></div>;
}
