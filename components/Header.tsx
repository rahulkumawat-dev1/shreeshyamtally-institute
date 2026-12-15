"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["Home", "/"], ["Courses", "/courses"], ["About", "/about"], ["FAQ", "/faq"], ["Blog", "/blog"], ["Contact", "/contact"]];
const close = () => document.body.classList.remove("open");

export default function Header() {
  const path = usePathname();
  return (
    <header className="nav">
      <Link className="logo" href="/" onClick={close}>Shree Shyam <span>Tally Institute</span></Link>
      <button className="burger" aria-label="Menu" onClick={() => document.body.classList.toggle("open")}>☰</button>
      <nav>
        {links.map(([name, href]) => (
          <Link key={href} href={href} className={path === href ? "active" : undefined} onClick={close}>{name}</Link>
        ))}
        <Link className="btn small" href="/contact#enquiry" onClick={close}>
          <span className="magnetic-label">Free Demo</span>
        </Link>
      </nav>
    </header>
  );
}
