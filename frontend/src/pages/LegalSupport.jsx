import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const TABS = [
  { id: 'terms', label: 'Terms of Service', icon: 'gavel' },
  { id: 'privacy', label: 'Privacy Policy', icon: 'shield' },
  { id: 'support', label: 'Contact Support', icon: 'support_agent' },
  { id: 'faqs', label: 'FAQs', icon: 'help' }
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
      'Online and hybrid sessions are streamed with studio-grade audio from our Hyderabad main hall. Students receive notation PDFs prior to class and 90-day access to session audio recordings for daily practice.'
  },
  {
    question: 'Do I need my own Saraswati Veena or Mridangam for workshops?',
    answer:
      'Online participants should have access to their instrument during interactive sessions. For in-person workshops at the Hyderabad campus, a limited number of practice instruments can be reserved upon request.'
  },
  {
    question: 'Are certificates awarded for workshops and Swaralaya competitions?',
    answer:
      'Yes. All participants who complete a workshop or competition receive an official digital Certificate of Participation endorsed by Mata Sangeeta Vidyalaya.'
  },
  {
    question: 'Can I switch between Vocal and Instrumental tracks after registering?',
    answer:
      'Yes. Reach out to our academic coordinator via the Contact Support tab or at the Hyderabad office before the term begins, and we will help transition your track.'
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
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8E3B2F] mb-2">
            Vidyalaya Guidelines &amp; Assistance
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cocoa-text leading-[1.15]">
            Legal &amp; <span className="italic font-normal text-[#8E3B2F]">Student Support</span>
          </h1>
          <p className="text-sm sm:text-base text-charcoal-text mt-2.5 max-w-2xl">
            Academy policies, student privacy standards, answers to common questions, and direct assistance from our Hyderabad administrative desk.
          </p>
        </div>

        {/* URL-Synced Tab Bar */}
        <div
          role="tablist"
          aria-label="Legal and Support sections"
          className="flex flex-wrap gap-2 border-b border-[#D6C7B8]/80 pb-4 mb-8"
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
                className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#8E3B2F] text-white shadow-sm'
                    : 'bg-white/80 text-cocoa-text border border-[#D6C7B8]/80 hover:border-[#8E3B2F]/50 hover:text-[#8E3B2F]'
                }`}
              >
                <span className="material-symbols-outlined text-[17px]">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <div className="bg-white/95 rounded-2xl border border-[#D6C7B8]/80 p-6 sm:p-10 shadow-[0_18px_45px_-18px_rgba(74,59,56,0.12)]">
          {activeTab === 'terms' && (
            <div className="space-y-6">
              <div className="border-b border-[#E5DDD2] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-cocoa-text">
                  Terms of Service
                </h2>
                <span className="text-xs text-charcoal-text">Effective: Academic Year 2026</span>
              </div>
              <div className="divide-y divide-[#E5DDD2]">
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
              <div className="border-b border-[#E5DDD2] pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-cocoa-text">
                  Privacy Policy
                </h2>
                <span className="text-xs text-charcoal-text">Last Updated: 2026</span>
              </div>
              <div className="divide-y divide-[#E5DDD2]">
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-cocoa-text">
                    Contact Support
                  </h2>
                  <p className="text-xs sm:text-sm text-charcoal-text mt-2 leading-relaxed">
                    Have a question about workshop enrollment, Zoom classroom links, or student accounts? Write to us and our team will respond within one business day.
                  </p>
                </div>

                <div className="border-t border-[#E5DDD2] pt-4 space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#8E3B2F] text-[18px] mt-0.5">
                      mail
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-text">Vidyalaya Desk</p>
                      <p className="text-charcoal-text">support@matasangeeta.org</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#8E3B2F] text-[18px] mt-0.5">
                      call
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-text">Phone &amp; WhatsApp</p>
                      <p className="text-charcoal-text">+91 95001 33814 (Mon–Sat, 9 AM – 6 PM IST)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#8E3B2F] text-[18px] mt-0.5">
                      location_on
                    </span>
                    <div>
                      <p className="font-semibold text-cocoa-text">Main Campus</p>
                      <p className="text-charcoal-text">Secunderabad, Hyderabad, Telangana</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {supportSubmitted && (
                  <div className="mb-4 p-3.5 rounded-xl bg-[#EEF6EE] border border-emerald-700/20 text-emerald-900 text-xs sm:text-sm flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-emerald-700">
                      check_circle
                    </span>
                    <span>
                      Your message has been received by the Vidyalaya desk. We will reply shortly.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSupportSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
            </div>
          )}

          {activeTab === 'faqs' && (
            <div className="space-y-6">
              <div className="border-b border-[#E5DDD2] pb-4">
                <h2 className="font-display text-2xl font-bold text-cocoa-text">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-text mt-1">
                  Common questions about Carnatic vocal, instrumental, and tala programs at the Vidyalaya.
                </p>
              </div>

              <div className="divide-y divide-[#E5DDD2]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="cursor-pointer w-full flex items-center justify-between gap-4 text-left py-1"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm sm:text-base font-bold text-cocoa-text">
                          {item.question}
                        </span>
                        <span
                          className={`material-symbols-outlined text-[#8E3B2F] transition-transform duration-200 flex-shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                      {isOpen && (
                        <p className="text-xs sm:text-sm text-charcoal-text leading-relaxed mt-2 pr-6">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalSupport;
