import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: '8rem', fontWeight: 800, lineHeight: 1, marginBottom: 16, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: 12 }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-2)', marginBottom: 32 }}>The page you're looking for doesn't exist or has been moved.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">Go Home</Link>
          <Link to="/jobs" className="btn btn-outline">Browse Jobs</Link>
        </div>
      </div>
    </div>
  );
}
