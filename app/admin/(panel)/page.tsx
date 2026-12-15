export const instant = false;
import Link from "next/link";

const stats = [
  ["Website clicks", "Connect Search Console", "Google Search Console"],
  ["Visitors", "Connect Google Analytics", "Google Analytics 4"],
  ["Courses", "Ready to manage", "Course library"],
  ["Blog posts", "Ready to publish", "Content manager"],
];

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <div className="page-heading">
        <div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Welcome to your institute website control panel.</p></div>
      </div>
      <div className="stat-grid">
        {stats.map(([value, detail, label]) => <article className="stat-card" key={label}>
          <span className="stat-label">{label}</span><strong>{value}</strong><p>{detail}</p>
        </article>)}
      </div>
      <div className="panel-grid">
        <section className="panel"><div className="panel-title"><h2>Quick actions</h2></div>
          <div className="quick-actions">
            <Link href="/admin/courses" className="action-card"><span>＋</span><b>Add a course</b><small>Create or update course information</small></Link>
            <Link href="/admin/blog" className="action-card"><span>✎</span><b>Write a blog</b><small>Prepare content for publishing</small></Link>
            <Link href="/admin/seo" className="action-card"><span>⌕</span><b>SEO settings</b><small>Review titles and search snippets</small></Link>
          </div>
        </section>
        <section className="panel"><div className="panel-title"><h2>Connection status</h2></div>
          <div className="status-row"><span>Admin authentication</span><span className="status-pill ready">Signed in</span></div>
          <div className="status-row"><span>Search Console</span><span className="status-pill pending">Not connected</span></div>
          <div className="status-row"><span>Google Analytics 4</span><span className="status-pill pending">Not connected</span></div>
          <p className="hint">Google traffic metrics will appear after API access is configured.</p>
        </section>
      </div>
    </div>
  );
}
