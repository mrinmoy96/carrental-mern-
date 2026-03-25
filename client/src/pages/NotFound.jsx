import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="empty-state" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-icon">🚧</div>
      <h3 style={{ fontSize: '3rem', fontFamily: 'var(--font-head)' }}>404</h3>
      <p style={{ marginBottom: '1.5rem' }}>This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  );
}
