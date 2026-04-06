import { Link } from 'react-router-dom';
import { Code2, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg2)',
      padding: '48px 0 24px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Code2 size={18} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: '1.1rem' }}>
                Dev<span style={{ color: 'var(--accent)' }}>Connect</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 260 }}>
              The platform where talented developers meet great opportunities. Build your portfolio, find jobs, grow your career.
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9rem', marginBottom: 16, color: 'var(--text-2)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Platform</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Developers', '/developers'], ['Job Board', '/jobs'], ['Post a Job', '/post-job']].map(([label, to]) => (
                <Link key={to} to={to} style={{ color: 'var(--text-2)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
                >{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '0.9rem', marginBottom: 16, color: 'var(--text-2)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Account</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Sign Up', '/register'], ['Login', '/login'], ['Dashboard', '/dashboard']].map(([label, to]) => (
                <Link key={to} to={to} style={{ color: 'var(--text-2)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
                >{label}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ color: 'var(--text-3)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} DevConnect. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" style={{
                width: 34, height: 34, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-2)', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)'; }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
