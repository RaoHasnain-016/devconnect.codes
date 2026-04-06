import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Clock, DollarSign, Briefcase, Filter, X, Wifi } from 'lucide-react';
import API from '../utils/api';

const CATEGORIES = ['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'design', 'other'];
const TYPES = ['full-time', 'part-time', 'contract', 'freelance', 'internship'];
const LEVELS = ['junior', 'mid', 'senior', 'lead'];

function JobCard({ job }) {
  const salary = job.salaryMin && job.salaryMax
    ? `$${(job.salaryMin / 1000).toFixed(0)}k — $${(job.salaryMax / 1000).toFixed(0)}k`
    : job.salaryMin ? `From $${(job.salaryMin / 1000).toFixed(0)}k` : null;

  const timeAgo = (date) => {
    const days = Math.floor((Date.now() - new Date(date)) / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none' }}>
      <div className="card fade-in" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div style={{
          width: 48, height: 48, borderRadius: 10, background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
          border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, fontSize: '1.1rem', fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--accent)',
        }}>
          {job.company?.[0]}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 4 }}>
            <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-head)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.title}</h3>
            <span style={{ color: 'var(--text-3)', fontSize: '0.75rem', flexShrink: 0 }}>{timeAgo(job.createdAt)}</span>
          </div>
          <p style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.875rem', marginBottom: 10 }}>{job.company}</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <span className="badge badge-type">{job.type}</span>
            <span className="badge badge-senior">{job.level}</span>
            {job.isRemote && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 10px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent3)' }}>
                <Wifi size={10} /> Remote
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
            {job.skills?.slice(0, 4).map(s => <span key={s} className="badge badge-skill" style={{ fontSize: '0.72rem' }}>{s}</span>)}
            {job.skills?.length > 4 && <span style={{ color: 'var(--text-3)', fontSize: '0.75rem', alignSelf: 'center' }}>+{job.skills.length - 4}</span>}
          </div>

          <div style={{ display: 'flex', gap: 16, color: 'var(--text-3)', fontSize: '0.8rem', flexWrap: 'wrap' }}>
            {job.location && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{job.location}</span>}
            {salary && <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--green)', fontWeight: 600 }}><DollarSign size={12} />{salary}</span>}
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Briefcase size={12} />{job.applications?.length || 0} applicants</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ category: '', type: '', level: '', remote: '' });
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 10 });
      if (search) params.set('search', search);
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
      const res = await API.get(`/jobs?${params}`);
      setJobs(res.data.jobs);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, filters, page]);

  useEffect(() => {
    const t = setTimeout(fetchJobs, 300);
    return () => clearTimeout(t);
  }, [fetchJobs]);

  const clearFilters = () => { setFilters({ category: '', type: '', level: '', remote: '' }); setSearch(''); setPage(1); };
  const hasFilters = search || Object.values(filters).some(Boolean);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Developer <span className="gradient-text">Job Board</span></h1>
          <p>{total.toLocaleString()} open positions from top companies worldwide</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 64 }}>
        {/* Search */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
            <input className="form-input" placeholder="Search jobs, companies, skills..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} style={{ paddingLeft: 40 }} />
          </div>
          <button className="btn btn-ghost" onClick={() => setShowFilters(!showFilters)}><Filter size={15} /> Filters</button>
          {hasFilters && <button className="btn btn-ghost" onClick={clearFilters} style={{ color: 'var(--red)' }}><X size={14} /> Clear</button>}
          <Link to="/post-job" className="btn btn-primary">+ Post a Job</Link>
        </div>

        {showFilters && (
          <div className="card" style={{ marginBottom: 24, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {[
              { key: 'category', label: 'Category', opts: CATEGORIES },
              { key: 'type', label: 'Job Type', opts: TYPES },
              { key: 'level', label: 'Level', opts: LEVELS },
            ].map(({ key, label, opts }) => (
              <div key={key} className="form-group" style={{ minWidth: 160 }}>
                <label className="form-label">{label}</label>
                <select className="form-input" value={filters[key]} onChange={e => { setFilters(p => ({ ...p, [key]: e.target.value })); setPage(1); }}>
                  <option value="">All</option>
                  {opts.map(o => <option key={o} value={o}>{o.replace('-', ' ')}</option>)}
                </select>
              </div>
            ))}
            <div className="form-group" style={{ minWidth: 140 }}>
              <label className="form-label">Work Style</label>
              <select className="form-input" value={filters.remote} onChange={e => { setFilters(p => ({ ...p, remote: e.target.value })); setPage(1); }}>
                <option value="">Any</option>
                <option value="true">Remote Only</option>
              </select>
            </div>
          </div>
        )}

        {!loading && <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', marginBottom: 20 }}>{total} jobs found</p>}

        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : jobs.length === 0 ? (
          <div className="empty-state"><Briefcase size={48} /><h3>No jobs found</h3><p>Try different search terms</p></div>
        ) : (
          <div className="jobs-grid">
            {jobs.map(job => <JobCard key={job._id} job={job} />)}
          </div>
        )}

        {pages > 1 && (
          <div className="pagination">
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
