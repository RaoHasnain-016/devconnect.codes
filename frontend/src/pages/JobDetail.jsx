import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Briefcase, Wifi, ArrowLeft, Bookmark, BookmarkCheck, Users, Calendar } from 'lucide-react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function JobDetail() {
  const { id } = useParams();
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    API.get(`/jobs/${id}`).then(res => setJob(res.data)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const isSaved = user?.savedJobs?.includes(id);
  const alreadyApplied = job?.applications?.some(a => a.developer === user?._id || a.developer?._id === user?._id);
  const isOwner = job?.postedBy?._id === user?._id || job?.postedBy === user?._id;

  const handleSave = async () => {
    if (!user) return navigate('/login');
    setSaving(true);
    try {
      const res = await API.post(`/jobs/${id}/save`);
      updateUser({ savedJobs: res.data.savedJobs });
      toast.success(res.data.saved ? 'Job saved!' : 'Job removed from saved');
    } catch { toast.error('Failed to save job'); }
    finally { setSaving(false); }
  };

  const handleApply = async () => {
    if (!user) return navigate('/login');
    if (user.role !== 'developer') return toast.error('Only developers can apply');
    setApplying(true);
    try {
      await API.post(`/jobs/${id}/apply`, { coverLetter });
      toast.success('Application submitted! 🎉');
      setShowApplyModal(false);
      setJob(prev => ({ ...prev, applications: [...prev.applications, { developer: user._id }] }));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally { setApplying(false); }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!job) return <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}><h2>Job not found</h2></div>;

  const salary = job.salaryMin && job.salaryMax ? `$${(job.salaryMin / 1000).toFixed(0)}k — $${(job.salaryMax / 1000).toFixed(0)}k/yr` : null;

  return (
    <div>
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container">
          <Link to="/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-2)', fontSize: '0.85rem', marginBottom: 20, transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-2)'}
          >
            <ArrowLeft size={14} /> Back to Jobs
          </Link>

          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
              border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1.5rem', fontFamily: 'var(--font-head)',
              fontWeight: 700, color: 'var(--accent)', flexShrink: 0,
            }}>
              {job.company?.[0]}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '1.6rem', marginBottom: 4 }}>{job.title}</h1>
              <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1rem', marginBottom: 12 }}>{job.company}</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', color: 'var(--text-2)', fontSize: '0.85rem' }}>
                {job.location && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} />{job.location}</span>}
                {job.isRemote && <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--accent3)' }}><Wifi size={13} /> Remote</span>}
                {salary && <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--green)', fontWeight: 600 }}><DollarSign size={13} />{salary}</span>}
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={13} />{job.applications?.length || 0} applicants</span>
                {job.deadline && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={13} />Due {new Date(job.deadline).toLocaleDateString()}</span>}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
              <button onClick={handleSave} disabled={saving} className="btn btn-ghost">
                {isSaved ? <BookmarkCheck size={16} color="var(--accent)" /> : <Bookmark size={16} />}
                {isSaved ? 'Saved' : 'Save'}
              </button>
              {!isOwner && (
                alreadyApplied ? (
                  <button className="btn btn-ghost" disabled style={{ color: 'var(--green)' }}>✓ Applied</button>
                ) : (
                  <button className="btn btn-primary" onClick={() => user ? setShowApplyModal(true) : navigate('/login')}>
                    Apply Now
                  </button>
                )
              )}
              {isOwner && <Link to={`/dashboard`} className="btn btn-outline">Manage Job</Link>}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
            <span className="badge badge-type">{job.type}</span>
            <span className="badge badge-senior">{job.level}</span>
            <span className="badge badge-skill">{job.category}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <section>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>About the Role</h2>
              <p style={{ color: 'var(--text-2)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{job.description}</p>
            </section>

            {job.requirements?.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Requirements</h2>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {job.requirements.map((r, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, color: 'var(--text-2)', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>→</span>{r}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {job.responsibilities?.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Responsibilities</h2>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {job.responsibilities.map((r, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, color: 'var(--text-2)', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }}>▸</span>{r}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {job.skills?.length > 0 && (
              <section>
                <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Required Skills</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {job.skills.map(s => <span key={s} className="badge badge-skill" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>{s}</span>)}
                </div>
              </section>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.9rem', color: 'var(--text-2)', marginBottom: 14 }}>Job Overview</h3>
              {[
                ['Type', job.type],
                ['Level', job.level],
                ['Category', job.category],
                ['Location', job.location],
                ['Remote', job.isRemote ? 'Yes' : 'No'],
                ['Applications', job.applications?.length || 0],
                ['Views', job.views || 0],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-2)' }}>{k}</span>
                  <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{v}</span>
                </div>
              ))}
            </div>

            {!isOwner && !alreadyApplied && (
              <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => user ? setShowApplyModal(true) : navigate('/login')}>
                Apply for this Job
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }} onClick={() => setShowApplyModal(false)}>
          <div style={{
            background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 20,
            padding: 32, maxWidth: 560, width: '100%', maxHeight: '80vh', overflowY: 'auto',
          }} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: 6 }}>Apply for {job.title}</h2>
            <p style={{ color: 'var(--text-2)', marginBottom: 24, fontSize: '0.875rem' }}>{job.company}</p>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label className="form-label">Cover Letter (Optional)</label>
              <textarea className="form-input" rows={6} placeholder="Tell us why you're a great fit for this role..."
                value={coverLetter} onChange={e => setCoverLetter(e.target.value)} style={{ minHeight: 140 }} />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleApply} disabled={applying}>
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
              <button className="btn btn-ghost" onClick={() => setShowApplyModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
