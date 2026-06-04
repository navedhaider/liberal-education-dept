import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#081628', color: 'rgba(255,255,255,0.8)', fontFamily: 'Source Sans 3, sans-serif' }}>
      {/* Top bar */}
      <div style={{ background: '#c8973a', padding: '12px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>Admissions Open for 2025–26 Academic Year</span>
          <Link to="/admission">
            <button style={{ background: '#fff', color: '#c8973a', border: 'none', padding: '7px 20px', borderRadius: 5, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Apply Now →</button>
          </Link>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#c8973a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={20} color="#fff" />
              </div>
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: 15 }}>Liberal Education</div>
                <div style={{ color: '#c8973a', fontSize: 10, letterSpacing: '0.1em' }}>DEPARTMENT</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
              Shaping critical thinkers, creative leaders, and responsible citizens through a comprehensive liberal arts education.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'background 0.2s' }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#c8973a', fontFamily: 'Playfair Display, serif', fontSize: 16, marginBottom: 18, marginTop: 0 }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/courses', 'Courses'], ['/admission', 'Admission'], ['/contact', 'Contact']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: 14, padding: '5px 0', transition: 'color 0.2s' }}>
                → {label}
              </Link>
            ))}
          </div>

          {/* Programs */}
          <div>
            <h4 style={{ color: '#c8973a', fontFamily: 'Playfair Display, serif', fontSize: 16, marginBottom: 18, marginTop: 0 }}>Programs</h4>
            {['Bachelor of Arts', 'Bachelor of Science', 'Bachelor of Social Work', 'Master of Liberal Arts', 'Certificate Programs', 'Diploma Courses'].map(p => (
              <div key={p} style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, padding: '5px 0' }}>→ {p}</div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: '#c8973a', fontFamily: 'Playfair Display, serif', fontSize: 16, marginBottom: 18, marginTop: 0 }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={15} color="#c8973a" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>123 University Avenue, Academic Block, New Delhi – 110001</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Phone size={15} color="#c8973a" />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>+91 11 2345 6789</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Mail size={15} color="#c8973a" />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>admissions@liberaled.edu.in</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: 0 }}>© 2025 Liberal Education Department. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map(t => (
              <a key={t} href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
