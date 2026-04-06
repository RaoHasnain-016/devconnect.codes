import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Code2, Briefcase, Users, LayoutDashboard, LogOut, Menu, X, Plus, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  const navLinks = [
    { to: '/developers', label: 'Developers', icon: <Users size={16} /> },
    { to: '/jobs', label: 'Jobs', icon: <Briefcase size={16} /> },
  ];

  const AvatarEl = ({ size = 34 }) => user?.avatar
    ? <img src={user.avatar} alt={user.name} className="avatar" style={{ width: size, height: size }} />
    : <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.38 }}>
        {user?.name?.[0]?.toUpperCase()}
      </div>;

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(8,11,20,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 68, gap: 32 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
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
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 14px', borderRadius: 8,
              fontSize: '0.9rem', fontWeight: 500,
              color: isActive ? 'var(--accent)' : 'var(--text-2)',
              background: isActive ? 'rgba(99,102,241,0.1)' : 'transparent',
              transition: 'all 0.2s',
            })}>
              {l.icon}{l.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              {(user.role === 'client' || user.role === 'admin') && (
                <Link to="/post-job" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Post Job
                </Link>
              )}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: 10, padding: '6px 12px 6px 6px', cursor: 'pointer',
                    color: 'var(--text)',
                  }}
                >
                  <AvatarEl />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.name}
                  </span>
                  <ChevronDown size={14} style={{ opacity: 0.6 }} />
                </button>
                {dropOpen && (
                  <div style={{
                    position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    borderRadius: 12, padding: 8, minWidth: 180,
                    boxShadow: 'var(--shadow)', zIndex: 200,
                  }}>
                    <Link to="/dashboard" onClick={() => setDropOpen(false)} style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '10px 12px', borderRadius: 8, color: 'var(--text-2)',
                      fontSize: '0.875rem', fontWeight: 500, transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--card)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LayoutDashboard size={15} /> Dashboard
                    </Link>
                    {user.role === 'developer' && (
                      <Link to={`/developers/${user._id}`} onClick={() => setDropOpen(false)} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 12px', borderRadius: 8, color: 'var(--text-2)',
                        fontSize: '0.875rem', fontWeight: 500, transition: 'all 0.2s',
                      }}
                        onMouseEnter={e => e.currentTarget.style.background = 'var(--card)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <Users size={15} /> My Profile
                      </Link>
                    )}
                    <div style={{ height: 1, background: 'var(--border)', margin: '6px 0' }} />
                    <button onClick={handleLogout} style={{
                      display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                      padding: '10px 12px', borderRadius: 8, color: 'var(--red)',
                      fontSize: '0.875rem', fontWeight: 500, background: 'none',
                      border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LogOut size={15} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none', background: 'none', border: 'none',
              color: 'var(--text)', padding: 4,
            }}
            className="mobile-toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--border)', padding: 16,
          background: 'var(--bg2)', display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          {navLinks.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setMenuOpen(false)} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
              borderRadius: 8, color: isActive ? 'var(--accent)' : 'var(--text-2)', fontWeight: 500,
            })}>
              {l.icon}{l.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
                <LayoutDashboard size={15} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-danger" style={{ justifyContent: 'flex-start' }}>
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-outline">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
