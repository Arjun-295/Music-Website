import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const TABS = [
  { id: 'terms', num: '01', label: 'Terms of Service' },
  { id: 'privacy', num: '02', label: 'Privacy Policy' },
  { id: 'support', num: '03', label: 'Contact Support' },
  { id: 'faqs', num: '04', label: 'FAQs' }
];

const VALID_TABS = new Set(TABS.map((t) => t.id));

const TERMS_SECTIONS = [
  {
    title: '1. Gurukula Enrollment & Code of Conduct',
    body: 'Students enrolling at Mata Sangeeta Vidyalaya agree to uphold the traditional discipline, punctuality, and mutual respect expected in a Carnatic music conservatory. Recording or redistributing live guru demonstrations without prior written permission is not permitted.'
  },
  {
    title: '2. Workshops, Masterclasses & Seat Reservations',
    body: 'Workshop seats are confirmed only upon completion of registration and applicable fee payment. Because cohort sizes are capped to preserve direct mentorship, seat transfers to another participant require at least 48 hours advance notice to the Vidyalaya office.'
  },
  {
    title: '3. Fees, Cancellations & Refunds',
    body: 'Cancellations requested at least 7 days before a workshop or term start date are eligible for a full refund or credit toward a future session. Cancellations within 7 days of the start date are eligible for a 50% credit toward upcoming Vidyalaya programs.'
  },
  {
    title: '4. Notation Booklets & Study Materials',
    body: 'Curated notation PDFs, practice audio tracks, and session recordings provided to enrolled students are strictly for personal sadhana and study. Commercial publication, re-uploading, or sharing outside the enrolled cohort is prohibited.'
  }
];

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'We collect only the details necessary to administer student accounts, workshop enrollments, and competition entries—including your name, email address, mobile number, chosen musical discipline, and skill level.'
  },
  {
    title: '2. Hybrid & Online Class Recordings',
    body: 'Select classroom series and masterclasses are recorded for enrolled students to review within their portal. Participants joining via Zoom may keep their camera off if they prefer not to appear in cohort review recordings.'
  },
  {
    title: '3. How We Use Your Data',
    body: 'Your contact details are used to send class schedules, notation booklets, Zoom access links, and Vidyalaya announcements. We never sell or rent student data to third parties.'
  },
  {
    title: '4. Data Access & Removal Requests',
    body: 'You may request an export, correction, or deletion of your student profile at any time by writing to support@matasangeeta.org or submitting a request through the Contact Support tab.'
  }
];

const FAQ_ITEMS = [
  {
    question: 'Do beginners need prior Carnatic music training before joining?',
    answer:
      'No prior training is required for our Beginner (Foundations) track. Students start with Sarali Varisai, Janta Varisai, and foundational tala exercises before progressing to Alankarams and Geethams.'
  },
  {
    question: 'How do Hybrid and Online Zoom classes work for vocal and instrumental students?',
    answer:
      'Online and hybrid sessions are streamed with studio-grade audio from our main hall. Students receive notation PDFs prior to class and 90-day access to session audio recordings for daily practice.'
  },
  {
    question: 'Do I need my own Saraswati Veena or Mridangam for workshops?',
    answer:
      'Online participants should have access to their instrument during interactive sessions. For in-person workshops at the campus, a limited number of practice instruments can be reserved upon request.'
  },
  {
    question: 'Are certificates awarded for workshops and Swaralaya competitions?',
    answer:
      'Yes. All participants who complete a workshop or competition receive an official digital Certificate of Participation endorsed by Mata Sangeeta Vidyalaya.'
  },
  {
    question: 'Can I switch between Vocal and Instrumental tracks after registering?',
    answer:
      'Yes. Reach out to our academic coordinator via the Contact Support tab or at the administrative office before the term begins, and we will help transition your track.'
  }
];

