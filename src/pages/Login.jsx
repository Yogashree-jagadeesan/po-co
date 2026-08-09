import { useState } from "react";
import RoleSelect from "../components/RoleSelect";
import PasswordInput from "../components/PasswordInput";
import GoogleSignInButton from "../components/GoogleSignInButton";
import ThemeToggle from "../components/ThemeToggle";
import LanguageSwitcher from "../components/LanguageSwitcher";
import FeatureItem from "../components/FeatureItem";
import TrustBadge from "../components/TrustBadge";
import HeroIllustration from "../components/HeroIllustration";
import AiMark from "../components/AiMark";

const FEATURES = [
  {
    icon: "bi-bar-chart-fill",
    tone: "violet",
    title: "Smart Attainment",
    description: "AI-powered calculation of CO, PO & PSO attainment with accurate insights.",
  },
  {
    icon: "bi-cpu-fill",
    tone: "blue",
    title: "Learning Analytics",
    description: "Identify weak areas, at-risk students and improve learning outcomes.",
  },
  {
    icon: "bi-file-earmark-text-fill",
    tone: "green",
    title: "Accreditation Ready",
    description: "Generate NBA/NAAC reports, gap analysis & evidence documents in one click.",
  },
  {
    icon: "bi-robot",
    tone: "orange",
    title: "AI Assistant",
    description: "Ask anything about your courses, COs, attainment, reports and more.",
  },
];

const TRUST_BADGES = [
  { icon: "bi-shield-check", title: "Secure & Reliable", subtitle: "Enterprise Grade Security" },
  { icon: "bi-hdd-network-fill", title: "Data Driven", subtitle: "AI Powered Insights" },
  { icon: "bi-arrow-repeat", title: "Continuous Improvement", subtitle: "Outcome Focused" },
  { icon: "bi-mortarboard-fill", title: "Trusted by Educators", subtitle: "Across Institutions" },
];

export default function Login() {
  const [theme, setTheme] = useState("light");
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const validate = () => {
    const next = {};
    if (!role) next.role = "Please select your role.";
    if (!username.trim()) next.username = "Username or email is required.";
    if (!password) next.password = "Password is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(null);
    if (!validate()) return;
    setNotice({ type: "info", text: "Login functionality will be connected to the backend." });
  };

  const handleGoogleUnconfigured = (message) => {
    setNotice({ type: "warning", text: message });
  };

  return (
    <div className="poco-shell" data-theme={theme}>
      <div className="poco-grid">
        {/* Branding panel */}
        <div className="poco-brand-panel">
          <div className="brand-glow brand-glow-1" />
          <div className="brand-glow brand-glow-2" />
          <div className="brand-network" />

          <div className="brand-header">
            <AiMark size={54} />
            <div>
              <p className="brand-name-line">AI-Based</p>
              <p className="brand-name-line">PO-CO Attainment System</p>
            </div>
          </div>
          <p className="brand-tagline">
            Intelligent. Automated. <span className="accent-text">Outcome Driven.</span>
          </p>

          <h2 className="brand-heading">
            Empowering Outcome-Based Education with{" "}
            <span className="accent-text">Artificial Intelligence</span>
          </h2>

          <ul className="feature-list">
            {FEATURES.map((f) => (
              <FeatureItem key={f.title} {...f} />
            ))}
          </ul>

          <div className="hero-wrap">
            <HeroIllustration />
          </div>
        </div>

        {/* Form panel */}
        <div className="poco-form-panel">
          <div className="panel-topbar">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <LanguageSwitcher />
          </div>

          <div className="poco-card-wrap">
            <div className="login-card">
              <div className="avatar-badge">
                <i className="bi bi-person-fill" />
              </div>
              <h1 className="login-heading">Welcome Back!</h1>
              <p className="login-subtitle">Sign in to continue to your account</p>

              {notice && (
                <div className={`alert notice-alert notice-${notice.type} d-flex align-items-center gap-2`} role="alert">
                  <i className={`bi ${notice.type === "warning" ? "bi-exclamation-triangle-fill" : "bi-info-circle-fill"}`} />
                  <span>{notice.text}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <RoleSelect value={role} onChange={setRole} error={errors.role} />

                <div className="mb-3 text-start">
                  <label htmlFor="username" className="field-label">
                    Username / Email
                  </label>
                  <div className="input-icon-group">
                    <span className="input-icon">
                      <i className="bi bi-person-fill" />
                    </span>
                    <input
                      id="username"
                      type="text"
                      className={`form-control custom-input ${errors.username ? "is-invalid" : ""}`}
                      placeholder="Enter your username or email"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      autoComplete="username"
                    />
                  </div>
                  {errors.username && <div className="invalid-feedback d-block">{errors.username}</div>}
                </div>

                <PasswordInput value={password} onChange={setPassword} error={errors.password} />

                <div className="text-end mb-3">
                  <a href="#forgot-password" className="forgot-link">
                    Forgot Password?
                  </a>
                </div>

                <button type="submit" className="btn sign-in-btn w-100">
                  <i className="bi bi-lock-fill" /> Sign In
                </button>
              </form>

              <div className="divider">
                <span>OR</span>
              </div>

              <GoogleSignInButton onUnconfigured={handleGoogleUnconfigured} />

              <p className="signup-line">
                Don&apos;t have an account? <a href="#contact-admin">Contact Administrator</a>
              </p>
            </div>

            <div className="trust-strip">
              {TRUST_BADGES.map((b) => (
                <TrustBadge key={b.title} {...b} />
              ))}
            </div>

            <p className="poco-copyright">
              &copy; {new Date().getFullYear()} AI-Based PO-CO Attainment System. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
