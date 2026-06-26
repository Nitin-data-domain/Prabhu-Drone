import React, { useState, useRef, useEffect } from 'react';

const PROGRAMS = [
  { value: '', label: '-- Select a Program --' },
  { value: '7day', label: '7-Day Certificate Program' },
  { value: '15day', label: '15-Day Certificate Program' },
  { value: 'diploma', label: 'Diploma in UAV Engineering' },
];

const INITIAL_FORM = {
  applicant_name: '',
  email: '',
  phone: '',
  selected_program: '',
  message: '',
};

const INITIAL_ERRORS = {
  applicant_name: '',
  email: '',
  phone: '',
  selected_program: '',
};

function validate(form) {
  const errors = { ...INITIAL_ERRORS };
  if (!form.applicant_name.trim() || form.applicant_name.trim().length < 2) {
    errors.applicant_name = 'Full name is required (min 2 characters).';
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'A valid email address is required.';
  }
  if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!form.selected_program) {
    errors.selected_program = 'Please select a program.';
  }
  return errors;
}

function hasErrors(errors) {
  return Object.values(errors).some((v) => v !== '');
}

export default function LeadForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      const newErrors = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ applicant_name: true, email: true, phone: true, selected_program: true });
    const newErrors = validate(form);
    setErrors(newErrors);
    if (hasErrors(newErrors)) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/leads/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(INITIAL_FORM);
        setTouched({});
        setErrors(INITIAL_ERRORS);
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.detail || 'Submission failed. Please try again.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and retry.');
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f1628] to-[#0a0f1e]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1e3a5f] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#00b4d8]/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div className={`space-y-8 transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="space-y-5">
              <div className="section-label max-w-xs">Admissions</div>
              <h2 id="contact-heading" className="text-4xl lg:text-5xl font-bold">
                <span className="text-[#f0f4ff]">Start Your</span>
                <br />
                <span className="gradient-text-cyan">Application</span>
              </h2>
              <p className="text-[#94a3b8] text-lg leading-relaxed max-w-md">
                Complete the inquiry form and our admissions team will contact you
                within 24 hours with detailed program information, batch schedules,
                and fee structure.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                { label: 'Email', value: 'admissions@prabhudrone.com' },
                { label: 'Phone', value: '+91 89791 36222' },
                { label: 'Landline', value: '0121-2992399' },
                { label: 'Location', value: 'Atrara, Hapur-Meerut, 245206' },
                { label: 'Hours', value: 'Mon – Sat, 9:00 AM – 6:00 PM IST' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-[11px] font-mono tracking-[0.15em] uppercase text-[#64748b] w-20 flex-shrink-0">
                    {item.label}
                  </span>
                  <span className="h-px flex-1 bg-[#1e3a5f]/60 max-w-6" />
                  <span className="text-sm text-[#94a3b8]">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { title: 'Industry Aligned', sub: 'Curriculum' },
                { title: 'Certified', sub: 'Instructors' },
                { title: 'Field Training', sub: 'Included' },
                { title: 'Job Support', sub: 'Post-Program' },
              ].map((b) => (
                <div key={b.title} className="card-glass border border-[#1e3a5f]/60 rounded-xl p-4">
                  <p className="text-sm font-semibold text-[#f0f4ff]">{b.title}</p>
                  <p className="text-xs text-[#64748b]">{b.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="card-glass border border-[#1e3a5f]/60 rounded-2xl p-8 lg:p-10">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00b4d8]/50 to-transparent rounded-t-2xl" />

              {status === 'success' ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#00b4d8]/15 border border-[#00b4d8]/40 flex items-center justify-center mx-auto">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                      <path d="M6 14l6 6 10-12" stroke="#00b4d8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#f0f4ff]">Application Received</h3>
                  <p className="text-[#94a3b8] max-w-xs mx-auto text-sm">
                    Thank you. Our admissions team will reach out to you within 24 business hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-outline text-xs mt-4"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Admission inquiry form">
                  <div className="space-y-1.5">
                    <p className="text-xl font-bold text-[#f0f4ff]">Admission Inquiry</p>
                    <p className="text-sm text-[#64748b]">All fields marked are required.</p>
                  </div>

                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="applicant_name" className="block text-xs font-mono tracking-[0.15em] uppercase text-[#94a3b8]">
                      Full Name
                    </label>
                    <input
                      id="applicant_name"
                      name="applicant_name"
                      type="text"
                      value={form.applicant_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your full name"
                      className={`input-field ${errors.applicant_name && touched.applicant_name ? 'error' : ''}`}
                      aria-required="true"
                      aria-describedby={errors.applicant_name && touched.applicant_name ? 'name-error' : undefined}
                      autoComplete="name"
                    />
                    {errors.applicant_name && touched.applicant_name && (
                      <p id="name-error" role="alert" className="text-xs text-red-400 font-mono">
                        {errors.applicant_name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-mono tracking-[0.15em] uppercase text-[#94a3b8]">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="you@example.com"
                      className={`input-field ${errors.email && touched.email ? 'error' : ''}`}
                      aria-required="true"
                      aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                      autoComplete="email"
                    />
                    {errors.email && touched.email && (
                      <p id="email-error" role="alert" className="text-xs text-red-400 font-mono">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-xs font-mono tracking-[0.15em] uppercase text-[#94a3b8]">
                      Mobile Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="10-digit mobile number"
                      className={`input-field ${errors.phone && touched.phone ? 'error' : ''}`}
                      aria-required="true"
                      aria-describedby={errors.phone && touched.phone ? 'phone-error' : undefined}
                      autoComplete="tel"
                      maxLength={10}
                    />
                    {errors.phone && touched.phone && (
                      <p id="phone-error" role="alert" className="text-xs text-red-400 font-mono">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Program Select */}
                  <div className="space-y-2">
                    <label htmlFor="selected_program" className="block text-xs font-mono tracking-[0.15em] uppercase text-[#94a3b8]">
                      Program of Interest
                    </label>
                    <select
                      id="selected_program"
                      name="selected_program"
                      value={form.selected_program}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`input-field ${errors.selected_program && touched.selected_program ? 'error' : ''}`}
                      aria-required="true"
                      aria-describedby={errors.selected_program && touched.selected_program ? 'program-error' : undefined}
                    >
                      {PROGRAMS.map((p) => (
                        <option key={p.value} value={p.value} disabled={p.value === ''}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    {errors.selected_program && touched.selected_program && (
                      <p id="program-error" role="alert" className="text-xs text-red-400 font-mono">
                        {errors.selected_program}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-mono tracking-[0.15em] uppercase text-[#94a3b8]">
                      Message <span className="text-[#64748b] normal-case">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Any specific questions or requirements..."
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Error alert */}
                  {status === 'error' && (
                    <div role="alert" className="text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-lg px-4 py-3 font-mono">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                    aria-label="Submit admission inquiry"
                  >
                    <span className="flex items-center justify-center gap-2">
                      {status === 'submitting' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Submitting...
                        </>
                      ) : 'Submit Application'}
                    </span>
                  </button>

                  <p className="text-xs text-[#64748b] text-center font-mono">
                    Your data is kept private and used solely for admission purposes.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
