export const instant = false;
export default function SettingsPage() {
  return <div className="admin-page"><div className="page-heading"><div><p className="eyebrow">CONFIGURATION</p><h1>Website settings</h1><p className="muted">Institute information, analytics and integrations.</p></div></div>
  <section className="panel"><h2>Integrations</h2><div className="status-row"><span>Supabase authentication</span><span className="status-pill ready">Configured via environment</span></div><div className="status-row"><span>Google Search Console</span><span className="status-pill pending">Setup required</span></div><div className="status-row"><span>Google Analytics 4</span><span className="status-pill pending">Setup required</span></div><p className="hint">Do not paste private keys or service-role keys into public fields.</p></section></div>;
}
