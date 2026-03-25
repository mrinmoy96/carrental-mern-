export default function StatCard({ num, label, prefix = '', suffix = '' }) {
  return (
    <div className="stat-card">
      <div className="stat-num">
        {prefix}{typeof num === 'number' ? num.toLocaleString() : num}{suffix}
      </div>
      <div className="stat-lbl">{label}</div>
    </div>
  );
}
