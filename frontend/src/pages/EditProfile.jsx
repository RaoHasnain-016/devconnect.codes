import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Camera, Plus, X, Save, User, Link as LinkIcon, Code2, Briefcase, GraduationCap } from 'lucide-react';
import API from '../utils/api';
import toast from 'react-hot-toast';

const SKILL_SUGGESTIONS = ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Vue.js', 'Angular', 'Next.js', 'Express.js', 'Django', 'Flutter', 'Swift', 'Kotlin', 'Go', 'Rust', 'Redis'];

export default function EditProfile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileRef = useRef();

  const [form, setForm] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
    location: user?.location || '',
    website: user?.website || '',
    github: user?.github || '',
    linkedin: user?.linkedin || '',
    twitter: user?.twitter || '',
    skills: user?.skills || [],
    skillLevel: user?.skillLevel || 'junior',
    yearsOfExperience: user?.yearsOfExperience || 0,
    hourlyRate: user?.hourlyRate || 0,
    availability: user?.availability || 'available',
    openToWork: user?.openToWork !== false,
    isProfilePublic: user?.isProfilePublic !== false,
  });

  const [skillInput, setSkillInput] = useState('');
  const [activeTab, setActiveTab] = useState('basic');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Portfolio state
  const [portfolio, setPortfolio] = useState(user?.portfolio || []);
  const [newProject, setNewProject] = useState({ title: '', description: '', techStack: [], liveUrl: '', githubUrl: '' });
  const [projectTechInput, setProjectTechInput] = useState('');

  // Experience state
  const [experience, setExperience] = useState(user?.experience || []);
  const [newExp, setNewExp] = useState({ company: '', position: '', startDate: '', endDate: '', current: false, description: '' });

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const setCheck = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.checked }));

  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !form.skills.includes(s)) setForm(p => ({ ...p, skills: [...p.skills, s] }));
    setSkillInput('');
  };
  const removeSkill = (s) => setForm(p => ({ ...p, skills: p.skills.filter(sk => sk !== s) }));

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('avatar', file);
    setUploading(true);
    try {
      const res = await API.post('/auth/upload-avatar', fd);
      updateUser({ avatar: res.data.avatar });
      toast.success('Profile photo updated!');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await API.put('/auth/profile', { ...form, portfolio, experience });
      updateUser(res.data);
      toast.success('Profile saved! ✨');
    } catch { toast.error('Failed to save profile'); }
    finally { setSaving(false); }
  };

  const addProject = async () => {
    if (!newProject.title) return toast.error('Project title required');
    try {
      const res = await API.post('/developers/portfolio', newProject);
      setPortfolio(res.data);
      setNewProject({ title: '', description: '', techStack: [], liveUrl: '', githubUrl: '' });
      toast.success('Project added!');
    } catch { toast.error('Failed to add project'); }
  };

  const removeProject = async (projectId) => {
    try {
      const res = await API.delete(`/developers/portfolio/${projectId}`);
      setPortfolio(res.data);
      toast.success('Project removed');
    } catch { toast.error('Failed to remove'); }
  };

  const addExperience = async () => {
    if (!newExp.company || !newExp.position) return toast.error('Company and position required');
    try {
      const res = await API.post('/developers/experience', newExp);
      setExperience(res.data);
      setNewExp({ company: '', position: '', startDate: '', endDate: '', current: false, description: '' });
      toast.success('Experience added!');
    } catch { toast.error('Failed to add experience'); }
  };

  const tabs = user?.role === 'developer'
    ? [
        { id: 'basic', label: 'Basic Info', icon: <User size={15} /> },
        { id: 'social', label: 'Links', icon: <LinkIcon size={15} /> },
        { id: 'skills', label: 'Skills', icon: <Code2 size={15} /> },
        { id: 'portfolio', label: 'Portfolio', icon: <Code2 size={15} /> },
        { id: 'experience', label: 'Experience', icon: <Briefcase size={15} /> },
      ]
    : [
        { id: 'basic', label: 'Basic Info', icon: <User size={15} /> },
        { id: 'social', label: 'Links', icon: <LinkIcon size={15} /> },
      ];

  return (
    <div>
      <div style={{ background: 'var(--bg2)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>Edit Profile</h1>
            <p style={{ color: 'var(--text-2)', fontSize: '0.875rem' }}>Keep your profile up to date to attract the best opportunities</p>
          </div>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px 80px', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 32, alignItems: 'start' }}>
        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Avatar */}
          <div style={{ textAlign: 'center', padding: '20px 0 28px', borderBottom: '1px solid var(--border)', marginBottom: 8 }}>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
              {user?.avatar
                ? <img src={user.avatar} alt="" className="avatar" style={{ width: 80, height: 80 }} />
                : <div className="avatar" style={{ width: 80, height: 80, fontSize: 30 }}>{user?.name?.[0]}</div>
              }
              <button onClick={() => fileRef.current.click()} style={{
                position: 'absolute', bottom: 0, right: 0, width: 28, height: 28,
                borderRadius: '50%', background: 'var(--accent)', border: '2px solid var(--bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}>
                <Camera size={13} color="white" />
              </button>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{uploading ? 'Uploading...' : 'Click camera to update'}</p>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarUpload} />
          </div>

          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10,
              background: activeTab === tab.id ? 'rgba(99,102,241,0.12)' : 'transparent',
              border: 'none', color: activeTab === tab.id ? 'var(--accent)' : 'var(--text-2)',
              cursor: 'pointer', fontWeight: activeTab === tab.id ? 600 : 400, fontSize: '0.875rem',
              textAlign: 'left', transition: 'all 0.2s',
            }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {activeTab === 'basic' && (
            <>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Basic Information</h2>
              <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" value={form.name} onChange={set('name')} /></div>
              {user?.role === 'developer' && <>
                <div className="form-group"><label className="form-label">Professional Title</label><input className="form-input" placeholder="e.g. Senior Full Stack Developer" value={form.title} onChange={set('title')} /></div>
                <div className="form-group"><label className="form-label">Bio</label><textarea className="form-input" rows={4} placeholder="Tell potential clients about yourself..." value={form.bio} onChange={set('bio')} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group"><label className="form-label">Location</label><input className="form-input" placeholder="City, Country" value={form.location} onChange={set('location')} /></div>
                  <div className="form-group"><label className="form-label">Hourly Rate (USD)</label><input className="form-input" type="number" placeholder="0" value={form.hourlyRate} onChange={set('hourlyRate')} /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Experience Level</label>
                    <select className="form-input" value={form.skillLevel} onChange={set('skillLevel')}>
                      {['junior','mid','senior','lead'].map(l => <option key={l} value={l}>{l.charAt(0).toUpperCase()+l.slice(1)}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Years of Exp.</label><input className="form-input" type="number" value={form.yearsOfExperience} onChange={set('yearsOfExperience')} /></div>
                  <div className="form-group">
                    <label className="form-label">Availability</label>
                    <select className="form-input" value={form.availability} onChange={set('availability')}>
                      {['available','busy','not-available'].map(a => <option key={a} value={a}>{a.replace('-',' ')}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                  {[['openToWork','Open to Work'], ['isProfilePublic','Public Profile']].map(([k,l]) => (
                    <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input type="checkbox" checked={form[k]} onChange={setCheck(k)} style={{ width: 16, height: 16, accentColor: 'var(--accent)' }} />
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-2)' }}>{l}</span>
                    </label>
                  ))}
                </div>
              </>}
            </>
          )}

          {activeTab === 'social' && (
            <>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Links & Social</h2>
              {[
                { key: 'website', label: 'Website', placeholder: 'https://yoursite.com' },
                { key: 'github', label: 'GitHub', placeholder: 'https://github.com/username' },
                { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
                { key: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/username' },
              ].map(({ key, label, placeholder }) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" placeholder={placeholder} value={form[key]} onChange={set(key)} />
                </div>
              ))}
            </>
          )}

          {activeTab === 'skills' && (
            <>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Skills & Technologies</h2>
              <div className="form-group">
                <label className="form-label">Add Skills</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="form-input" placeholder="e.g. React, Python..." value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput); }}} />
                  <button className="btn btn-primary" onClick={() => addSkill(skillInput)}><Plus size={16} /></button>
                </div>
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: 8 }}>Quick add:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {SKILL_SUGGESTIONS.filter(s => !form.skills.includes(s)).map(s => (
                    <button key={s} onClick={() => addSkill(s)} style={{
                      padding: '4px 10px', background: 'transparent', border: '1px dashed var(--border)',
                      borderRadius: 20, color: 'var(--text-3)', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-3)'; }}
                    >+ {s}</button>
                  ))}
                </div>
              </div>
              {form.skills.length > 0 && (
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', marginBottom: 8 }}>Your skills ({form.skills.length}):</p>
                  <div className="tag-list">
                    {form.skills.map(s => (
                      <div key={s} className="tag-item">
                        {s} <button className="tag-remove" onClick={() => removeSkill(s)}><X size={12} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'portfolio' && (
            <>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Portfolio Projects</h2>
              {portfolio.map(p => (
                <div key={p._id} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', marginBottom: 4 }}>{p.title}</h4>
                    <p style={{ color: 'var(--text-2)', fontSize: '0.8rem', marginBottom: 6 }}>{p.description}</p>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {p.techStack?.map(t => <span key={t} className="badge badge-skill" style={{ fontSize: '0.7rem' }}>{t}</span>)}
                    </div>
                  </div>
                  <button onClick={() => removeProject(p._id)} className="btn btn-danger btn-sm"><X size={13} /></button>
                </div>
              ))}

              <div style={{ padding: '20px', background: 'rgba(99,102,241,0.04)', borderRadius: 12, border: '1px dashed rgba(99,102,241,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--accent)' }}>+ Add New Project</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group"><label className="form-label">Project Title *</label><input className="form-input" value={newProject.title} onChange={e => setNewProject(p => ({ ...p, title: e.target.value }))} /></div>
                  <div className="form-group">
                    <label className="form-label">Tech Stack</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input className="form-input" placeholder="Add tech, press Enter" value={projectTechInput}
                        onChange={e => setProjectTechInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (projectTechInput.trim()) { setNewProject(p => ({ ...p, techStack: [...(p.techStack||[]), projectTechInput.trim()] })); setProjectTechInput(''); }}}} />
                    </div>
                    {newProject.techStack?.length > 0 && <div className="tag-list" style={{ marginTop: 6 }}>{newProject.techStack.map(t => <div key={t} className="tag-item">{t}<button className="tag-remove" onClick={() => setNewProject(p => ({ ...p, techStack: p.techStack.filter(x => x !== t) }))}><X size={11} /></button></div>)}</div>}
                  </div>
                </div>
                <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={2} value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group"><label className="form-label">Live URL</label><input className="form-input" placeholder="https://..." value={newProject.liveUrl} onChange={e => setNewProject(p => ({ ...p, liveUrl: e.target.value }))} /></div>
                  <div className="form-group"><label className="form-label">GitHub URL</label><input className="form-input" placeholder="https://github.com/..." value={newProject.githubUrl} onChange={e => setNewProject(p => ({ ...p, githubUrl: e.target.value }))} /></div>
                </div>
                <button className="btn btn-primary" onClick={addProject}><Plus size={15} /> Add Project</button>
              </div>
            </>
          )}

          {activeTab === 'experience' && (
            <>
              <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Work Experience</h2>
              {experience.map((e, i) => (
                <div key={i} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--border)' }}>
                  <h4 style={{ fontSize: '0.95rem' }}>{e.position} @ {e.company}</h4>
                  <p style={{ color: 'var(--text-3)', fontSize: '0.8rem' }}>{e.current ? 'Current' : ''}</p>
                </div>
              ))}
              <div style={{ padding: '20px', background: 'rgba(139,92,246,0.04)', borderRadius: 12, border: '1px dashed rgba(139,92,246,0.3)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--accent2)' }}>+ Add Experience</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group"><label className="form-label">Company *</label><input className="form-input" value={newExp.company} onChange={e => setNewExp(p => ({ ...p, company: e.target.value }))} /></div>
                  <div className="form-group"><label className="form-label">Position *</label><input className="form-input" value={newExp.position} onChange={e => setNewExp(p => ({ ...p, position: e.target.value }))} /></div>
                  <div className="form-group"><label className="form-label">Start Date</label><input className="form-input" type="date" value={newExp.startDate} onChange={e => setNewExp(p => ({ ...p, startDate: e.target.value }))} /></div>
                  <div className="form-group"><label className="form-label">End Date</label><input className="form-input" type="date" value={newExp.endDate} disabled={newExp.current} onChange={e => setNewExp(p => ({ ...p, endDate: e.target.value }))} /></div>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={newExp.current} onChange={e => setNewExp(p => ({ ...p, current: e.target.checked }))} style={{ accentColor: 'var(--accent)' }} />
                  <span style={{ fontSize: '0.875rem' }}>Currently working here</span>
                </label>
                <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={2} value={newExp.description} onChange={e => setNewExp(p => ({ ...p, description: e.target.value }))} /></div>
                <button className="btn btn-primary" onClick={addExperience}><Plus size={15} /> Add Experience</button>
              </div>
            </>
          )}

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
            <button className="btn btn-primary btn-lg" onClick={handleSave} disabled={saving}>
              <Save size={16} /> {saving ? 'Saving...' : 'Save All Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
