import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Github, Linkedin, Star, Eye, Filter, X } from 'lucide-react';
import API from '../utils/api';

const LEVELS = ['junior', 'mid', 'senior', 'lead'];
const AVAILABILITY = ['available', 'busy', 'not-available'];

function DevCard({ dev }) {
  const initials = dev.name?.[0]?.toUpperCase();
  const availColor = dev.availability === 'available' ? 'badge-available' : dev.availability === 'busy' ? 'badge-busy' : 'badge-unavailable';

  return (
    <Link to={`/developers/${dev._id}`} style={{ textDecoration: 'none' }}>
      <div className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16, cursor: 'pointer', height: '100%' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          {dev.avatar
            ? <img src={dev.avatar} alt={dev.name} className="avatar" style={{ width: 56, height: 56 }} />
            : <div className="avatar" style={{ width: 56, height: 56, fontSize: 22 }}>{initials}</div>
          }
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-head)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{dev.name}</h3>
              {dev.isVerified && <Star size={13} color="#f59e0b" fill="#f59e0b" />}
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: '0.83rem', marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {dev.title || 'Developer'}
            </p>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className={`badge ${availColor}`}>{dev.availability || 'available'}</span>
              {dev.skillLevel && <span className="badge badge-senior">{dev.skillLevel}</span>}
            </div>
          </div>
        </div>

        {dev.bio && (
          <p style={{ color: 'var(--text-2)', fontSize: '0.83rem', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {dev.bio}
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {dev.skills?.slice(0, 4).map(s => (
            <span key={s} className="badge badge-skill" style={{ fontSize: '0.72rem' }}>{s}</span>
          ))}
          {dev.skills?.length > 4 && <span style={{ color: 'var(--text-3)', fontSize: '0.75rem', padding: '4px 4px' }}>+{dev.skills.length - 4}</span>}
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {dev.github && <a href={dev.github} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ color: 'var(--text-3)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}><Github size={15} /></a>}
            {dev.linkedin && <a href={dev.linkedin} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ color: 'var(--text-3)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}><Linkedin size={15} /></a>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-3)', fontSize: '0.75rem' }}>
            <Eye size={12} /> {dev.profileViews || 0} views
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Developers() {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ level: '', availability: '' });
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const LIMIT = 12;

  const fetchDevelopers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: LIMIT });
      if (search) params.set('search', search);
      if (filters.level) params.set('level', filters.level);
      if (filters.availability) params.set('availability', filters.availability);
      const res = await API.get(`/developers?${params}`);
      setDevelopers(res.data.developers);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, filters, page]);

  useEffect(() => {
    const timer = setTimeout(fetchDevelopers, 300);
    return () => clearTimeout(timer);
  }, [fetchDevelopers]);

  const clearFilters = () => { setFilters({ level: '', availability: '' }); setSearch(''); setPage(1); };
  const hasFilters = search || filters.level || filters.availability;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Find Top <span className="gradient-text">Developers</span></h1>
          <p>Browse {total.toLocaleString()} skilled developers ready to join your team</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 64 }}>
        {/* Search & Filter bar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 28, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' }} />
            <input
              className="form-input"
              placeholder="Search by name, skill, title..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              style={{ paddingLeft: 40 }}
            />
          </div>
          <button className="btn btn-ghost" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={15} /> Filters {showFilters ? <X size={13} /> : null}
          </button>
          {hasFilters && <button className="btn btn-ghost" onClick={clearFilters} style={{ color: 'var(--red)' }}><X size={14} /> Clear</button>}
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="card" style={{ marginBottom: 28, display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <div className="form-group" style={{ minWidth: 180 }}>
              <label className="form-label">Experience Level</label>
              <select className="form-input" value={filters.level} onChange={e => { setFilters(p => ({ ...p, level: e.target.value })); setPage(1); }}>
                <option value="">All Levels</option>
                {LEVELS.map(l => <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ minWidth: 180 }}>
              <label className="form-label">Availability</label>
              <select className="form-input" value={filters.availability} onChange={e => { setFilters(p => ({ ...p, availability: e.target.value })); setPage(1); }}>
                <option value="">Any</option>
                {AVAILABILITY.map(a => <option key={a} value={a}>{a.replace('-', ' ')}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Results count */}
        {!loading && (
          <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', marginBottom: 24 }}>
            Showing {developers.length} of {total} developers
            {hasFilters && <span style={{ color: 'var(--accent)', marginLeft: 8 }}>• Filtered</span>}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : developers.length === 0 ? (
          <div className="empty-state">
            <Users size={48} />
            <h3>No developers found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="dev-grid">
            {developers.map(dev => <DevCard key={dev._id} dev={dev} />)}
          </div>
        )}

        {/* Pagination */}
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
