import { Link } from 'react-router-dom';
import { ArrowRight, Users, Briefcase, Star, Zap, Shield, Globe, Code2, TrendingUp } from 'lucide-react';

const SKILLS = ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'GraphQL', 'Vue', 'Flutter', 'Rust', 'Go'];

const STATS = [
  { value: '10K+', label: 'Developers', icon: <Users size={20} /> },
  { value: '2.5K+', label: 'Jobs Posted', icon: <Briefcase size={20} /> },
  { value: '98%', label: 'Match Rate', icon: <Star size={20} /> },
  { value: '150+', label: 'Countries', icon: <Globe size={20} /> },
];

const FEATURES = [
  {
    icon: <Code2 size={22} color="#6366f1" />,
    title: 'Skill-Based Profiles',
    desc: 'Showcase your tech stack, portfolio projects, and experience level with beautiful developer profiles.'
  },
  {
    icon: <Briefcase size={22} color="#8b5cf6" />,
    title: 'Curated Job Board',
    desc: 'Hand-picked remote and on-site opportunities from top companies actively hiring developers.'
  },
  {
    icon: <Zap size={22} color="#06b6d4" />,
    title: 'Instant Matching',
    desc: 'Smart skill-based matching connects the right developers with the right opportunities instantly.'
  },
  {
    icon: <Shield size={22} color="#10b981" />,
    title: 'Verified Profiles',
    desc: 'Verified badges for top developers give clients confidence in who they hire.'
  },
  {
    icon: <TrendingUp size={22} color="#f59e0b" />,
    title: 'Career Analytics',
    desc: 'Track profile views, applications, and your visibility across the platform.'
  },
  {
    icon: <Globe size={22} color="#ef4444" />,
    title: 'Remote-First',
    desc: 'Built for the global remote-first world — connect with talent and companies worldwide.'
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '100px 0 80px', position: 'relative', overflow: 'hidden' }}>
        {/* Background effects */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.18), transparent)',
        }} />
        <div style={{
          position: 'absolute', top: '30%', left: '-10%', width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(139,92,246,0.06), transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px',
            background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
            borderRadius: 20, marginBottom: 28, fontSize: '0.8rem', fontWeight: 600, color: '#818cf8',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse 2s infinite' }} />
            10,000+ Developers Already Connected
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontFamily: 'var(--font-head)', fontWeight: 800,
            lineHeight: 1.08, marginBottom: 24, letterSpacing: '-0.02em',
          }}>
            Where Developers<br />
            <span className="gradient-text">Meet Opportunity</span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: 'var(--text-2)', maxWidth: 580, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Build your developer profile, showcase your skills & portfolio, and land your dream remote job — all in one place.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free <ArrowRight size={18} />
            </Link>
            <Link to="/developers" className="btn btn-outline btn-lg">
              Browse Developers
            </Link>
          </div>

          {/* Floating skill tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 56 }}>
            {SKILLS.map((skill, i) => (
              <span key={skill} className="badge badge-skill" style={{
                fontSize: '0.78rem', padding: '5px 12px',
                opacity: 0, animation: `fadeIn 0.4s ease forwards`,
                animationDelay: `${i * 0.05}s`,
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '40px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32 }}>
            {STATS.map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8, color: 'var(--accent)', opacity: 0.8 }}>
                  {s.icon}
                </div>
                <div style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', fontWeight: 800, marginBottom: 4 }}>{s.value}</div>
                <div style={{ color: 'var(--text-2)', fontSize: '0.875rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: 12 }}>
              Everything You Need to<br /><span className="gradient-text">Grow Your Dev Career</span>
            </h2>
            <p style={{ color: 'var(--text-2)', maxWidth: 500, margin: '0 auto' }}>
              A complete platform built for modern developers and the companies that hire them.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {FEATURES.map(f => (
              <div key={f.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-head)' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: 16 }}>
            Ready to Build Your Future?
          </h2>
          <p style={{ color: 'var(--text-2)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px' }}>
            Join thousands of developers who found their next opportunity on DevConnect.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register?role=developer" className="btn btn-primary btn-lg">
              Join as Developer
            </Link>
            <Link to="/register?role=client" className="btn btn-outline btn-lg">
              Hire Developers
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
