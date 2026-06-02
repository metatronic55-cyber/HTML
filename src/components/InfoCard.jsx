export default function InfoCard({ title, icon, children }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>
          <span>{icon}</span>
          {title}
        </h2>
      </div>
      <div className="card-content">{children}</div>
    </div>
  );
}
