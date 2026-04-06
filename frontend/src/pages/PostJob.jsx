import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', company: '', description: '', category: 'fullstack',
    type: 'full-time', level: 'mid', location: 'Remote', isRemote: true,
    salaryMin: '', salaryMax: '', skills: [], requirements: [], responsibilities: [],
  });
  const [skillInput, setSkillInput] = useState('');
  const [reqInput, setReqInput] = useState('');
  const [respInput, setRespInput] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const setCheck = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.checked }));

  const addToList = (key, val, clear) => {
    if (!val.trim()) return;
    setForm(p => ({ ...p, [key]: [...p[key], val.trim()] }));
    clear('');
  };
  const removeFromList = (key, i) => setForm(p => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.company || !form.description) return toast.error('Title, company and description required');
    setLoading(true);
    try {
      const payload = { ...form, salaryMin: Number(form.salaryMin) || undefined, salaryMax: Number(form.salaryMax) || undefined };
      const res = await API.post('/jobs', payload);
      toast.success('Job posted successfully! 🚀');
      navigate(`/jobs/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Post a Job</h1>
          <p style={{ color: 'var(--text-2)', fontSize: '0.875rem' }}>Find the perfect developer for your team</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px 80px', maxWidth: 800 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Basic Info */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 style={{ fontSize: '1.05rem', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>Job Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group"><label className="form-label">Job Title *</label><input className="form-input" placeholder="e.g. Senior React Developer" value={form.title} onChange={set('title')} /></div>
              <div className="form-group"><label className="form-label">Company Name *</label><input className="form-input" placeholder="Your company name" value={form.company} onChange={set('company')} /></div>
            </div>
            <div className="form-group"><label className="form-label">Job Description *</label><textarea className="form-input" rows={6} placeholder="Describe the role, team, and what you're looking for..." value={form.description} onChange={set('description')} style={{ minHeight: 160 }} /></div>
          </div>

          {/* Job Meta */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h2 style={{ fontSize: '1.05rem', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>Job Configuration</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16 }}>
              {[
                { key: 'category', label: 'Category', opts: ['frontend','backend','fullstack','mobile','devops','data','design','other'] },
                { key: 'type', label: 'Job Type', opts: ['full-time','part-time','contract','freelance','internship'] },
                { key: 'level', label: 'Level', opts: ['junior','mid','senior','lead'] },
              ].map(({ key, label, opts }) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <select className="form-input" value={form[key]} onChange={set(key)}>
                    {opts.map(o => <option key={o} value={o}>{o.replace('-',' ')}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center' }}>
              <div className="form-group"><label className="form-label">Location</label><input className="form-input" placeholder="e.g. New York / Remote" value={form.location} onChange={set('location')} /></div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginTop: 20, whiteSpace: 'nowrap' }}>
                <input type="checkbox" checked={form.isRemote} onChange={setCheck('isRemote')} style={{ width: 16, height: 16, accentColor: 'var(--accent)' }} />
                <span style={{ fontSize: '0.875rem' }}>Remote OK</span>
              </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group"><label className="form-label">Min Salary (USD/yr)</label><input className="form-input" type="number" placeholder="e.g. 60000" value={form.salaryMin} onChange={set('salaryMin')} /></div>
              <div className="form-group"><label className="form-label">Max Salary (USD/yr)</label><input className="form-input" type="number" placeholder="e.g. 100000" value={form.salaryMax} onChange={set('salaryMax')} /></div>
            </div>
          </div>

          {/* Skills */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ fontSize: '1.05rem', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>Required Skills</h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <input className="form-input" placeholder="Add a skill and press Enter" value={skillInput} onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addToList('skills', skillInput, setSkillInput); }}} />
              <button type="button" className="btn btn-primary" onClick={() => addToList('skills', skillInput, setSkillInput)}><Plus size={16} /></button>
            </div>
            {form.skills.length > 0 && (
              <div className="tag-list">
                {form.skills.map((s, i) => (
                  <div key={i} className="tag-item">{s}<button type="button" className="tag-remove" onClick={() => removeFromList('skills', i)}><X size={11} /></button></div>
                ))}
              </div>
            )}
          </div>

          {/* Requirements & Responsibilities */}
          {[
            { key: 'requirements', label: 'Requirements', val: reqInput, set: setReqInput, placeholder: 'e.g. 3+ years of React experience' },
            { key: 'responsibilities', label: 'Responsibilities', val: respInput, set: setRespInput, placeholder: 'e.g. Build and maintain frontend features' },
          ].map(({ key, label, val, set: setVal, placeholder }) => (
            <div key={key} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: '1.05rem', borderBottom: '1px solid var(--border)', paddingBottom: 14 }}>{label}</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                <input className="form-input" placeholder={placeholder} value={val} onChange={e => setVal(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addToList(key, val, setVal); }}} />
                <button type="button" className="btn btn-primary" onClick={() => addToList(key, val, setVal)}><Plus size={16} /></button>
              </div>
              {form[key].length > 0 && (
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {form[key].map((item, i) => (
                    <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, fontSize: '0.875rem' }}>
                      <span style={{ color: 'var(--text-2)' }}>→ {item}</span>
                      <button type="button" onClick={() => removeFromList(key, i)} style={{ background: 'none', border: 'none', color: 'var(--text-3)', cursor: 'pointer' }}><X size={13} /></button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading} style={{ justifyContent: 'center' }}>
            {loading ? 'Posting...' : '🚀 Post Job'}
          </button>
        </form>
      </div>
    </div>
  );
}
