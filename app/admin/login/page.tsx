import LoginForm from "../../../components/admin/LoginForm";

export default function AdminLoginPage() {
  return <div className="login-wrap"><div className="login-card">
    <div className="brand-mark">SS</div><p className="eyebrow">WEBSITE CONTROL PANEL</p>
    <h1>Admin login</h1><p className="muted">Sign in to manage courses, blogs and SEO.</p>
    <LoginForm />
    <p className="login-foot">Shree Shyam Tally Institute Â· Bhankrota, Jaipur</p>
  </div></div>;
}