const LegalSupport = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'terms';

  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [supportForm, setSupportForm] = useState({
    name: '',
    email: '',
    topic: 'Workshop Registration',
    message: ''
  });
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleTabChange = (tabId) => {
    setSearchParams({ tab: tabId });
  };

  const handleSupportChange = (e) => {
    const { name, value } = e.target;
    setSupportForm((prev) => ({ ...prev, [name]: value }));
    if (supportSubmitted) setSupportSubmitted(false);
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setSupportSubmitted(true);
    setSupportForm({
      name: '',
      email: '',
      topic: 'Workshop Registration',
      message: ''
    });
  };

  return (
    <div className="bg-[#FAF6F0] font-body text-cocoa-text min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8E3B2F] mb-2.5">
                Vidyalaya Governance &amp; Care
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-text tracking-tight leading-[1.12]">
                Legal &amp; <span className="italic font-normal text-[#8E3B2F]">Student Support</span>
              </h1>
              <p className="text-sm text-charcoal-text mt-3 leading-relaxed">
                Conservatory policies, student privacy standards, answers to common questions, and direct assistance from our administrative desk.
              </p>
            </div>

            {/* Editorial Table-of-Contents Tab Menu */}
            <nav
              role="tablist"
              aria-label="Legal and Support sections"
              className="border-l border-stone-200 space-y-1"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`cursor-pointer w-full text-left pl-4 pr-3 py-2.5 -ml-px border-l-2 transition-all flex items-baseline gap-3 ${
                      isActive
                        ? 'border-[#8E3B2F] text-cocoa-text font-semibold bg-[#8E3B2F]/[0.04]'
                        : 'border-transparent text-charcoal-text hover:text-cocoa-text hover:border-stone-300'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tracking-wider ${
                        isActive ? 'text-[#8E3B2F] font-semibold' : 'text-stone-400'
                      }`}
                    >
                      {tab.num}
                    </span>
                    <span className="text-sm tracking-tight">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Compact Administrative Office Card */}
            <div className="bg-[#FFFDF9] rounded-xl border border-stone-200/80 p-5 shadow-[0_8px_24px_-10px_rgba(36,26,21,0.06)] space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8E3B2F]">
                Administrative Office
              </p>
              <div className="space-y-2 text-xs text-charcoal-text leading-relaxed">
                <p>
                  <span className="font-semibold text-cocoa-text block">Hyderabad Campus</span>
                  Banjara Hills, Road No. 12, Hyderabad, Telangana
                </p>
                <p>
                  <span className="font-semibold text-cocoa-text block">Office Hours</span>
                  Mon – Sat · 9:00 AM – 6:00 PM IST
                </p>
                <p>
                  <span className="font-semibold text-cocoa-text block">Email</span>
                  support@matasangeeta.org
                </p>
              </div>
            </div>
          </aside>

          {/* Right Content Panel */}
          <div className="lg:col-span-8">
            <div className="bg-[#FFFDF9] rounded-2xl border border-stone-200/80 p-8 sm:p-10 shadow-[0_12px_32px_-8px_rgba(36,26,21,0.08)]">
              {activeTab === 'terms' && (
                <div className="space-y-6">
                  <div className="border-b border-stone-200/80 pb-5">
                    <p className="text-xs text-stone-500 mb-1.5">
                      Last updated: November 2026 • Effective for 2026–27 Academic Session
                    </p>
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-cocoa-text tracking-tight leading-[1.12]">
                      Terms of Service
                    </h2>
                  </div>
                  <div className="divide-y divide-stone-200/80">
                    {TERMS_SECTIONS.map((section) => (
                      <section key={section.title} className="py-5 first:pt-1 last:pb-1">
                        <h3 className="text-sm sm:text-base font-bold text-cocoa-text mb-1.5">
                          {section.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal-text leading-relaxed">
                          {section.body}
                        </p>
                      </section>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <div className="border-b border-stone-200/80 pb-5">
                    <p className="text-xs text-stone-500 mb-1.5">
                      Last updated: November 2026 • Effective for 2026–27 Academic Session
                    </p>
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-cocoa-text tracking-tight leading-[1.12]">
                      Privacy Policy
                    </h2>
                  </div>
                  <div className="divide-y divide-stone-200/80">
                    {PRIVACY_SECTIONS.map((section) => (
                      <section key={section.title} className="py-5 first:pt-1 last:pb-1">
                        <h3 className="text-sm sm:text-base font-bold text-cocoa-text mb-1.5">
                          {section.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal-text leading-relaxed">
                          {section.body}
                        </p>
                      </section>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'support' && (
                <div className="space-y-6">
                  <div className="border-b border-stone-200/80 pb-5">
                    <p className="text-xs text-stone-500 mb-1.5">
                      Direct Academic &amp; Technical Assistance
                    </p>
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-cocoa-text tracking-tight leading-[1.12]">
                      Contact Support
                    </h2>
                    <p className="text-xs sm:text-sm text-charcoal-text mt-2 leading-relaxed">
                      Have a question about workshop enrollment, Zoom classroom links, or student accounts? Write to us and our team will respond within one business day.
                    </p>
                  </div>

                  {supportSubmitted && (
                    <div className="p-3.5 rounded-xl bg-[#EEF6EE] border border-emerald-700/20 text-emerald-900 text-xs sm:text-sm flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-base text-emerald-700">
                        check_circle
                      </span>
                      <span>
                        Your message has been received by the Vidyalaya desk. We will reply shortly.
                      </span>
                    </div>
                  )}

                  <form onSubmit={handleSupportSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                          Full Name *
                        </label>
                        <input
                          name="name"
                          type="text"
                          required
                          value={supportForm.name}
                          onChange={handleSupportChange}
                          placeholder="Enter your full name"
                          className="w-full h-11 bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-stone-400 text-cocoa-text"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                          Email Address *
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          value={supportForm.email}
                          onChange={handleSupportChange}
                          placeholder="you@domain.com"
                          className="w-full h-11 bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl px-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-stone-400 text-cocoa-text"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                        Topic
                      </label>
                      <div className="relative">
                        <select
                          name="topic"
                          value={supportForm.topic}
                          onChange={handleSupportChange}
                          className="w-full h-11 appearance-none bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl pl-3.5 pr-9 text-xs sm:text-sm outline-none transition-all text-cocoa-text font-medium cursor-pointer"
                        >
                          <option value="Workshop Registration">Workshop Registration</option>
                          <option value="Student Account & Login">Student Account &amp; Login</option>
                          <option value="Zoom & Hybrid Access">Zoom &amp; Hybrid Access</option>
                          <option value="Competitions & Certificates">Competitions &amp; Certificates</option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                        <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 text-[18px]">
                          expand_more
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-cocoa-text mb-1.5">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        value={supportForm.message}
                        onChange={handleSupportChange}
                        placeholder="How can we assist you?"
                        className="w-full bg-[#FBF8F3] border border-stone-300 focus:border-[#8E3B2F] focus:ring-1 focus:ring-[#8E3B2F]/20 rounded-xl p-3.5 text-xs sm:text-sm outline-none transition-all placeholder:text-stone-400 text-cocoa-text resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="cursor-pointer w-full sm:w-auto px-7 h-11 bg-[#8E3B2F] hover:bg-[#A34335] text-white rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-md shadow-[#8E3B2F]/20 inline-flex items-center justify-center gap-2"
                    >
                      <span>Send Message</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'faqs' && (
                <div className="space-y-6">
                  <div className="border-b border-stone-200/80 pb-5">
                    <p className="text-xs text-stone-500 mb-1.5">
                      Admissions, Classes &amp; Certification
                    </p>
                    <h2 className="font-display text-2xl sm:text-[28px] font-bold text-cocoa-text tracking-tight leading-[1.12]">
                      Frequently Asked Questions
                    </h2>
                  </div>

                  <div className="divide-y divide-stone-200/80">
                    {FAQ_ITEMS.map((item, idx) => {
                      const isOpen = openFaqIndex === idx;
                      const indexLabel = String(idx + 1).padStart(2, '0');
                      return (
                        <div key={item.question} className="py-4 first:pt-1 last:pb-1">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                            className="cursor-pointer w-full flex items-baseline justify-between gap-4 text-left py-1 group"
                            aria-expanded={isOpen}
                          >
                            <span className="flex items-baseline gap-3 text-sm sm:text-base font-bold text-cocoa-text group-hover:text-[#8E3B2F] transition-colors">
                              <span className="font-mono text-xs text-[#8E3B2F] font-semibold flex-shrink-0">
                                {indexLabel}.
                              </span>
                              <span>{item.question}</span>
                            </span>
                            <span
                              className="text-lg font-light text-[#8E3B2F] w-5 text-center flex-shrink-0 select-none"
                              aria-hidden="true"
                            >
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>

                          <div
                            className={`grid transition-all duration-300 ease-out ${
                              isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <p className="text-xs sm:text-sm text-charcoal-text leading-relaxed pl-7 pr-6 pb-1">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalSupport;
