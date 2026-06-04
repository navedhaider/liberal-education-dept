import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, title: 'Our Location', lines: ['Department of Liberal Education', '123 University Avenue, Academic Block', 'New Delhi – 110001, India'] },
  { icon: Phone, title: 'Phone Numbers', lines: ['Main Office: +91 11 2345 6789', 'Admissions: +91 11 2345 6790', 'Toll Free: 1800-XXX-XXXX'] },
  { icon: Mail, title: 'Email Addresses', lines: ['General: info@liberaled.edu.in', 'Admissions: admissions@liberaled.edu.in', 'Faculty: faculty@liberaled.edu.in'] },
  { icon: Clock, title: 'Office Hours', lines: ['Monday – Friday: 9:00 AM – 5:00 PM', 'Saturday: 10:00 AM – 2:00 PM', 'Sunday: Closed'] },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errMsg, setErrMsg] = useState('');

  const set = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject) e.subject = 'Required';
    if (!form.message.trim() || form.message.length < 20) e.message = 'Minimum 20 characters';
    return e;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setErrMsg(err.message);
    }
  };

  return (
    <div style={{ paddingTop: 70 }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0d2240 0%, #163459 100%)', padding: '72px 24px', textAlign: 'center' }}>
        <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Get In Touch</div>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(30px, 4vw, 50px)', color: '#fff', margin: '0 0 16px' }}>Contact Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, maxWidth: 520, margin: '0 auto', lineHeight: 1.65 }}>Have questions about admissions, programs, or anything else? We'd love to hear from you.</p>
      </section>

      {/* Info cards */}
      <section style={{ background: '#faf7f2', padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, marginBottom: 60 }}>
            {contactInfo.map(({ icon: Icon, title, lines }, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 12, padding: '28px 24px', boxShadow: '0 2px 12px rgba(13,34,64,0.07)', border: '1px solid rgba(13,34,64,0.06)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: '#0d2240', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={22} color="#c8973a" />
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, color: '#0d2240', margin: '0 0 12px' }}>{title}</h3>
                {lines.map((l, j) => <p key={j} style={{ color: '#64748b', fontSize: 14, margin: '4px 0', lineHeight: 1.5 }}>{l}</p>)}
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40, alignItems: 'start' }}>
            {/* Form */}
            <div style={{ background: '#fff', borderRadius: 16, padding: 'clamp(24px, 4vw, 40px)', boxShadow: '0 4px 24px rgba(13,34,64,0.08)' }}>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', margin: '0 0 8px' }}>Send a Message</h2>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 28 }}>We'll respond within 1–2 working days.</p>

              {status === 'success' && (
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '14px 18px', marginBottom: 24 }}>
                  <CheckCircle size={20} color="#16a34a" />
                  <span style={{ color: '#15803d', fontSize: 15 }}>Message sent! We'll be in touch soon.</span>
                </div>
              )}
              {status === 'error' && (
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '14px 18px', marginBottom: 24 }}>
                  <AlertCircle size={20} color="#dc2626" />
                  <span style={{ color: '#dc2626', fontSize: 15 }}>{errMsg}</span>
                </div>
              )}

              <form onSubmit={submit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 20px' }}>
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Full Name *</label>
                    <input type="text" value={form.name} onChange={e => set('name', e.target.value)} className={`form-input${errors.name ? ' error' : ''}`} placeholder="Your full name" />
                    {errors.name && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Email Address *</label>
                    <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={`form-input${errors.email ? ' error' : ''}`} placeholder="you@email.com" />
                    {errors.email && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.email}</p>}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 20px' }}>
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Phone (optional)</label>
                    <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} className="form-input" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Subject *</label>
                    <select value={form.subject} onChange={e => set('subject', e.target.value)} className={`form-input${errors.subject ? ' error' : ''}`}>
                      <option value="">-- Select a subject --</option>
                      {['Admission Enquiry', 'Course Information', 'Fee Structure', 'Scholarship', 'Faculty Contact', 'Other'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    {errors.subject && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.subject}</p>}
                  </div>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Message *</label>
                  <textarea value={form.message} onChange={e => set('message', e.target.value)} className={`form-input${errors.message ? ' error' : ''}`} rows={5} placeholder="Write your message here..." />
                  {errors.message && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary" disabled={status === 'submitting'} style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
                  {status === 'submitting' ? 'Sending...' : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            </div>

            {/* Map + FAQs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Map placeholder */}
              <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(13,34,64,0.1)', height: 260, background: '#0d2240', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                <MapPin size={42} color="#c8973a" />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', color: '#fff', fontSize: 18, marginBottom: 4 }}>Liberal Education Department</div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>123 University Avenue, New Delhi</div>
                </div>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" style={{ background: '#c8973a', color: '#fff', padding: '8px 20px', borderRadius: 6, fontSize: 13, fontWeight: 600, textDecoration: 'none', marginTop: 4 }}>Open in Maps →</a>
              </div>

              {/* FAQs */}
              <div style={{ background: '#fff', borderRadius: 16, padding: '28px 28px', boxShadow: '0 2px 12px rgba(13,34,64,0.07)' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#0d2240', margin: '0 0 20px' }}>Frequently Asked Questions</h3>
                {[
                  ['What are the admission requirements?', 'Applicants must have completed 10+2 with a minimum of 50% marks. Specific programs may have additional requirements.'],
                  ['When does the academic year begin?', 'The academic year begins in July. Applications are accepted from January to May each year.'],
                  ['Are scholarships available?', 'Yes, we offer merit-based and need-based scholarships. Contact the admissions office for details.'],
                  ['Is there a hostel facility?', 'Yes, separate hostels are available for male and female students on a first-come, first-served basis.'],
                ].map(([q, a], i) => (
                  <div key={i} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: i < 3 ? '1px solid #f0f0f0' : 'none' }}>
                    <div style={{ fontWeight: 600, color: '#0d2240', fontSize: 14, marginBottom: 6 }}>Q: {q}</div>
                    <div style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6 }}>{a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
