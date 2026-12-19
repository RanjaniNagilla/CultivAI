export default function FeatureCard({ icon: Icon, title, description, link }) {
  return (
    <a href={link} className="feature-card">
      <div className="feature-icon"><Icon size={25} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="feature-more">Explore feature →</span>
    </a>
  );
}