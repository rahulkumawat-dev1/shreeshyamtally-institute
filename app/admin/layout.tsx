import type { ReactNode } from "react";
import "./admin.css";

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{`
        body > header.nav, body > .site-foot, body > .wa,
        body > .qz-btn, body > .qz-hi, body > .qz { display: none !important; }
      `}</style>
      {children}
    </>
  );
}
