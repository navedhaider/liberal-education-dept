import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, BookOpen, Award, Globe, ChevronRight, Star, GraduationCap, Lightbulb, Heart } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  category: string;
  duration: string;
  description: string;
  credits: number;
}

const stats = [
  { value: '5,200+', label: 'Students Enrolled', icon: Users },
  { value: '120+', label: 'Courses Offered', icon: BookOpen },
  { value: '85+', label: 'Expert Faculty', icon: Award },
  { value: '40+', label: 'Countries Represented', icon: Globe },
];

const highlights = [
  { icon: GraduationCap, title: 'World-Class Faculty', desc: 'Learn from distinguished professors and industry experts with decades of experience in their fields.' },
  { icon: Lightbulb, title: 'Interdisciplinary Learning', desc: 'Combine arts, sciences, and humanities to develop a holistic worldview and versatile skill set.' },
  { icon: Globe, title: 'Global Perspective', desc: 'International exchange programs and global curriculum preparing you for a connected world.' },
  { icon: Heart, title: 'Vibrant Community', desc: 'Join a diverse, inclusive community of learners, thinkers, and changemakers from all walks of life.' },
];

const testimonials = [
  { name: 'Priya Sharma', course: 'BA Philosophy, 2023', text: 'The Liberal Education Department transformed the way I think. The faculty\'s dedication and the interdisciplinary approach gave me tools I use every single day.', rating: 5 },
  { name: 'Arjun Mehta', course: 'MA Literature, 2022', text: 'Studying here was the best decision of my life. The campus culture, the debates, the seminars — everything pushed me to grow beyond my comfort zone.', rating: 5 },
  { name: 'Sarah Johnson', course: 'BSc Psychology, 2024', text: 'The research opportunities and mentorship I received here were exceptional. I\'m now pursuing my PhD at Oxford, thanks to the foundation built here.', rating: 5 },
];

