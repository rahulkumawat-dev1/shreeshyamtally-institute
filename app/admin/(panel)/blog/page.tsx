export const instant = false;
export default function BlogPage() {
  return <div className="admin-page"><div className="page-heading"><div><p className="eyebrow">CONTENT</p><h1>Blog posts</h1><p className="muted">Write articles, add images, SEO details and publish.</p></div><button className="primary-btn" disabled title="Database setup is required first">＋ New post</button></div>
  <section className="panel empty-state"><div className="empty-icon">✎</div><h2>Blog editor is ready for connection</h2><p>We will add a rich editor, draft/publish controls, categories, featured image and search metadata.</p><span className="status-pill pending">Database not connected</span></section></div>;
}
