import { useState } from 'react';
import { CheckCircle, ChevronRight, User, BookOpen, FileText, Send, AlertCircle } from 'lucide-react';

const steps = [
  { id: 1, label: 'Personal Info', icon: User },
  { id: 2, label: 'Academic Background', icon: BookOpen },
  { id: 3, label: 'Course Selection', icon: FileText },
  { id: 4, label: 'Review & Submit', icon: Send },
];

const programOptions = [
  'BA (Hons) in Philosophy',
  'BA (Hons) in History',
  'BA (Hons) in English Literature',
  'BA (Hons) in Political Science',
  'BA (Hons) in Sociology',
  'BA (Hons) in Psychology',
  'BSc (Hons) in Environmental Science',
  'BSc (Hons) in Cognitive Science',
  'MA in Liberal Arts',
  'MA in History',
  'MA in Literature',
  'MA in Political Science',
  'MSc in Psychology',
  'Diploma in Creative Writing',
  'Certificate in Cultural Studies',
  'Certificate in Gender Studies',
];

const initialForm = {
  first_name: '', last_name: '', dob: '', gender: '', nationality: 'Indian',
  email: '', phone: '', address: '', city: '', state: '', pincode: '',
  tenth_board: '', tenth_year: '', tenth_percentage: '',
  twelfth_board: '', twelfth_year: '', twelfth_percentage: '', twelfth_stream: '',
  graduation_college: '', graduation_year: '', graduation_percentage: '', graduation_degree: '',
  program: '', intake_year: '2025', mode: 'Regular', motivation: '', how_heard: '',
  declaration: false as boolean,
};

type FormData = typeof initialForm;

function validate(step: number, form: FormData) {
  const errs: Partial<Record<keyof FormData, string>> = {};
  if (step === 1) {
    if (!form.first_name.trim()) errs.first_name = 'Required';
    if (!form.last_name.trim()) errs.last_name = 'Required';
    if (!form.dob) errs.dob = 'Required';
    if (!form.gender) errs.gender = 'Required';
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) errs.email = 'Valid email required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errs.phone = '10-digit number required';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.state.trim()) errs.state = 'Required';
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode)) errs.pincode = '6-digit pincode required';
  }
  if (step === 2) {
    if (!form.tenth_board.trim()) errs.tenth_board = 'Required';
    if (!form.tenth_year.trim()) errs.tenth_year = 'Required';
    if (!form.tenth_percentage.trim()) errs.tenth_percentage = 'Required';
    if (!form.twelfth_board.trim()) errs.twelfth_board = 'Required';
    if (!form.twelfth_year.trim()) errs.twelfth_year = 'Required';
    if (!form.twelfth_percentage.trim()) errs.twelfth_percentage = 'Required';
    if (!form.twelfth_stream.trim()) errs.twelfth_stream = 'Required';
  }
  if (step === 3) {
    if (!form.program) errs.program = 'Please select a program';
    if (!form.motivation.trim() || form.motivation.trim().length < 50) errs.motivation = 'Minimum 50 characters required';
    if (!form.declaration) errs.declaration = 'You must agree to the declaration';
  }
  return errs;
}

