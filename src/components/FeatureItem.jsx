export default function FeatureItem({ icon, tone, title, description }) {
  return (
    <li className="feature-item">
      <span className={`feature-icon tone-${tone}`}>
        <i className={`bi ${icon}`} />
      </span>
      <div>
        <p className="feature-title">{title}</p>
        <p className="feature-desc">{description}</p>
      </div>
    </li>
  );
}
