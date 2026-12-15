export const instant = false;
export default function CoursesPage() {
  return <div className="admin-page"><div className="page-heading"><div><p className="eyebrow">CONTENT</p><h1>Courses</h1><p className="muted">Manage course details, fees, duration, images and SEO.</p></div><button className="primary-btn" disabled title="Database setup is required first">＋ Add course</button></div>
  <section className="panel empty-state"><div className="empty-icon">▤</div><h2>Course manager is ready for database connection</h2><p>Next, we will connect this page to a courses table so you can add, edit and publish courses without changing code.</p><span className="status-pill pending">Database not connected</span></section></div>;
}
