import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ALERTS = [
  {
    tag: 'Admissions',
    tagClass: 'text-amber-800 bg-amber-50 border-amber-200/60',
    badge: 'Live',
    pulse: true,
    title: '8 Pending Audition Reviews',
    desc: 'Guru approval queue awaiting raga grading',
    action: 'Review Enquiries'
  },
  {
    tag: 'Term Invoices',
    tagClass: 'text-error bg-error-container/50 border-error/20',
    badge: '14 Dues',
    title: '₹48,500 Pending Clearance',
    desc: 'Margazhi Term Phase-1 fee overdue',
    action: 'Send Reminders'
  },
  {
    tag: 'Contest Deadline',
    tagClass: 'text-primary bg-primary-container/50 border-primary/20',
    badge: '3 days left',
    title: 'Senior Vocal Raga Alapana',
    desc: '184 submissions registered across ragas',
    action: 'View Entries'
  },
  {
    tag: 'Sabha Logistics',
    tagClass: 'text-on-secondary-container bg-secondary-container/60 border-outline-variant/40',
    badge: 'Pending',
    title: 'Mylapore Sabha Hall A',
    desc: 'Annual Margazhi recital slot awaiting nod',
    action: 'Confirm Logistics'
  }
];

const KPIS = [
  {
    label: 'Total Disciples',
    value: '1,482',
    badge: '+12%',
    badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200/60',
    sub: '128 fresh enrollments this month',
    icon: 'school'
  },
  {
    label: 'Active Students',
    value: '1,340',
    badge: '90.4% active cohort',
    badgeClass: 'text-on-secondary-container bg-secondary-container/50 border-outline-variant/40',
    sub: 'Margazhi morning term sessions',
    icon: 'verified_user'
  },
  {
    label: 'Faculty & Gurus',
    value: '48',
    badge: '4 Disciplines',
    badgeClass: 'text-on-surface-variant bg-surface-container border-outline-variant/40',
    sub: 'Vocal, Laya, Strings, and Wind',
    icon: 'person_apron'
  },
  {
    label: 'Active Workshops',
    value: '6',
    badge: '88% filled',
    badgeClass: 'text-primary bg-primary-container/50 border-primary/20',
    sub: 'Varnam & Laya Nuances cohorts',
    icon: 'spatial_audio_off'
  },
  {
    label: 'Live Competetions',
    value: '3',
    badge: 'Swaralaya Cups',
    badgeClass: 'text-amber-800 bg-amber-50 border-amber-200/60',
    sub: '240+ total competitive entries registered',
    icon: 'emoji_events'
  },
  {
    label: 'Scheduled Events',
    value: '8',
    badge: 'Next: Oct 28th',
    badgeClass: 'text-on-secondary-container bg-secondary-container/50 border-outline-variant/40',
    sub: 'Navaratri Mandapam recital calendar',
    icon: 'festival'
  }
];

const ENROLLMENTS = [
  {
    id: 'ENR-1042',
    student: 'Ananya Krishnan',
    discipline: 'Carnatic Vocal',
    eventTitle: 'Classroom Series with T.M. Krishna',
    eventType: 'Workshop',
    fee: '₹2,000',
    paymentStatus: 'Paid',
    date: 'Nov 24, 2026'
  },
  {
    id: 'ENR-1043',
    student: 'Karthik Subramanian',
    discipline: 'Mridangam',
    eventTitle: 'Swaralaya Cup — Laya & Tala',
    eventType: 'Competition',
    fee: '₹500',
    paymentStatus: 'Pending',
    date: 'Nov 25, 2026'
  },
  {
    id: 'ENR-1044',
    student: 'Meenakshi Sundaram',
    discipline: 'Saraswati Veena',
    eventTitle: 'Saraswati Veena Intensive',
    eventType: 'Workshop',
    fee: '₹1,800',
    paymentStatus: 'Paid',
    date: 'Nov 26, 2026'
  },
  {
    id: 'ENR-1045',
    student: 'Rohan Deshmukh',
    discipline: 'Carnatic Vocal',
    eventTitle: 'Margazhi Raga Alapana',
    eventType: 'Competition',
    fee: '₹500',
    paymentStatus: 'Paid',
    date: 'Nov 26, 2026'
  },
  {
    id: 'ENR-1046',
    student: 'Lakshmi Narayanan',
    discipline: 'Bhajans & Stotras',
    eventTitle: 'Navaratri Mandapam Recital',
    eventType: 'Event',
    fee: 'Free',
    paymentStatus: 'Free',
    date: 'Nov 27, 2026'
  }
];

