import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { workshops } from '../data/workshopsData';

const CATEGORY_TO_DISCIPLINE = {
  Vocal: 'Vocal',
  Instrumental: 'Veena',
  Rhythm: 'Mridangam'
};

const SignUp = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workshopParam = searchParams.get('workshop');
  const selectedWorkshop = workshopParam
    ? workshops.find(
        (w) => w.id === workshopParam || String(w.numericId) === String(workshopParam)
      ) || null
    : null;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    discipline: selectedWorkshop
      ? CATEGORY_TO_DISCIPLINE[selectedWorkshop.category] || 'Vocal'
      : 'Vocal',
    level: 'Beginner',
    mode: selectedWorkshop?.mode || 'Hybrid',
    agreed: false
  });

  useEffect(() => {
    if (!selectedWorkshop) return;
    setFormData((prev) => ({
      ...prev,
      discipline: CATEGORY_TO_DISCIPLINE[selectedWorkshop.category] || prev.discipline,
      mode: selectedWorkshop.mode || prev.mode
    }));
  }, [selectedWorkshop]);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!formData.agreed) {
      setError('Please accept the Academy Code of Conduct.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/registration-success');
    }, 600);
  };

  const inputClassName =
    'w-full h-11 bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-stone-400 text-cocoa-text';

  const selectClassName =
    'w-full h-11 appearance-none bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl pl-3 pr-8 text-xs outline-none transition-all text-cocoa-text font-medium cursor-pointer';

  return (
    <div className="bg-[#FAF6F0] font-body text-cocoa-text selection:bg-[#8E3B2F]/15 selection:text-[#8E3B2F] min-h-screen flex flex-col relative">
      {/* Subtle Parchment Warmth & Watermark */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(142, 59, 47, 0.05) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(184, 134, 74, 0.06) 0%, transparent 50%)'
        }}
      />
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.04] flex justify-center items-center">
        <img 
          className="w-full h-full object-cover veena-bg" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpbwHEpGS-j0gdYAswmYlTfXbS4upSVcBvw7DIP1RH0iXGhp6PXdyQsTaiNM2LVrdfopCwzaozpmZirDeMw7ix7qsht2lptwvm-li0SrK6DHNEQp8jX9XdM47eBCSvjDn0a3W-aEUKnnfK1oKCB1DOf7ZtA7VJT9H2A2-EY9Q0Hvpds8jiScS85Kk94ckufw80urvbvHfqxsIg32NVmuaAZfCnWEt8pxSZ1hk7-WYBp2wjEAKCb-IYD1IJ5WmbH_ufhN7WrRYa7H0Q" 
          alt="Veena Watermark"
        />
      </div>

      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative z-10 w-full max-w-7xl mx-auto min-h-[calc(100vh-80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full my-auto">
          {/* Column 1: Editorial Heading, Lineage & Quote */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8E3B2F] mb-3">
                Gurukula Admission · 2026
              </p>
              <h1 className="font-display text-3xl sm:text-4xl xl:text-[44px] text-cocoa-text font-bold leading-[1.1] tracking-tight">
                Begin Your Sacred Journey in{' '}
                <span className="italic font-normal text-[#8E3B2F]">Carnatic Melody</span>
              </h1>
              <p className="text-charcoal-text text-sm sm:text-base mt-3.5 leading-relaxed">
                Join a lineage dedicated to lyrical purity, rhythmic mastery, and spiritual resonance. Learn directly under celebrated maestros.
              </p>
            </div>

            {/* Editorial Lineage List */}
            <div className="border-y border-[#D6C7B8]/80 divide-y divide-[#D6C7B8]/80">
              <div className="py-3.5 flex items-baseline gap-4">
                <span className="font-display italic text-sm text-[#8E3B2F] w-5 flex-shrink-0">I.</span>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-cocoa-text">Master Gurus &amp; Direct Mentorship</h4>
                  <p className="text-xs text-charcoal-text mt-0.5">Preserving GNB and traditional Thanjavur banis.</p>
                </div>
              </div>

              <div className="py-3.5 flex items-baseline gap-4">
                <span className="font-display italic text-sm text-[#8E3B2F] w-5 flex-shrink-0">II.</span>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-cocoa-text">Structured Curriculum &amp; Certification</h4>
                  <p className="text-xs text-charcoal-text mt-0.5">From Abhyasa Ganam foundations to advanced RTP.</p>
                </div>
              </div>

              <div className="py-3.5 flex items-baseline gap-4">
                <span className="font-display italic text-sm text-[#8E3B2F] w-5 flex-shrink-0">III.</span>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-cocoa-text">Global Hybrid Classrooms</h4>
                  <p className="text-xs text-charcoal-text mt-0.5">Studio-quality Zoom sessions &amp; Chennai main campus.</p>
                </div>
              </div>
            </div>

            {/* Attributed Quote */}
            <blockquote className="hidden sm:block border-l-2 border-[#8E3B2F]/40 pl-4 py-0.5">
              <p className="font-display italic text-sm text-cocoa-text/90 leading-relaxed">
                &ldquo;Is there a righteous path without the knowledge of music and devotion?&rdquo;
              </p>
              <footer className="text-[11px] font-semibold tracking-wide uppercase text-[#8E3B2F] mt-1">
                — Saint Tyagaraja
              </footer>
            </blockquote>
          </div>

          {/* Column 2: Compact Registration Form */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="glass-card bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(74,59,56,0.12)] border border-[#D6C7B8]/70">
              <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-[#E5DDD2]">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl text-cocoa-text font-bold">
                    Create Student Account
                  </h2>
                  <p className="text-xs text-charcoal-text mt-0.5">Step into the online Vidyalaya portal</p>
                </div>
                <Link
                  to="/login"
                  className="text-xs font-semibold text-[#8E3B2F] hover:underline flex items-center gap-1"
                >
                  <span>Already enrolled? Sign In</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </Link>
              </div>

              {selectedWorkshop && (
                <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#D6C7B8]/80 text-xs flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8E3B2F] block">
                      Selected Workshop
                    </span>
                    <p className="font-semibold text-cocoa-text truncate">
                      {selectedWorkshop.title}
                    </p>
                  </div>
                  <span className="text-[11px] text-charcoal-text whitespace-nowrap flex-shrink-0">
                    {selectedWorkshop.dates}
                  </span>
                </div>
              )}

              {error && (
                <div className="mb-4 p-2.5 rounded-lg bg-[#FDECEC] border border-[#8E3B2F]/25 text-[#8E3B2F] text-xs flex items-center gap-2 animate-fadeIn">
                  <span className="material-symbols-outlined text-sm">error</span>
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSignUp} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                    Full Name *
                  </label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClassName}
                    placeholder="Enter your full name"
                    type="text"
                    required
                  />
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Email Address *
                    </label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClassName}
                      placeholder="you@domain.com"
                      type="email"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClassName}
                      placeholder="+91 98400 00000"
                      type="tel"
                      required
                    />
                  </div>
                </div>

                {/* Password & Confirm Password Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`${inputClassName} pr-9`}
                        placeholder="Create a password"
                        type={showPassword ? 'text' : 'password'}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-[#8E3B2F] transition-colors"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          {showPassword ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Confirm Password *
                    </label>
                    <input
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={inputClassName}
                      placeholder="Confirm your password"
                      type={showPassword ? 'text' : 'password'}
                      required
                    />
                  </div>
                </div>

                {/* Musical Discipline, Level & Mode - 3 column row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Discipline
                    </label>
                    <div className="relative">
                      <select
                        name="discipline"
                        value={formData.discipline}
                        onChange={handleChange}
                        className={selectClassName}
                      >
                        <option value="Vocal">Carnatic Vocal</option>
                        <option value="Veena">Saraswati Veena</option>
                        <option value="Violin">Carnatic Violin</option>
                        <option value="Mridangam">Mridangam / Tala</option>
                        <option value="Bhajans">Bhajans &amp; Stotras</option>
                      </select>
                      <span className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 text-[18px]">
                        expand_more
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Skill Level
                    </label>
                    <div className="relative">
                      <select
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                        className={selectClassName}
                      >
                        <option value="Beginner">Beginner (Foundations)</option>
                        <option value="Intermediate">Intermediate (Varnams)</option>
                        <option value="Advanced">Advanced (Manodharma)</option>
                      </select>
                      <span className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 text-[18px]">
                        expand_more
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                      Mode
                    </label>
                    <div className="relative">
                      <select
                        name="mode"
                        value={formData.mode}
                        onChange={handleChange}
                        className={selectClassName}
                      >
                        <option value="Hybrid">Hybrid</option>
                        <option value="Online">Online Zoom</option>
                        <option value="In-Person">In-Person Chennai</option>
                      </select>
                      <span className="material-symbols-outlined pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 text-[18px]">
                        expand_more
                      </span>
                    </div>
                  </div>
                </div>

                {/* Agreement Checkbox */}
                <div className="pt-0.5">
                  <label className="flex items-start gap-2.5 cursor-pointer group">
                    <input
                      name="agreed"
                      type="checkbox"
                      checked={formData.agreed}
                      onChange={handleChange}
                      className="mt-0.5 rounded border-stone-300 text-[#8E3B2F] focus:ring-[#8E3B2F]/20 accent-[#8E3B2F] w-3.5 h-3.5 cursor-pointer"
                      required
                    />
                    <span className="text-[11px] text-charcoal-text leading-tight group-hover:text-[#8E3B2F] transition-colors">
                      I agree to the Vidyalaya's traditional discipline and{' '}
                      <a href="#" className="text-[#8E3B2F] font-bold hover:underline">
                        Student Code of Conduct
                      </a>.
                    </span>
                  </label>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer w-full bg-[#8E3B2F] hover:bg-[#A34335] text-white h-11 rounded-xl font-semibold text-xs sm:text-sm hover:shadow-lg transition-all transform active:scale-[0.98] shadow-md shadow-[#8E3B2F]/20 flex items-center justify-center gap-2 mt-1"
                >
                  {loading ? (
                    <span>Registering Student Account...</span>
                  ) : (
                    <>
                      <span>Complete Student Registration</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SignUp;
