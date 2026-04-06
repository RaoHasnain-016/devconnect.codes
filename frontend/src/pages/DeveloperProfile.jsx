import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Globe, Github, Linkedin, Twitter, Star, Eye, Briefcase, Calendar, ExternalLink, Code2, ArrowLeft } from 'lucide-react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function DeveloperProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [dev, setDev] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    API.get(`/developers/${id}`)
      .then(res => setDev(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!dev) return <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}><h2>Developer not found</h2></div>;

  const isOwn = user?._id === dev._id;
  const tabs = ['about', 'portfolio', 'experience'];

  return (
    <div>
      {/* Hero Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.06))',
        borderBottom: '1px solid var(--border)',
        padding: '40px 0 0',
      }}>
        <div className="container">
          <Link to="/developers" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-2)', fontSize: '0.85rem', marginBottom: 24, transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}
          >
            <ArrowLeft size={14} /> Back to Developers
          </Link>

          <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', flexWrap: 'wrap', paddingBottom: 32 }}>
            <div style={{ position: 'relative' }}>
              {dev.avatar
                ? <img src={dev.avatar} alt={dev.name} className="avatar" style={{ width: 100, height: 100, border: '3px solid var(--border)' }} />
                : <div className="avatar" style={{ width: 100, height: 100, fontSize: 38, border: '3px solid var(--border)' }}>{dev.name?.[0]}</div>
              }
              {dev.availability === 'available' && (
                <div style={{ position: 'absolute', bottom: 4, right: 4, width: 18, height: 18, borderRadius: '50%', background: 'var(--green)', border: '2px solid var(--bg)' }} title="Open to work" />
              )}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.8rem' }}>{dev.name}</h1>
                {dev.isVerified && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 6, padding: '2px 8px', fontSize: '0.75rem', color: '#f59e0b' }}>
                    <Star size={11} fill="#f59e0b" /> Verified
                  </div>
                )}
              </div>
              <p style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: 600, marginBottom: 10 }}>{dev.title || 'Developer'}</p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', color: 'var(--text-2)', fontSize: '0.85rem' }}>
                {dev.location && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} />{dev.location}</span>}
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Eye size={13} />{dev.profileViews} views</span>
                {dev.yearsOfExperience > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Briefcase size={13} />{dev.yearsOfExperience} yrs exp</span>}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 200 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className={`badge ${dev.availability === 'available' ? 'badge-available' : dev.availability === 'busy' ? 'badge-busy' : 'badge-unavailable'}`}>
                  {dev.availability || 'available'}
                </span>
                {dev.skillLevel && <span className="badge badge-senior">{dev.skillLevel}</span>}
                {dev.openToWork && <span className="badge badge-available">Open to Work</span>}
              </div>
              {dev.hourlyRate > 0 && (
                <p style={{ color: 'var(--text)', fontWeight: 700, fontSize: '1.1rem' }}>
                  ${dev.hourlyRate}<span style={{ color: 'var(--text-3)', fontWeight: 400, fontSize: '0.8rem' }}>/hr</span>
                </p>
              )}
              <div style={{ display: 'flex', gap: 10 }}>
                {dev.github && <a href={dev.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Github size={14} /> GitHub</a>}
                {dev.linkedin && <a href={dev.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Linkedin size={14} /></a>}
                {dev.twitter && <a href={dev.twitter} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Twitter size={14} /></a>}
                {dev.website && <a href={dev.website} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Globe size={14} /></a>}
              </div>
              {isOwn && <Link to="/profile/edit" className="btn btn-outline btn-sm">Edit Profile</Link>}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0, borderBottom: 'none' }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '12px 20px', background: 'none', border: 'none',
                borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
                color: activeTab === tab ? 'var(--accent)' : 'var(--text-2)',
                fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', textTransform: 'capitalize',
                transition: 'all 0.2s',
              }}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container" style={{ padding: '40px 24px 80px' }}>
        {activeTab === 'about' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {dev.bio && (
                <div>
                  <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>About</h2>
                  <p style={{ color: 'var(--text-2)', lineHeight: 1.8 }}>{dev.bio}</p>
                </div>
              )}

              {dev.skills?.length > 0 && (
                <div>
                  <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Skills</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {dev.skills.map(s => <span key={s} className="badge badge-skill" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>{s}</span>)}
                  </div>
                </div>
              )}

              {dev.education?.length > 0 && (
                <div>
                  <h2 style={{ fontSize: '1.1rem', marginBottom: 12 }}>Education</h2>
                  {dev.education.map((e, i) => (
                    <div key={i} style={{ padding: '16px', background: 'var(--card)', borderRadius: 10, marginBottom: 10, border: '1px solid var(--border)' }}>
                      <h4 style={{ fontSize: '0.95rem' }}>{e.institution}</h4>
                      <p style={{ color: 'var(--text-2)', fontSize: '0.85rem' }}>{e.degree} in {e.field}</p>
                      <p style={{ color: 'var(--text-3)', fontSize: '0.8rem' }}>{e.startYear} — {e.endYear || 'Present'}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card">
                <h3 style={{ fontSize: '0.9rem', marginBottom: 14, color: 'var(--text-2)' }}>Quick Stats</h3>
                {[
                  ['Portfolio Projects', dev.portfolio?.length || 0],
                  ['Experience', `${dev.yearsOfExperience || 0} years`],
                  ['Profile Views', dev.profileViews || 0],
                  ['Level', dev.skillLevel || 'N/A'],
                ].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-2)' }}>{label}</span>
                    <span style={{ fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div>
            {dev.portfolio?.length === 0 ? (
              <div className="empty-state"><Code2 size={48} /><h3>No projects yet</h3></div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
                {dev.portfolio?.map((p, i) => (
                  <div key={i} className="card">
                    {p.image && <img src={p.image} alt={p.title} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8, marginBottom: 14 }} />}
                    <h3 style={{ fontSize: '1rem', marginBottom: 6 }}>{p.title}</h3>
                    <p style={{ color: 'var(--text-2)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 12 }}>{p.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
                      {p.techStack?.map(t => <span key={t} className="badge badge-skill" style={{ fontSize: '0.72rem' }}>{t}</span>)}
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm"><ExternalLink size={12} /> Live</a>}
                      {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm"><Github size={12} /> Code</a>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'experience' && (
          <div style={{ maxWidth: 700 }}>
            {dev.experience?.length === 0 ? (
              <div className="empty-state"><Briefcase size={48} /><h3>No experience added</h3></div>
            ) : (
              dev.experience?.map((e, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: 4 }} />
                    {i < dev.experience.length - 1 && <div style={{ width: 2, flex: 1, background: 'var(--border)', marginTop: 8 }} />}
                  </div>
                  <div style={{ flex: 1, paddingBottom: 16 }}>
                    <h3 style={{ fontSize: '1rem', marginBottom: 2 }}>{e.position}</h3>
                    <p style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 600, marginBottom: 4 }}>{e.company}</p>
                    <p style={{ color: 'var(--text-3)', fontSize: '0.8rem', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={12} />
                      {e.startDate ? new Date(e.startDate).getFullYear() : ''} — {e.current ? 'Present' : (e.endDate ? new Date(e.endDate).getFullYear() : '')}
                    </p>
                    {e.description && <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.7 }}>{e.description}</p>}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
