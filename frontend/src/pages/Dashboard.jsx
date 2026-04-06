import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, Briefcase, Bookmark, Code2, TrendingUp, Plus, ArrowRight, CheckCircle } from 'lucide-react';
import API from '../utils/api';

function StatCard({ icon, value, label, color }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ padding: 10, borderRadius: 10, background: `${color}18` }}>{icon}</div>
        <TrendingUp size={14} style={{ color: 'var(--text-3)' }} />
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>{value}</div>
        <div style={{ color: 'var(--text-2)', fontSize: '0.85rem', marginTop: 4 }}>{label}</div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    API.get('/dashboard/stats').then(res => setStats(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  const completion = stats?.profileCompletion || 0;
  const tabs = user?.role === 'developer'
    ? ['overview', 'applications', 'saved jobs']
    : ['overview', 'my jobs'];

  const DevDashboard = () => (
    <>
      <div className="stats-grid" style={{ marginBottom: 32 }}>
        <StatCard icon={<Eye size={20} color="#6366f1" />} value={stats?.profileViews || 0} label="Profile Views" color="#6366f1" />
        <StatCard icon={<Briefcase size={20} color="#8b5cf6" />} value={stats?.appliedJobs || 0} label="Jobs Applied" color="#8b5cf6" />
        <StatCard icon={<Bookmark size={20} color="#06b6d4" />} value={stats?.savedJobs || 0} label="Saved Jobs" color="#06b6d4" />
        <StatCard icon={<Code2 size={20} color="#10b981" />} value={stats?.portfolioProjects || 0} label="Portfolio Projects" color="#10b981" />
      </div>

      {/* Profile Completion */}
      {completion < 100 && (
        <div className="card" style={{ marginBottom: 28, borderColor: 'rgba(99,102,241,0.3)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 2 }}>Profile Completion</h3>
              <p style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>Complete your profile to attract more clients</p>
            </div>
            <span style={{ fontFamily: 'var(--font-head)', fontSize: '1.5rem', fontWeight: 800, color: completion >= 70 ? 'var(--green)' : 'var(--accent)' }}>{completion}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${completion}%` }} />
          </div>
          {completion < 100 && (
            <div style={{ marginTop: 14 }}>
              <Link to="/profile/edit" className="btn btn-primary btn-sm">Complete Profile <ArrowRight size={13} /></Link>
            </div>
          )}
        </div>
      )}

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Edit Profile', to: '/profile/edit', icon: '✏️', desc: 'Update your info & skills' },
          { label: 'Browse Jobs', to: '/jobs', icon: '🔍', desc: 'Find your next opportunity' },
          { label: 'Add Portfolio', to: '/profile/edit#portfolio', icon: '🚀', desc: 'Showcase your work' },
          { label: 'View Public Profile', to: `/developers/${user?._id}`, icon: '👤', desc: 'See how you appear' },
        ].map(action => (
          <Link key={action.label} to={action.to} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
            background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12,
            transition: 'all 0.2s', textDecoration: 'none',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.background = 'var(--card-hover)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--card)'; }}
          >
            <span style={{ fontSize: '1.3rem' }}>{action.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{action.label}</div>
              <div style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>{action.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Applications */}
      {stats?.recentApplications?.length > 0 && (
        <div>
          <h2 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Recent Applications</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {stats.recentApplications.map((app, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px' }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{app.title}</p>
                  <p style={{ color: 'var(--text-2)', fontSize: '0.8rem' }}>{app.company}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--green)', fontSize: '0.75rem', fontWeight: 600, background: 'rgba(16,185,129,0.1)', padding: '3px 10px', borderRadius: 20 }}>
                    Applied
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );

  const ClientDashboard = () => (
    <>
      <div className="stats-grid" style={{ marginBottom: 32 }}>
        <StatCard icon={<Briefcase size={20} color="#6366f1" />} value={stats?.postedJobs || 0} label="Posted Jobs" color="#6366f1" />
        <StatCard icon={<Eye size={20} color="#8b5cf6" />} value={stats?.totalApplications || 0} label="Total Applications" color="#8b5cf6" />
        <StatCard icon={<CheckCircle size={20} color="#10b981" />} value={stats?.openJobs || 0} label="Open Positions" color="#10b981" />
        <StatCard icon={<Code2 size={20} color="#f59e0b" />} value={stats?.closedJobs || 0} label="Closed Jobs" color="#f59e0b" />
      </div>

      <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
        <Link to="/post-job" className="btn btn-primary btn-lg"><Plus size={18} /> Post New Job</Link>
        <Link to="/developers" className="btn btn-outline btn-lg">Browse Developers</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
        {[
          { label: 'Post a Job', to: '/post-job', icon: '📋', desc: 'Find your next hire' },
          { label: 'Browse Talent', to: '/developers', icon: '👥', desc: 'Discover developers' },
          { label: 'My Job Listings', to: '/dashboard', icon: '📊', desc: 'Manage your posts' },
        ].map(action => (
          <Link key={action.label} to={action.to} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
            background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            <span style={{ fontSize: '1.3rem' }}>{action.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{action.label}</div>
              <div style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>{action.desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {user?.avatar
                ? <img src={user.avatar} alt={user.name} className="avatar" style={{ width: 56, height: 56 }} />
                : <div className="avatar" style={{ width: 56, height: 56, fontSize: 22 }}>{user?.name?.[0]}</div>
              }
              <div>
                <h1 style={{ fontSize: '1.4rem', marginBottom: 2 }}>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
                <p style={{ color: 'var(--text-2)', fontSize: '0.85rem', textTransform: 'capitalize' }}>
                  {user?.role} · {user?.email}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/profile/edit" className="btn btn-outline btn-sm">Edit Profile</Link>
              {user?.role === 'developer' && <Link to={`/developers/${user?._id}`} className="btn btn-ghost btn-sm">View Public Profile</Link>}
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px 80px' }}>
        {user?.role === 'developer' ? <DevDashboard /> : <ClientDashboard />}
      </div>
    </div>
  );
}