const PAYMENT_BADGE_CLASS = {
  Paid: 'text-emerald-700 bg-emerald-50 border-emerald-200/60',
  Pending: 'text-amber-800 bg-amber-50 border-amber-200/60',
  Free: 'text-on-secondary-container bg-secondary-container/50 border-outline-variant/40'
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [typeFilter, setTypeFilter] = useState('All');
  const [showAllEnrollments, setShowAllEnrollments] = useState(false);

  const filteredEnrollments =
    typeFilter === 'All'
      ? ENROLLMENTS
      : ENROLLMENTS.filter((item) => item.eventType === typeFilter);

  const visibleEnrollments = showAllEnrollments
    ? filteredEnrollments
    : filteredEnrollments.slice(0, 3);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-20 right-8 z-[100] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 ${
            toast.type === 'error'
              ? 'bg-error text-on-error'
              : toast.type === 'info'
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">info</span>
          <span className="text-label-md font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation (Matches AdminEvents.jsx) */}
      <aside
        className={`h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant shadow-sm flex flex-col p-4 z-50 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="mb-8 px-2 flex justify-between items-center">
          <div>
            <h1 className="font-display text-headline-sm font-semibold text-primary">
              Carnatic Serenity
            </h1>
            <p className="text-label-sm text-on-surface-variant opacity-70">Admin Dashboard</p>
          </div>
          <button
            type="button"
            className="md:hidden text-on-surface-variant hover:text-primary"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="space-y-2 flex-grow">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 bg-secondary-container text-on-secondary-container rounded-xl font-semibold transition-all duration-200 active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-primary">dashboard</span>
            <span className="font-body text-label-md">Dashboard</span>
          </Link>

          <Link
            to="/admin/events"
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">event</span>
            <span className="font-body text-label-md">Events</span>
          </Link>

          <a
            href="#students"
            onClick={(e) => {
              e.preventDefault();
              showToast('Student directory module loaded');
            }}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="font-body text-label-md">Students</span>
          </a>

          <a
            href="#settings"
            onClick={(e) => {
              e.preventDefault();
              showToast('Academy settings module loaded');
            }}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-body text-label-md">Settings</span>
          </a>

          <button
            type="button"
            onClick={() => navigate('/login')}
            className="cursor-pointer w-full text-left flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined text-error">logout</span>
            <span className="font-body text-label-md">Logout</span>
          </button>
        </nav>

        {/* Chief Administrator Profile */}
        <div className="pt-4 border-t border-outline-variant/30">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold shadow-inner">
              JD
            </div>
            <div className="overflow-hidden">
              <p className="text-label-md font-semibold truncate">Jaydeep Deshmukh</p>
              <p className="text-label-sm text-outline truncate">Chief Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Top App Bar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-surface/80 backdrop-blur-md border-b border-outline-variant flex justify-between items-center px-4 sm:px-8 z-40 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="md:hidden text-on-surface-variant hover:text-primary p-1"
            onClick={() => setSidebarOpen(true)}
            aria-label="Toggle Navigation"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Margazhi Music Term</span>
            <span className="text-outline-variant hidden sm:inline">•</span>
            <span className="hidden sm:inline">2026–27 Academic Session</span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative group hidden sm:block">
            <input
              className="bg-surface-container-low border-none rounded-full px-5 py-2 text-label-md w-48 lg:w-64 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="Search disciples, ragas..."
              type="search"
            />
            <span className="material-symbols-outlined absolute right-3 top-2 text-outline text-[20px]">
              search
            </span>
          </div>
          <Link
            to="/"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1 transition-all"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span>
            <span className="hidden sm:inline">Public Site</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-0 md:ml-64 pt-24 pb-16 px-4 sm:px-8 md:px-10 max-w-[1440px] mx-auto space-y-7">
        {/* Page Header & Unified Action Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-on-surface-variant">
              <span className="material-symbols-outlined text-[15px] text-primary">temple_hindu</span>
              <span>Mylapore Central Campus</span>
              <span className="text-outline-variant">•</span>
              <span>Saptaswara Hall Complex</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-surface-container text-primary border border-outline-variant/40">
                Academic Term 2026–27
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-on-surface tracking-tight">
              Margazhi Music Season <span className="italic font-normal text-primary">Sankalpam</span>
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
              Overviewing 1,482 disciples across Vocal, Laya, and Instrumental streams. All morning Gurukulam sessions are on schedule.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/admin/create-event"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:opacity-95 text-on-primary text-xs font-semibold shadow-sm transition-all"
            >
              <span className="material-symbols-outlined text-[17px]">add</span>
              <span>Host New Event</span>
            </Link>
            <button
              type="button"
              onClick={() => showToast('Exported academy digest CSV')}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/50 hover:bg-surface-container text-on-surface text-xs font-medium transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">file_download</span>
              <span>Export Digest</span>
            </button>
          </div>
        </div>

        {/* Action-Required Alerts */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALERTS.map((alert) => (
            <div
              key={alert.title}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-4 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${alert.tagClass}`}
                  >
                    {alert.tag}
                  </span>
                  {alert.pulse ? (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-on-surface-variant">
                      {alert.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-on-surface mt-1">{alert.title}</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5 leading-normal">
                  {alert.desc}
                </p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-outline-variant/20">
                <button
                  type="button"
                  onClick={() => showToast(`${alert.action} opened`)}
                  className="cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                >
                  <span>{alert.action}</span>
                  <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* KPI Statistics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-5 shadow-sm hover:border-primary/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                  {kpi.label}
                </span>
                <span className="p-1.5 rounded-lg bg-surface-container-low text-primary border border-outline-variant/30">
                  <span className="material-symbols-outlined text-[18px]">{kpi.icon}</span>
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <p className="text-3xl font-bold text-on-surface tracking-tight">{kpi.value}</p>
                <span
                  className={`inline-flex items-center gap-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${kpi.badgeClass}`}
                >
                  {kpi.badge}
                </span>
              </div>
              <p className="text-[11px] text-outline mt-1.5">{kpi.sub}</p>
            </div>
          ))}
        </section>

        {/* Event, Workshop & Competition Enrollments */}
        <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline-variant/20">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                Recent Enrollments &amp; Payment Status
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Students enrolled across workshops, competitions, and academy events
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Workshop', 'Competition', 'Event'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    typeFilter === tab
                      ? 'bg-primary text-on-primary shadow-xs'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-[11px] uppercase tracking-wider text-on-surface-variant">
                  <th className="py-3 pr-4 font-semibold">Event / Workshop / Competition</th>
                  <th className="py-3 px-4 font-semibold">Type</th>
                  <th className="py-3 px-4 font-semibold">Student Enrolled</th>
                  <th className="py-3 px-4 font-semibold">Fee</th>
                  <th className="py-3 pl-4 font-semibold text-right">Payment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-xs sm:text-sm">
                {visibleEnrollments.map((row) => (
                  <tr key={row.id} className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-on-surface">{row.eventTitle}</p>
                      <p className="text-[11px] text-outline">{row.date}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-surface-container text-primary border border-outline-variant/30">
                        {row.eventType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-on-surface">{row.student}</p>
                      <p className="text-[11px] text-on-surface-variant">{row.discipline}</p>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-on-surface">{row.fee}</td>
                    <td className="py-3.5 pl-4 text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                          PAYMENT_BADGE_CLASS[row.paymentStatus] || ''
                        }`}
                      >
                        {row.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEnrollments.length > 3 && (
            <div className="mt-4 pt-3 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant">
                Showing {visibleEnrollments.length} of {filteredEnrollments.length} students
              </span>
              <button
                type="button"
                onClick={() => setShowAllEnrollments((prev) => !prev)}
                className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary text-xs font-semibold border border-outline-variant/40 transition-all"
              >
                <span>{showAllEnrollments ? 'Show Less' : 'Show More'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {showAllEnrollments ? 'expand_less' : 'expand_more'}
                </span>
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
