import { CheckCircle, Target, Eye, Heart } from 'lucide-react';

const faculty = [
  { name: 'Dr. Meera Krishnan', role: 'Head of Department', subject: 'Philosophy & Ethics', img: '/images/faculty-1.jpg', bio: 'PhD from JNU, 22 years of teaching experience. Author of 4 books on contemporary ethics.' },
  { name: 'Prof. Rajesh Verma', role: 'Associate Professor', subject: 'History & Culture', img: '/images/faculty-2.jpg', bio: 'Specializes in South Asian history. Fulbright Scholar, visiting professor at Oxford.' },
  { name: 'Dr. Ananya Bose', role: 'Assistant Professor', subject: 'Literature & Gender Studies', img: '/images/faculty-3.jpg', bio: 'Published researcher in postcolonial literature. Ted Fellow 2021.' },
  { name: 'Prof. Samuel D\'Cruz', role: 'Senior Professor', subject: 'Political Science & IR', img: '/images/faculty-4.jpg', bio: 'Former UN consultant, 30 years of experience in international relations and diplomacy.' },
];

const milestones = [
  { year: '1965', event: 'Department founded as part of the National University initiative' },
  { year: '1978', event: 'First batch of Master of Liberal Arts graduates' },
  { year: '1990', event: 'Established international exchange programs with 12 universities' },
  { year: '2003', event: 'Launched interdisciplinary research center' },
  { year: '2015', event: 'Golden Jubilee — recognized as top Liberal Arts department in India' },
  { year: '2022', event: 'Launched online and hybrid learning programs' },
];

const values = [
  'Critical and independent thinking',
  'Respect for diverse perspectives',
  'Commitment to social justice',
  'Academic integrity and excellence',
  'Lifelong learning and curiosity',
  'Ethical leadership and service',
];

export default function About() {
  return (
    <div style={{ paddingTop: 70 }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0d2240 0%, #163459 100%)', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/about-students.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>Our Story</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 5vw, 56px)', color: '#fff', margin: '0 0 20px' }}>About the Department</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 18, lineHeight: 1.7, maxWidth: 640, margin: '0 auto' }}>
            For over five decades, we have been shaping minds and building futures through the transformative power of liberal education.
          </p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section style={{ padding: '80px 24px', background: '#faf7f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
            <div style={{ background: '#0d2240', borderRadius: 12, padding: '40px 32px', color: '#fff' }}>
              <Target size={36} color="#c8973a" style={{ marginBottom: 20 }} />
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, margin: '0 0 16px' }}>Our Mission</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.7, margin: 0 }}>
                To provide a rigorous, inclusive, and transformative liberal education that empowers students to think critically, communicate effectively, and act ethically in a complex, interconnected world.
              </p>
            </div>
            <div style={{ background: '#c8973a', borderRadius: 12, padding: '40px 32px', color: '#fff' }}>
              <Eye size={36} color="#fff" style={{ marginBottom: 20 }} />
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, margin: '0 0 16px' }}>Our Vision</h3>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, lineHeight: 1.7, margin: 0 }}>
                To be the premier institution of liberal arts education in South Asia, recognized globally for academic excellence, research innovation, and the holistic development of socially responsible leaders.
              </p>
            </div>
            <div style={{ background: '#fff', borderRadius: 12, padding: '40px 32px', boxShadow: '0 2px 16px rgba(13,34,64,0.08)', border: '1px solid rgba(13,34,64,0.06)' }}>
              <Heart size={36} color="#0d2240" style={{ marginBottom: 20 }} />
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#0d2240', margin: '0 0 16px' }}>Our Values</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {values.map((v, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle size={16} color="#c8973a" />
                    <span style={{ color: '#374151', fontSize: 14 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'start' }}>
          <div>
            <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Our History</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3vw, 40px)', color: '#0d2240', margin: '0 0 20px' }}>A Legacy Built Over 60 Years</h2>
            <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.75, marginBottom: 16 }}>
              The Department of Liberal Education was established in 1965 as part of a national initiative to bring interdisciplinary learning to Indian universities. From its humble beginnings with just 3 faculty members and 40 students, it has grown into one of the most respected departments in the country.
            </p>
            <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.75 }}>
              Today, with over 85 faculty members, 5,200 enrolled students, and alumni in leadership positions across the globe, we continue to uphold our founding principle: that a broad, humanistic education is the best preparation for life.
            </p>
            <div style={{ marginTop: 32 }}>
              <img src="/images/teaching.jpg" alt="Teaching" style={{ width: '100%', borderRadius: 12, objectFit: 'cover', height: 240 }} />
            </div>
          </div>
          <div>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, color: '#0d2240', margin: '0 0 28px' }}>Key Milestones</h3>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 20, paddingBottom: 28, position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#0d2240', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c8973a', fontWeight: 700, fontSize: 11, fontFamily: 'Source Sans 3, sans-serif', flexShrink: 0, textAlign: 'center' }}>{m.year}</div>
                  {i < milestones.length - 1 && <div style={{ width: 2, flex: 1, background: 'linear-gradient(to bottom, #0d2240, #e5e7eb)', marginTop: 4, minHeight: 24 }} />}
                </div>
                <div style={{ paddingTop: 12 }}>
                  <p style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, margin: 0 }}>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section style={{ padding: '80px 24px', background: '#faf7f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Our Team</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3vw, 40px)', color: '#0d2240', margin: 0 }}>Meet Our Faculty</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
            {faculty.map((f, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 16px rgba(13,34,64,0.08)', border: '1px solid rgba(13,34,64,0.06)', transition: 'transform 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'none'}
              >
                <div style={{ height: 220, overflow: 'hidden' }}>
                  <img src={f.img} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, color: '#0d2240', margin: '0 0 4px' }}>{f.name}</h3>
                  <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{f.role}</div>
                  <div style={{ color: '#64748b', fontSize: 13, marginBottom: 12 }}>{f.subject}</div>
                  <p style={{ color: '#374151', fontSize: 13, lineHeight: 1.6, margin: 0 }}>{f.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section style={{ padding: '60px 24px', background: '#0d2240' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 28, marginBottom: 16 }}>Accreditations & Rankings</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, marginBottom: 40 }}>Recognized by leading national and international bodies for academic excellence.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            {['NAAC A++ Grade', 'UGC Recognized', 'NIRF Rank #12', 'QS World Ranking', 'AIU Member', 'Commonwealth Universities'].map(a => (
              <div key={a} style={{ background: 'rgba(200,151,58,0.15)', border: '1px solid rgba(200,151,58,0.4)', borderRadius: 8, padding: '12px 20px', color: '#c8973a', fontWeight: 600, fontSize: 14 }}>{a}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