function CourseCard({ course }: { course: Course }) {
  const colors: Record<string, string> = {
    'Arts': '#7c3aed', 'Humanities': '#0d9488', 'Social Sciences': '#dc7a2a',
    'Sciences': '#1d6fb0', 'Languages': '#be185d', 'Philosophy': '#4f46e5',
  };
  const color = colors[course.category] || '#0d2240';
  return (
    <div style={{ borderRadius: 12, overflow: 'hidden', background: '#fff', boxShadow: '0 2px 16px rgba(13,34,64,0.08)', border: '1px solid rgba(13,34,64,0.06)', transition: 'transform 0.2s, box-shadow 0.2s' }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 36px rgba(13,34,64,0.14)'; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(13,34,64,0.08)'; }}
    >
      <div style={{ height: 8, background: color }} />
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'inline-block', background: `${color}18`, color, fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 20, marginBottom: 12 }}>{course.category}</div>
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, color: '#0d2240', margin: '0 0 10px', lineHeight: 1.3 }}>{course.title}</h3>
        <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6, margin: '0 0 16px' }}>{course.description?.slice(0, 100)}...</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f0f0f0', paddingTop: 14 }}>
          <span style={{ fontSize: 13, color: '#64748b' }}>⏱ {course.duration}</span>
          <span style={{ fontSize: 13, color: '#64748b' }}>📚 {course.credits} Credits</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses?limit=6')
      .then(r => r.json())
      .then(data => { setCourses(Array.isArray(data) ? data.slice(0, 6) : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ paddingTop: 70 }}>
      {/* HERO */}
      <section style={{
        minHeight: '92vh',
        background: 'linear-gradient(135deg, #0d2240 0%, #163459 60%, #1a4080 100%)',
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/hero-campus.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(200,151,58,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -120, left: -60, width: 500, height: 500, borderRadius: '50%', background: 'rgba(200,151,58,0.05)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px', position: 'relative', zIndex: 1, width: '100%' }}>
          <div style={{ maxWidth: 700 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(200,151,58,0.15)', border: '1px solid rgba(200,151,58,0.4)', borderRadius: 30, padding: '6px 16px', marginBottom: 28 }}>
              <Star size={14} color="#c8973a" fill="#c8973a" />
              <span style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.05em' }}>Admissions Open 2025–26</span>
            </div>
            <h1 className="animate-fadeInUp" style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 700, lineHeight: 1.15, margin: '0 0 24px' }}>
              Discover the Power of<br />
              <span style={{ color: '#c8973a' }}>Liberal Education</span>
            </h1>
            <p className="animate-fadeInUp delay-100" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 18, lineHeight: 1.7, marginBottom: 40, maxWidth: 560 }}>
              Cultivate critical thinking, creative expression, and global citizenship. Our programs prepare you for a life of purpose, leadership, and lifelong learning.
            </p>
            <div className="animate-fadeInUp delay-200" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to="/admission">
                <button className="btn-gold" style={{ fontSize: 16, padding: '14px 32px' }}>
                  Apply Now <ArrowRight size={18} />
                </button>
              </Link>
              <Link to="/courses">
                <button style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '2px solid rgba(255,255,255,0.4)', padding: '12px 28px', borderRadius: 6, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'Source Sans 3, sans-serif', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  Explore Courses <ChevronRight size={18} />
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.5 }}>
          <span style={{ color: '#fff', fontSize: 11, letterSpacing: '0.15em' }}>SCROLL DOWN</span>
          <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, #fff, transparent)' }} />
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: '#c8973a' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {stats.map(({ value, label, icon: Icon }, i) => (
              <div key={i} style={{ padding: '32px 20px', textAlign: 'center', borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.25)' : 'none' }}>
                <Icon size={26} color="rgba(255,255,255,0.85)" style={{ marginBottom: 8 }} />
                <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 34, fontWeight: 700, color: '#fff', lineHeight: 1 }}>{value}</div>
                <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 500, marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section style={{ background: '#faf7f2', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Why Choose Us</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 3.5vw, 42px)', color: '#0d2240', margin: '0 0 16px' }}>Excellence in Every Dimension</h2>
            <p style={{ color: '#64748b', fontSize: 17, maxWidth: 560, margin: '0 auto', lineHeight: 1.65 }}>We offer an education that goes beyond textbooks — one that shapes character, builds competence, and fosters compassion.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 12, padding: '36px 28px', boxShadow: '0 2px 16px rgba(13,34,64,0.07)', border: '1px solid rgba(13,34,64,0.06)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(13,34,64,0.12)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(13,34,64,0.07)'; }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 12, background: 'rgba(13,34,64,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                  <Icon size={26} color="#0d2240" />
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#0d2240', margin: '0 0 12px' }}>{title}</h3>
                <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES */}
      <section style={{ padding: '80px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>Our Programs</div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3vw, 38px)', color: '#0d2240', margin: 0 }}>Featured Courses</h2>
            </div>
            <Link to="/courses">
              <button className="btn-outline">View All Courses <ArrowRight size={16} /></button>
            </Link>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{ borderRadius: 12, background: '#f1f5f9', height: 260 }} />
              ))}
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
              {courses.map(course => <CourseCard key={course.id} course={course} />)}
            </div>
          )}
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section style={{ padding: '80px 24px', background: '#0d2240' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>About the Department</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3vw, 40px)', color: '#fff', margin: '0 0 24px', lineHeight: 1.25 }}>A Legacy of Intellectual Excellence</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, lineHeight: 1.75, marginBottom: 20 }}>
              Founded in 1965, the Department of Liberal Education has been at the forefront of interdisciplinary scholarship, producing graduates who lead in government, business, arts, and social service.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, lineHeight: 1.75, marginBottom: 36 }}>
              Our commitment to a well-rounded education ensures that every student leaves equipped with the critical thinking, communication, and ethical reasoning skills demanded by the modern world.
            </p>
            <Link to="/about">
              <button className="btn-gold">Learn More About Us <ArrowRight size={16} /></button>
            </Link>
          </div>
          <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
            <img src="/images/library.jpg" alt="Library" style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '80px 24px', background: '#faf7f2' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Student Stories</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(26px, 3vw, 38px)', color: '#0d2240', margin: 0 }}>What Our Students Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 12, padding: '32px 28px', boxShadow: '0 2px 16px rgba(13,34,64,0.07)', border: '1px solid rgba(13,34,64,0.06)' }}>
                <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={15} color="#c8973a" fill="#c8973a" />)}
                </div>
                <p style={{ color: '#374151', fontSize: 15, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ borderTop: '1px solid #f0ead9', paddingTop: 16 }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 600, color: '#0d2240', fontSize: 16 }}>{t.name}</div>
                  <div style={{ color: '#c8973a', fontSize: 13, marginTop: 2 }}>{t.course}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #c8973a, #a67a28)', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 3.5vw, 44px)', color: '#fff', margin: '0 0 20px' }}>Begin Your Journey Today</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, lineHeight: 1.65, marginBottom: 36 }}>Applications for the 2025–26 academic year are now open. Take the first step toward a transformative education.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/admission">
              <button style={{ background: '#fff', color: '#c8973a', border: 'none', padding: '14px 32px', borderRadius: 6, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'Source Sans 3, sans-serif', display: 'inline-flex', alignItems: 'center', gap: 8 }}>Apply for Admission <ArrowRight size={18} /></button>
            </Link>
            <Link to="/contact">
              <button style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.7)', padding: '12px 28px', borderRadius: 6, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'Source Sans 3, sans-serif' }}>Contact Us</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
