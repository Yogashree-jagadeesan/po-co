export default function TrustBadge({ icon, title, subtitle }) {
  return (
    <div className="trust-badge">
      <span className="trust-icon">
        <i className={`bi ${icon}`} />
      </span>
      <p className="trust-title">{title}</p>
      <p className="trust-subtitle">{subtitle}</p>
    </div>
  );
}
