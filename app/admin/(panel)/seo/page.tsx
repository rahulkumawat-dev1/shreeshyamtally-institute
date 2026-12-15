export const instant = false;
export default function SeoPage() {
  return <div className="admin-page"><div className="page-heading"><div><p className="eyebrow">SEARCH VISIBILITY</p><h1>SEO manager</h1><p className="muted">Control page titles, descriptions, indexing and structured data.</p></div></div>
  <div className="panel-grid"><section className="panel"><h2>On-page SEO</h2><p className="muted">The next step will provide editable meta title, meta description, canonical URL, robots directives and social preview fields for each page.</p><span className="status-pill pending">Needs page/database integration</span></section>
  <section className="panel"><h2>Google tools</h2><div className="status-row"><span>Search Console verification</span><span className="status-pill pending">Not configured</span></div><div className="status-row"><span>XML sitemap</span><span className="status-pill pending">Check existing sitemap</span></div><div className="status-row"><span>Schema markup</span><span className="status-pill pending">Needs implementation</span></div></section></div></div>;
}
