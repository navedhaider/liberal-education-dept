import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/admission', label: 'Admission' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: '#0d2240',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
      transition: 'box-shadow 0.3s',
      borderBottom: '2px solid #c8973a',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#c8973a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontWeight: 700, fontSize: 16, lineHeight: 1.1 }}>Liberal Education</div>
              <div style={{ color: '#c8973a', fontSize: 10, letterSpacing: '0.1em', fontWeight: 600 }}>DEPARTMENT</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div id="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} style={{
                padding: '8px 16px', borderRadius: 5,
                fontFamily: 'Source Sans 3, sans-serif', fontWeight: 500, fontSize: 15,
                textDecoration: 'none',
                color: location.pathname === link.to ? '#c8973a' : 'rgba(255,255,255,0.88)',
                background: location.pathname === link.to ? 'rgba(200,151,58,0.12)' : 'transparent',
                borderBottom: location.pathname === link.to ? '2px solid #c8973a' : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
                {link.label}
              </Link>
            ))}
            <Link to="/admission" style={{ marginLeft: 12 }}>
              <button className="btn-gold" style={{ padding: '9px 22px', fontSize: 14 }}>Apply Now</button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button id="nav-toggle" onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', padding: 4, display: 'none' }}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div style={{
            position: 'absolute', top: 72, left: 0, right: 0,
            background: '#0d2240',
            borderTop: '1px solid rgba(200,151,58,0.3)',
            padding: '16px 24px 24px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}>
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} style={{
                display: 'block', padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                fontFamily: 'Source Sans 3, sans-serif', fontWeight: 500, fontSize: 16,
                textDecoration: 'none',
                color: location.pathname === link.to ? '#c8973a' : 'rgba(255,255,255,0.88)',
              }}>
                {link.label}
              </Link>
            ))}
            <Link to="/admission" style={{ display: 'block', marginTop: 16 }}>
              <button className="btn-gold" style={{ width: '100%', justifyContent: 'center' }}>Apply Now</button>
            </Link>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #nav-desktop { display: none !important; }
          #nav-toggle { display: block !important; }
        }
        @media (min-width: 769px) {
          #nav-toggle { display: none !important; }
          #nav-desktop { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
