import { useEffect, useState } from 'react';
import { Search, Filter, Clock, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  category: string;
  duration: string;
  description: string;
  credits: number;
  level: string;
  seats: number;
  fee: number;
}

const categories = ['All', 'Arts', 'Humanities', 'Social Sciences', 'Sciences', 'Languages', 'Philosophy'];
const levels = ['All Levels', 'Undergraduate', 'Postgraduate', 'Certificate', 'Diploma'];

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  'Arts': { bg: '#f3e8ff', text: '#7c3aed', border: '#d8b4fe' },
  'Humanities': { bg: '#ccfbf1', text: '#0d9488', border: '#99f6e4' },
  'Social Sciences': { bg: '#ffedd5', text: '#c2410c', border: '#fed7aa' },
  'Sciences': { bg: '#dbeafe', text: '#1d4ed8', border: '#bfdbfe' },
  'Languages': { bg: '#fce7f3', text: '#be185d', border: '#fbcfe8' },
  'Philosophy': { bg: '#e0e7ff', text: '#4338ca', border: '#c7d2fe' },
};

export default function Courses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All Levels');
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/courses')
      .then(r => r.json())
      .then(data => { setCourses(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description?.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || c.category === activeCategory;
    const matchLevel = activeLevel === 'All Levels' || c.level === activeLevel;
    return matchSearch && matchCat && matchLevel;
  });

  return (
    <div style={{ paddingTop: 70 }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0d2240 0%, #163459 100%)', padding: '72px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/teaching.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Academic Programs</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 5vw, 52px)', color: '#fff', margin: '0 0 20px' }}>Explore Our Courses</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, lineHeight: 1.7, maxWidth: 580, margin: '0 auto' }}>From arts and humanities to sciences and languages — discover programs that ignite your passion and build your future.</p>
        </div>
      </section>

      {/* Filters */}
      <section style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px 24px', position: 'sticky', top: 70, zIndex: 100, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 180 }}>
              <Search size={15} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input type="text" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} className="form-input" style={{ paddingLeft: 36 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                  padding: '7px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'Source Sans 3, sans-serif',
                  background: activeCategory === cat ? '#0d2240' : '#f1f5f9',
                  color: activeCategory === cat ? '#fff' : '#374151',
                  border: 'none', transition: 'all 0.2s',
                }}>{cat}</button>
              ))}
            </div>
            <div style={{ position: 'relative' }}>
              <Filter size={13} color="#9ca3af" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <select value={activeLevel} onChange={e => setActiveLevel(e.target.value)} className="form-input" style={{ paddingLeft: 28, paddingRight: 28, width: 'auto', cursor: 'pointer', minWidth: 150 }}>
                {levels.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section style={{ padding: '48px 24px', background: '#faf7f2', minHeight: 400 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 28, color: '#64748b', fontSize: 15 }}>
            {loading ? 'Loading courses...' : `${filtered.length} course${filtered.length !== 1 ? 's' : ''} found`}
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
              {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 200, background: '#e5e7eb', borderRadius: 12 }} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 24px' }}>
              <BookOpen size={48} color="#d1d5db" style={{ marginBottom: 16 }} />
              <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#9ca3af', fontSize: 22 }}>No courses found</h3>
              <p style={{ color: '#9ca3af' }}>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
              {filtered.map(course => {
                const colors = categoryColors[course.category] || { bg: '#f1f5f9', text: '#374151', border: '#e5e7eb' };
                const isExpanded = expanded === course.id;
                return (
                  <div key={course.id} style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 12px rgba(13,34,64,0.07)', border: '1px solid rgba(13,34,64,0.06)' }}>
                    <div style={{ height: 6, background: colors.text }} />
                    <div style={{ padding: '24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                        <span style={{ background: colors.bg, color: colors.text, border: `1px solid ${colors.border}`, fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>{course.category}</span>
                        <span style={{ background: '#f8fafc', color: '#64748b', fontSize: 12, padding: '3px 10px', borderRadius: 20, border: '1px solid #e5e7eb' }}>{course.level}</span>
                      </div>
                      <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 19, color: '#0d2240', margin: '0 0 10px', lineHeight: 1.3 }}>{course.title}</h3>
                      <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.65, margin: '0 0 12px' }}>
                        {isExpanded ? course.description : (course.description?.slice(0, 110) + '...')}
                      </p>
                      <button onClick={() => setExpanded(isExpanded ? null : course.id)} style={{ background: 'none', border: 'none', color: '#c8973a', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, padding: 0, marginBottom: 16 }}>
                        {isExpanded ? <><ChevronUp size={14} /> Show less</> : <><ChevronDown size={14} /> Read more</>}
                      </button>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, borderTop: '1px solid #f0f0f0', paddingTop: 14 }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, color: '#9ca3af', fontSize: 11, marginBottom: 3 }}><Clock size={11} /> Duration</div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: '#0d2240' }}>{course.duration}</div>
                        </div>
                        <div style={{ textAlign: 'center', borderLeft: '1px solid #f0f0f0', borderRight: '1px solid #f0f0f0' }}>
                          <div style={{ color: '#9ca3af', fontSize: 11, marginBottom: 3 }}>Credits</div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: '#0d2240' }}>{course.credits}</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ color: '#9ca3af', fontSize: 11, marginBottom: 3 }}>Seats</div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: '#0d2240' }}>{course.seats}</div>
                        </div>
                      </div>
                      {isExpanded && (
                        <div style={{ marginTop: 14, padding: '10px 14px', background: '#faf7f2', borderRadius: 8, fontSize: 14, color: '#374151' }}>
                          <strong>Annual Fee:</strong> ₹{course.fee?.toLocaleString('en-IN')}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