export default function Admission() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [appId, setAppId] = useState('');

  const set = (field: keyof FormData, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const next = () => {
    const errs = validate(step, form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const back = () => { setErrors({}); setStep(s => s - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const submit = async () => {
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setAppId(data.application_id || `LED-2025-${Math.floor(10000 + Math.random() * 90000)}`);
      setSubmitted(true);
    } catch (e: any) {
      setSubmitError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const Field = ({ field, label, type = 'text', placeholder = '', optional = false }: { field: keyof FormData; label: string; type?: string; placeholder?: string; optional?: boolean }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}{!optional && ' *'}</label>
      <input type={type} value={form[field] as string} onChange={e => set(field, e.target.value)} placeholder={placeholder} className={`form-input${errors[field] ? ' error' : ''}`} />
      {errors[field] && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4, margin: '4px 0 0' }}>{errors[field]}</p>}
    </div>
  );

  const Select = ({ field, label, options, optional = false }: { field: keyof FormData; label: string; options: string[]; optional?: boolean }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}{!optional && ' *'}</label>
      <select value={form[field] as string} onChange={e => set(field, e.target.value)} className={`form-input${errors[field] ? ' error' : ''}`}>
        <option value="">-- Select --</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      {errors[field] && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4, margin: '4px 0 0' }}>{errors[field]}</p>}
    </div>
  );

  if (submitted) {
    return (
      <div style={{ paddingTop: 70, minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf7f2', padding: '100px 24px' }}>
        <div style={{ maxWidth: 560, width: '100%', margin: '0 auto', padding: '48px 40px', background: '#fff', borderRadius: 16, boxShadow: '0 4px 32px rgba(13,34,64,0.12)', textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <CheckCircle size={44} color="#16a34a" />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 30, color: '#0d2240', margin: '0 0 12px' }}>Application Submitted!</h2>
          <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.6, marginBottom: 24 }}>Thank you, <strong>{form.first_name}</strong>! Your application has been received and is under review.</p>
          <div style={{ background: '#faf7f2', borderRadius: 10, padding: '16px 24px', marginBottom: 28, border: '1px solid #e5d9c8' }}>
            <div style={{ color: '#64748b', fontSize: 13, marginBottom: 4 }}>Application ID</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', fontWeight: 700 }}>{appId}</div>
          </div>
          <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.6, marginBottom: 28 }}>A confirmation email will be sent to <strong>{form.email}</strong>. Our admissions team will contact you within 5–7 working days.</p>
          <button onClick={() => { setSubmitted(false); setForm(initialForm); setStep(1); setAppId(''); }} className="btn-primary">Submit Another Application</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 70 }}>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0d2240 0%, #163459 100%)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ color: '#c8973a', fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Admissions 2025–26</div>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(28px, 4vw, 48px)', color: '#fff', margin: '0 0 16px' }}>Online Admission Form</h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>Complete all steps to submit your application. Fields marked * are required.</p>
      </section>

      {/* Stepper */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '20px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {steps.map((s, i) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: step > s.id ? '#16a34a' : step === s.id ? '#0d2240' : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                  {step > s.id ? <CheckCircle size={20} color="#fff" /> : <s.icon size={18} color={step === s.id ? '#c8973a' : '#9ca3af'} />}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: step === s.id ? '#0d2240' : '#9ca3af', whiteSpace: 'nowrap' }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div style={{ width: 48, height: 2, background: step > s.id ? '#16a34a' : '#e5e7eb', margin: '0 6px', marginBottom: 20, transition: 'all 0.3s', flexShrink: 0 }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <section style={{ padding: '48px 24px', background: '#faf7f2', minHeight: 500 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', background: '#fff', borderRadius: 16, padding: 'clamp(24px, 4vw, 40px)', boxShadow: '0 4px 24px rgba(13,34,64,0.08)' }}>

          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', margin: '0 0 8px' }}>Personal Information</h2>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 32 }}>Please enter your personal details accurately as per official documents.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 24px' }}>
                <Field field="first_name" label="First Name" placeholder="e.g. Priya" />
                <Field field="last_name" label="Last Name" placeholder="e.g. Sharma" />
                <Field field="dob" label="Date of Birth" type="date" />
                <Select field="gender" label="Gender" options={['Male', 'Female', 'Non-binary', 'Prefer not to say']} />
                <Field field="nationality" label="Nationality" />
                <Field field="email" label="Email Address" type="email" placeholder="you@email.com" />
                <Field field="phone" label="Mobile Number" type="tel" placeholder="10-digit number" />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Address *</label>
                <textarea value={form.address} onChange={e => set('address', e.target.value)} className={`form-input${errors.address ? ' error' : ''}`} rows={2} placeholder="Street address, building, area" />
                {errors.address && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 4 }}>{errors.address}</p>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0 24px' }}>
                <Field field="city" label="City" />
                <Field field="state" label="State" />
                <Field field="pincode" label="PIN Code" placeholder="6 digits" />
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', margin: '0 0 8px' }}>Academic Background</h2>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 32 }}>Provide details of your educational qualifications.</p>

              <div style={{ background: '#faf7f2', borderRadius: 10, padding: '16px 20px', marginBottom: 24, borderLeft: '3px solid #0d2240' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, color: '#0d2240', margin: '0 0 16px' }}>10th Standard (SSC / Matriculation)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0 24px' }}>
                  <Field field="tenth_board" label="Board / University" placeholder="e.g. CBSE" />
                  <Field field="tenth_year" label="Year of Passing" placeholder="e.g. 2020" />
                  <Field field="tenth_percentage" label="Percentage / CGPA" placeholder="e.g. 88.5" />
                </div>
              </div>

              <div style={{ background: '#faf7f2', borderRadius: 10, padding: '16px 20px', marginBottom: 24, borderLeft: '3px solid #c8973a' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, color: '#0d2240', margin: '0 0 16px' }}>12th Standard (HSC / Intermediate)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0 24px' }}>
                  <Field field="twelfth_board" label="Board / University" placeholder="e.g. CBSE" />
                  <Field field="twelfth_year" label="Year of Passing" placeholder="e.g. 2022" />
                  <Field field="twelfth_percentage" label="Percentage / CGPA" placeholder="e.g. 91.2" />
                  <Select field="twelfth_stream" label="Stream" options={['Arts / Humanities', 'Science (PCM)', 'Science (PCB)', 'Commerce', 'Vocational', 'Other']} />
                </div>
              </div>

              <div style={{ background: '#faf7f2', borderRadius: 10, padding: '16px 20px', borderLeft: '3px solid #64748b' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, color: '#0d2240', margin: '0 0 4px' }}>Graduation <span style={{ fontSize: 14, color: '#64748b', fontFamily: 'Source Sans 3, sans-serif', fontWeight: 400 }}>(if applicable)</span></h3>
                <p style={{ color: '#9ca3af', fontSize: 13, marginBottom: 16 }}>Leave blank if not applicable.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0 24px' }}>
                  <Field field="graduation_college" label="College / University" placeholder="Institution name" optional />
                  <Field field="graduation_degree" label="Degree" placeholder="e.g. BA English" optional />
                  <Field field="graduation_year" label="Year of Passing" placeholder="e.g. 2024" optional />
                  <Field field="graduation_percentage" label="Percentage / CGPA" placeholder="e.g. 78.0" optional />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', margin: '0 0 8px' }}>Course Selection</h2>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 32 }}>Choose your preferred program and provide a statement of purpose.</p>
              <Select field="program" label="Program Applied For" options={programOptions} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 24px' }}>
                <Select field="intake_year" label="Intake Year" options={['2025', '2026']} />
                <Select field="mode" label="Mode of Study" options={['Regular', 'Distance', 'Online', 'Part-time']} />
              </div>
              <Select field="how_heard" label="How did you hear about us?" options={['School / College', 'Social Media', 'Website', 'Friend / Family', 'Advertisement', 'Education Fair', 'Other']} />
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Statement of Purpose *</label>
                <p style={{ fontSize: 13, color: '#64748b', marginBottom: 8, marginTop: 0 }}>Explain why you wish to pursue this program and your future goals. (Minimum 50 characters)</p>
                <textarea value={form.motivation} onChange={e => set('motivation', e.target.value)} className={`form-input${errors.motivation ? ' error' : ''}`} rows={5} placeholder="Describe your motivation, interests, and career aspirations..." />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  {errors.motivation ? <p style={{ color: '#dc2626', fontSize: 12, margin: 0 }}>{errors.motivation}</p> : <span />}
                  <span style={{ fontSize: 12, color: form.motivation.length >= 50 ? '#16a34a' : '#9ca3af' }}>{form.motivation.length} / 50 min</span>
                </div>
              </div>
              <div style={{ background: '#faf7f2', borderRadius: 10, padding: '20px 24px', border: '1px solid #e5d9c8' }}>
                <label style={{ display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.declaration} onChange={e => set('declaration', e.target.checked)} style={{ marginTop: 3, width: 16, height: 16, flexShrink: 0, accentColor: '#0d2240' }} />
                  <span style={{ fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                    I hereby declare that all the information provided in this application is true and correct to the best of my knowledge. I understand that any false information may result in the cancellation of my admission.
                  </span>
                </label>
                {errors.declaration && <p style={{ color: '#dc2626', fontSize: 12, marginTop: 10 }}>{errors.declaration}</p>}
              </div>
            </div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 26, color: '#0d2240', margin: '0 0 8px' }}>Review & Submit</h2>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 32 }}>Please review your application before final submission.</p>
              {[
                { title: 'Personal Information', fields: [
                  ['Full Name', `${form.first_name} ${form.last_name}`],
                  ['Date of Birth', form.dob], ['Gender', form.gender], ['Nationality', form.nationality],
                  ['Email', form.email], ['Phone', form.phone],
                  ['Address', `${form.address}, ${form.city}, ${form.state} – ${form.pincode}`],
                ]},
                { title: 'Academic Background', fields: [
                  ['10th Board', form.tenth_board], ['10th Year', form.tenth_year], ['10th %', form.tenth_percentage],
                  ['12th Board', form.twelfth_board], ['12th Year', form.twelfth_year], ['12th %', form.twelfth_percentage], ['12th Stream', form.twelfth_stream],
                  ...(form.graduation_college ? [['Graduation', `${form.graduation_degree}, ${form.graduation_college}`]] : []),
                ]},
                { title: 'Course Selection', fields: [
                  ['Program', form.program], ['Intake Year', form.intake_year], ['Mode', form.mode], ['How Heard', form.how_heard],
                ]},
              ].map(section => (
                <div key={section.title} style={{ marginBottom: 28 }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, color: '#0d2240', margin: '0 0 14px', paddingBottom: 8, borderBottom: '2px solid #f0ead9' }}>{section.title}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px 24px' }}>
                    {section.fields.map(([k, v]) => (
                      <div key={k} style={{ display: 'flex', gap: 8 }}>
                        <span style={{ fontSize: 13, color: '#9ca3af', minWidth: 110, flexShrink: 0 }}>{k}:</span>
                        <span style={{ fontSize: 13, color: '#374151', fontWeight: 500 }}>{v || '—'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div style={{ background: '#faf7f2', borderRadius: 10, padding: '16px 20px', marginBottom: 20, border: '1px solid #e5d9c8' }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#0d2240', marginBottom: 6 }}>Statement of Purpose</div>
                <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.65, margin: 0 }}>{form.motivation}</p>
              </div>
              {submitError && (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '12px 16px', marginBottom: 20 }}>
                  <AlertCircle size={18} color="#dc2626" />
                  <span style={{ color: '#dc2626', fontSize: 14 }}>{submitError}</span>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 36, paddingTop: 24, borderTop: '1px solid #f0f0f0' }}>
            {step > 1 ? (
              <button onClick={back} className="btn-outline">← Back</button>
            ) : <span />}
            {step < 4 ? (
              <button onClick={next} className="btn-primary">Continue <ChevronRight size={16} /></button>
            ) : (
              <button onClick={submit} className="btn-gold" disabled={submitting}>
                {submitting ? 'Submitting...' : <><Send size={16} /> Submit Application</>}
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
