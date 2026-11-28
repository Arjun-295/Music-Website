import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ACTIVITY_TYPES = [
  {
    id: 'workshop',
    label: 'Workshop',
    icon: 'theater_comedy',
    desc: 'Intensive skill-building sessions, masterclasses, and hands-on training.'
  },
  {
    id: 'event',
    label: 'Event',
    icon: 'emoji_events',
    desc: 'Concerts, recitals, gallery walks, and community gatherings.'
  },
  {
    id: 'program',
    label: 'Program',
    icon: 'school',
    desc: 'Multi-session courses, seasonal camps, and long-term curriculum.'
  }
];

const TEMPLATES = [
  {
    id: 'classic',
    name: 'Classic',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ_5kxvFx4mWS7WXLCAroYEA4-7vUY8g5IApiroaa4XnO1ZiQOXn9XeC1b8SMUFdKFMHsPATsYUeZMjZmnn0Iu_GvDDqOmAdmM0JbaXl91QkigMXSy-PZlSclL4-nXrXlQEaRjwmthPDyzGokQ_NM7cgpCLXslyqSwmGwIZs8cf1Se4JD59HuBw78jIgLoNc-zbtKfwM9baU49p2CPxU4ToDRdtm8dQpH4KboO27w2jL-YugfELBC6IzUjIQbpPvjkOh6g3dmMLLnh'
  },
  {
    id: 'modern-hero',
    name: 'Modern Hero',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDi3XbbNXYMSoFaFFdWwyYgVF54-AW1-IUk6fN_GQmSrHGn731ang9yxdWUdhCx9BvqjD04_R1SClDe-J8wqtVgXT25qbMYPqtE9Lg1tKfk4qPuKsMooomjPqP3O3k4aafj-tO7UBGTCxPuFdSnYsYytefE2Wuxhu4OpBXqayHjBw2_IaBomLgQp6MPbXzxyxs8DJi2-dVlqUxiRGOHqYp64SvosnRlcScRDWPF_nrOS3wUeI8IUoj1K-b8kfPam5JQEVJHJvi-KC5o'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcNvFldO1NtNor5oagnjZ4vPezTsrqq9vdWHijVGQx1AE0QCzGl2iT9mUkrHlOpxhQnLwKtVhSScDcge6pmTvQpXcJmDstrptmLGusvIMFviu0w1ImfM4MVz4F1aI6muFEkIwFXv1sgSfD0svbXd4LyR7Cp_NM3NvrXjG-R_6tAOM0l8YR6RMs8L_BVWa-7djZmFf1RyUVqveiGDn8vOSltr_Rr705kwmlTA4kMWlOhN5hrBTs7yU6RHbpaHn4pocNhKsvN3t-sV5i'
  },
  {
    id: 'timeline',
    name: 'Timeline',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALiak11Dka2jOrt40ktK2bY9r5WjWBk8weWu11ZWNBQ6x2rnqh1HqEJkwGiHiFVsyvHMDauaiz9q5S-dwTu5GSRwYD8QhiR8dEmBzPXxuV53UH8SALA-nEcJr8gq3D-gLfnPOf9lRZ2CBJIfVV7_aYluPTK9lGqUlpdhde9zqBRcsiXVKFQa9HcPTzURZo0VV890QMT7Opj5E28-QHDtD08mLv7scqt3ouWVvzvL-8k9Nig_jOWXjfEisc8ksdx45yyJA4V6V0xwHf'
  },
  {
    id: 'landing',
    name: 'Landing Page',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0W4cGnGfMoAQ507cwZYaq7wYPO86K1xfFbgFESocJzJy5aSQowLHTAzV541XhJpy-LtljBJ9G3DRfvqFJrZvZB7DPwXqLV04mFICuc-8Xjr4p3rZCCI5F51fze2gJV63j5hJ_QW57W_zmua1g96qF5p27bwhsQe6_MDeky0a4qRFBKF2rxyyYcj2R4TYWgH5rRUYL9R-6bpS4rdUEzQHP-SxvLlVq5euj0aslyjlpGfO4E3KFwU58Kf_frL26BMMXbGlskhHBjKfQ'
  }
];

const DEFAULT_FIELDS = [
  { id: 'fullName', label: 'Full Name', required: true, checked: true },
  { id: 'email', label: 'Email Address', required: true, checked: true },
  { id: 'phone', label: 'Phone Number', required: false, checked: false },
  { id: 'years', label: 'Years of Training', required: false, checked: false },
  { id: 'instrument', label: 'Primary Instrument', required: false, checked: false }
];

const AdminWorkshops = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Step 1: Activity Type
  const [activityType, setActivityType] = useState('workshop');

  // Step 2: Basic Info
  const [activityName, setActivityName] = useState('');
  const [tagline, setTagline] = useState('');
  const [organizerName, setOrganizerName] = useState('Mata Sangeeta Vidyalaya');
  const [description, setDescription] = useState('');
  const [coverPreview, setCoverPreview] = useState(null);

  // Step 3: Schedule & Location
  const [startDateTime, setStartDateTime] = useState('');
  const [endDateTime, setEndDateTime] = useState('');
  const [regDeadline, setRegDeadline] = useState('');
  const [venueType, setVenueType] = useState('offline');
  const [venueAddress, setVenueAddress] = useState('');

  // Step 4: Participation Details
  const [ageGroup, setAgeGroup] = useState('All Ages');
  const [maxParticipants, setMaxParticipants] = useState('');
  const [fee, setFee] = useState('');
  const [enableRegistration, setEnableRegistration] = useState(true);

  // Step 5: Workshop Specifics
  const [instructorDetails, setInstructorDetails] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [objectives, setObjectives] = useState(['Mastering Sarali Varisai in 3 speeds']);
  const [newObjective, setNewObjective] = useState('');

  // Step 6: Registration Form Builder
  const [formFields, setFormFields] = useState(DEFAULT_FIELDS);
  const [customFieldName, setCustomFieldName] = useState('');
  const [addingCustomField, setAddingCustomField] = useState(false);

  // Step 7: Display Template
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [previewOpen, setPreviewOpen] = useState(false);

  // Toast & Autosave
  const [toast, setToast] = useState(null);
  const [autosaveLabel, setAutosaveLabel] = useState('Changes saved automatically');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverPreview(URL.createObjectURL(file));
      showToast(`Uploaded cover: ${file.name}`);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setCoverPreview(URL.createObjectURL(file));
      showToast(`Uploaded cover: ${file.name}`);
    }
  };

  const handleAddObjective = () => {
    if (!newObjective.trim()) return;
    setObjectives((prev) => [...prev, newObjective.trim()]);
    setNewObjective('');
  };

  const handleRemoveObjective = (index) => {
    setObjectives((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleFormField = (id) => {
    setFormFields((prev) =>
      prev.map((f) => (f.id === id && !f.required ? { ...f, checked: !f.checked } : f))
    );
  };

  const handleAddCustomField = () => {
    if (!customFieldName.trim()) return;
    const id = `custom-${Date.now()}`;
    setFormFields((prev) => [
      ...prev,
      { id, label: customFieldName.trim(), required: false, checked: true }
    ]);
    setCustomFieldName('');
    setAddingCustomField(false);
  };

  const handleSaveDraft = () => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAutosaveLabel(`Draft saved at ${now}`);
    showToast('Activity draft saved!', 'info');
  };

  const handlePublish = (e) => {
    e?.preventDefault();
    if (!activityName.trim()) {
      showToast('Please enter an activity name before publishing.', 'error');
      return;
    }
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAutosaveLabel(`Published at ${now}`);
    showToast(`"${activityName}" published successfully!`, 'success');
  };

  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen overflow-x-hidden">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-20 right-6 z-[100] px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 ${
            toast.type === 'error'
              ? 'bg-error text-on-error'
              : toast.type === 'info'
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined text-lg">
            {toast.type === 'error' ? 'error' : toast.type === 'info' ? 'bookmark' : 'check_circle'}
          </span>
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`h-screen w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant flex flex-col p-4 z-50 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="mb-8 px-2 flex justify-between items-center">
          <div>
            <h1 className="font-display text-headline-sm font-semibold text-primary">
              Carnatic Serenity
            </h1>
            <p className="text-label-sm text-on-surface-variant tracking-wider uppercase opacity-70">
              Admin Dashboard
            </p>
          </div>
          <button
            type="button"
            className="md:hidden text-on-surface-variant hover:text-primary"
            onClick={() => setSidebarOpen(false)}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-grow space-y-2">
          <Link
            to="/admin"
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">emoji_events</span>
            <span className="text-label-md font-medium">Competitions</span>
          </Link>

          <Link
            to="/admin/workshops"
            className="flex items-center gap-3 px-4 py-3 bg-secondary-container text-on-secondary-container rounded-xl font-semibold transition-all duration-200 active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-primary">theater_comedy</span>
            <span className="text-label-md">Workshops</span>
          </Link>

          <a
            href="#students"
            onClick={(e) => {
              e.preventDefault();
              showToast('Student directory module loaded', 'info');
            }}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="text-label-md font-medium">Students</span>
          </a>

          <a
            href="#settings"
            onClick={(e) => {
              e.preventDefault();
              showToast('Academy settings module loaded', 'info');
            }}
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="text-label-md font-medium">Settings</span>
          </a>
        </nav>

        <div className="pt-4 mt-4 border-t border-outline-variant/30">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="cursor-pointer w-full flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/20 rounded-xl transition-all duration-200"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-label-md font-semibold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Top App Bar */}
      <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-surface/80 backdrop-blur-md border-b border-outline-variant z-40 flex justify-between items-center px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="md:hidden text-on-surface-variant hover:text-primary p-1"
            onClick={() => setSidebarOpen(true)}
            aria-label="Toggle Navigation"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
          <h2 className="font-display text-lg sm:text-headline-sm font-bold text-primary truncate">
            Create New Activity
          </h2>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative group hidden sm:block">
            <input
              className="bg-surface-container-low border-none rounded-full px-4 py-1.5 text-sm focus:ring-2 focus:ring-primary/20 transition-all w-48 focus:w-64 outline-none"
              placeholder="Search..."
              type="text"
            />
            <span className="material-symbols-outlined absolute right-3 top-1.5 text-outline text-lg">
              search
            </span>
          </div>
          <button
            type="button"
            onClick={() => showToast('No new notifications', 'info')}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
            title="Notifications"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button
            type="button"
            onClick={() => showToast('Admin Help Center: support@matasangeeta.org', 'info')}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
            title="Help"
          >
            <span className="material-symbols-outlined">help_outline</span>
          </button>
          <Link
            to="/workshops"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1 transition-all"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span>
            <span className="hidden sm:inline">Public Site</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-0 md:ml-64 pt-24 pb-32 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h3 className="font-display text-3xl sm:text-headline-md text-on-surface mb-2 font-bold">
            Compose Your Masterpiece
          </h3>
          <p className="text-body-md text-on-surface-variant">
            Create and publish workshops, events, or programs for your community with elegance and precision.
          </p>
          <div className="mt-6 flex justify-center">
            <div className="h-0.5 w-16 bg-primary/30 rounded-full" />
            <div className="mx-2 h-0.5 w-4 bg-primary/10 rounded-full" />
            <div className="h-0.5 w-16 bg-primary/30 rounded-full" />
          </div>
        </div>

        <form onSubmit={handlePublish} className="space-y-10">
          {/* Step 1: Activity Type */}
          <section>
            <label className="block text-label-sm font-bold text-primary uppercase tracking-[0.2em] mb-6 text-center">
              Step 1: Choose Experience Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACTIVITY_TYPES.map((type) => {
                const isSelected = activityType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setActivityType(type.id)}
                    className={`cursor-pointer p-6 rounded-xl text-center border-2 transition-all duration-300 hover:shadow-lg ${
                      isSelected
                        ? 'border-primary bg-primary-container/20'
                        : 'border-outline-variant/30 bg-surface-container-lowest/80 hover:border-primary/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-4xl text-primary mb-4 block">
                      {type.icon}
                    </span>
                    <h4 className="font-display text-headline-sm font-semibold mb-2">
                      {type.label}
                    </h4>
                    <p className="text-label-md text-on-surface-variant">{type.desc}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Basic Information */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                2
              </span>
              <h3 className="font-display text-headline-sm font-semibold">Basic Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-label-sm font-semibold mb-2">Activity Name *</label>
                  <input
                    value={activityName}
                    onChange={(e) => setActivityName(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                    placeholder="e.g., Varnam Mastery Workshop"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-semibold mb-2">Tagline</label>
                  <input
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                    placeholder="A short catchy phrase..."
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-semibold mb-2">Organizer Name</label>
                  <input
                    value={organizerName}
                    onChange={(e) => setOrganizerName(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                    type="text"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-label-sm font-semibold mb-2">Cover Image</label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                {coverPreview ? (
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-outline-variant group">
                    <img
                      src={coverPreview}
                      alt="Cover Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white text-on-surface px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow"
                      >
                        Change
                      </button>
                      <button
                        type="button"
                        onClick={() => setCoverPreview(null)}
                        className="bg-error text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold shadow"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="aspect-video w-full rounded-xl border-2 border-dashed border-outline-variant bg-surface-bright flex flex-col items-center justify-center p-4 text-center cursor-pointer hover:bg-primary-container/10 transition-colors relative group overflow-hidden"
                  >
                    <div className="z-10">
                      <span className="material-symbols-outlined text-4xl text-outline mb-2">
                        image
                      </span>
                      <p className="text-label-md text-on-surface-variant">
                        Drop your masterpiece here or{' '}
                        <span className="text-primary font-bold">browse</span>
                      </p>
                      <p className="text-[10px] text-outline mt-1 uppercase tracking-widest">
                        Recommended: 1600x900px
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8">
              <label className="block text-label-sm font-semibold mb-2">Short Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 resize-none outline-none"
                placeholder="Briefly describe what participants will experience..."
                rows={3}
              />
            </div>
          </section>

          {/* Step 3: Schedule & Location */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                3
              </span>
              <h3 className="font-display text-headline-sm font-semibold">
                Schedule &amp; Location
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-label-sm font-semibold mb-2">
                  Start Date &amp; Time
                </label>
                <input
                  value={startDateTime}
                  onChange={(e) => setStartDateTime(e.target.value)}
                  className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                  type="datetime-local"
                />
              </div>
              <div>
                <label className="block text-label-sm font-semibold mb-2">
                  End Date &amp; Time
                </label>
                <input
                  value={endDateTime}
                  onChange={(e) => setEndDateTime(e.target.value)}
                  className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                  type="datetime-local"
                />
              </div>
              <div>
                <label className="block text-label-sm font-semibold mb-2">
                  Registration Deadline
                </label>
                <input
                  value={regDeadline}
                  onChange={(e) => setRegDeadline(e.target.value)}
                  className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                  type="date"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-label-sm font-semibold">Venue Type</label>
              <div className="flex flex-wrap gap-3">
                {['offline', 'online', 'hybrid'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVenueType(mode)}
                    className={`cursor-pointer px-4 py-2 rounded-full border text-label-md capitalize transition-all ${
                      venueType === mode
                        ? 'bg-primary-container border-primary text-primary font-semibold'
                        : 'bg-surface-bright border-outline-variant hover:bg-surface-container'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="pt-4">
                <label className="block text-label-sm font-semibold mb-2">
                  Venue Address / Meeting Link
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-1 top-2.5 text-outline text-lg">
                    location_on
                  </span>
                  <input
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all pl-8 pr-2 py-2 outline-none"
                    placeholder="Enter physical address or zoom link..."
                    type="text"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Step 4: Participation Details */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                4
              </span>
              <h3 className="font-display text-headline-sm font-semibold">
                Participation Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-label-sm font-semibold mb-2">Age Group</label>
                <select
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value)}
                  className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                >
                  <option>All Ages</option>
                  <option>Kids (5-12)</option>
                  <option>Teens (13-19)</option>
                  <option>Adults (20+)</option>
                </select>
              </div>
              <div>
                <label className="block text-label-sm font-semibold mb-2">Max Participants</label>
                <input
                  value={maxParticipants}
                  onChange={(e) => setMaxParticipants(e.target.value)}
                  className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                  placeholder="No limit"
                  type="number"
                />
              </div>
              <div>
                <label className="block text-label-sm font-semibold mb-2">Fee (INR)</label>
                <div className="relative">
                  <span className="absolute left-2 top-2.5 text-label-sm font-bold text-outline">
                    ₹
                  </span>
                  <input
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all pl-6 pr-2 py-2 outline-none"
                    placeholder="0 for Free"
                    type="number"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-end pb-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableRegistration}
                    onChange={(e) => setEnableRegistration(e.target.checked)}
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary accent-primary cursor-pointer"
                  />
                  <span className="text-label-md font-semibold">Enable Registration</span>
                </label>
              </div>
            </div>
          </section>

          {/* Step 5: Workshop Specifics */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                  5
                </span>
                <h3 className="font-display text-headline-sm font-semibold">
                  Workshop Specifics
                </h3>
              </div>
              <span className="px-3 py-1 bg-primary-container text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                Dynamic Section
              </span>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-label-sm font-semibold mb-2">
                    Instructor Details
                  </label>
                  <input
                    value={instructorDetails}
                    onChange={(e) => setInstructorDetails(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                    placeholder="Instructor Name & Title"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-semibold mb-2">Skill Level</label>
                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value)}
                    className="w-full bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-2 outline-none"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-semibold mb-2">
                  Learning Objectives
                </label>
                <div className="space-y-3">
                  {objectives.map((obj, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        className="flex-grow bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-1.5 outline-none"
                        type="text"
                        value={obj}
                        onChange={(e) =>
                          setObjectives((prev) =>
                            prev.map((item, i) => (i === idx ? e.target.value : item))
                          )
                        }
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveObjective(idx)}
                        className="cursor-pointer text-outline hover:text-error"
                        aria-label="Remove objective"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  ))}

                  <div className="flex items-center gap-2">
                    <input
                      value={newObjective}
                      onChange={(e) => setNewObjective(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddObjective();
                        }
                      }}
                      className="flex-grow bg-surface-bright border-0 border-b border-outline focus:ring-0 focus:border-primary transition-all px-2 py-1.5 outline-none"
                      placeholder="Add another objective..."
                      type="text"
                    />
                    <button
                      type="button"
                      onClick={handleAddObjective}
                      className="cursor-pointer text-primary hover:scale-110 transition-transform"
                      aria-label="Add objective"
                    >
                      <span className="material-symbols-outlined">add_circle</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Step 6: Registration Form Builder */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                6
              </span>
              <h3 className="font-display text-headline-sm font-semibold">
                Registration Form Builder
              </h3>
            </div>

            <div className="bg-surface-bright p-6 rounded-xl border border-outline-variant/20">
              <p className="text-label-sm text-outline mb-6">
                Select the information you want to collect from participants.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                {formFields.map((field) => (
                  <label key={field.id} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.checked}
                      disabled={field.required}
                      onChange={() => toggleFormField(field.id)}
                      className="rounded border-outline-variant text-primary focus:ring-primary accent-primary w-5 h-5"
                    />
                    <span className="text-label-md">
                      {field.label}
                      {field.required && (
                        <span className="text-[10px] text-outline ml-1">(Required)</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>

              {addingCustomField ? (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <input
                    value={customFieldName}
                    onChange={(e) => setCustomFieldName(e.target.value)}
                    placeholder="Field label (e.g., Guru's Name)"
                    className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-sm outline-none focus:border-primary"
                    type="text"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomField}
                    className="cursor-pointer px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddingCustomField(false);
                      setCustomFieldName('');
                    }}
                    className="cursor-pointer px-3 py-2 text-xs text-outline hover:text-on-surface"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingCustomField(true)}
                  className="cursor-pointer mt-8 flex items-center gap-2 text-primary font-semibold hover:bg-primary-container/20 px-4 py-2 rounded-lg transition-all border border-primary/30"
                >
                  <span className="material-symbols-outlined">add</span>
                  <span>Add Custom Field</span>
                </button>
              )}
            </div>
          </section>

          {/* Step 7: Display Template Selection */}
          <section className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-outline-variant/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-md font-bold">
                7
              </span>
              <h3 className="font-display text-headline-sm font-semibold">
                Display Template Selection
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {TEMPLATES.map((tmpl) => {
                const isSelected = selectedTemplate === tmpl.id;
                return (
                  <button
                    key={tmpl.id}
                    type="button"
                    onClick={() => setSelectedTemplate(tmpl.id)}
                    className="cursor-pointer group text-left"
                  >
                    <div
                      className={`border-2 rounded-xl overflow-hidden transition-all ${
                        isSelected
                          ? 'border-primary grayscale-0 ring-2 ring-primary/20'
                          : 'border-transparent grayscale hover:grayscale-0'
                      }`}
                    >
                      <div className="aspect-[3/4] bg-surface-container relative flex flex-col justify-end p-3 overflow-hidden">
                        <img
                          className="absolute inset-0 w-full h-full object-cover"
                          alt={tmpl.name}
                          src={tmpl.img}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="relative text-[10px] font-bold text-white uppercase tracking-widest">
                          {tmpl.name}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </form>

        {/* Footer */}
        <footer className="mt-16 py-8 border-t border-outline-variant/30 flex flex-wrap gap-4 justify-between items-center opacity-70 text-xs">
          <p>© 2026 Mata Sangeeta Vidyalaya</p>
          <div className="flex gap-6">
            <Link className="hover:text-primary transition-colors" to="/legal?tab=support">
              Support
            </Link>
            <Link className="hover:text-primary transition-colors" to="/legal?tab=privacy">
              Privacy Policy
            </Link>
            <Link className="hover:text-primary transition-colors" to="/legal?tab=terms">
              Terms of Service
            </Link>
          </div>
        </footer>
      </main>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 right-0 left-0 md:left-64 h-20 bg-surface/90 backdrop-blur-xl border-t border-outline-variant/30 px-4 sm:px-8 md:px-12 flex items-center justify-between z-40">
        <div className="hidden sm:flex items-center gap-2 text-on-surface-variant">
          <span className="material-symbols-outlined text-green-600">cloud_done</span>
          <span className="text-label-sm">{autosaveLabel}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 ml-auto">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="cursor-pointer px-4 sm:px-6 py-2.5 rounded-full border border-outline hover:bg-surface-container transition-all text-xs sm:text-label-md font-semibold text-on-surface-variant"
          >
            Save as Draft
          </button>
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="cursor-pointer px-4 sm:px-6 py-2.5 rounded-full border border-primary text-primary hover:bg-primary-container transition-all text-xs sm:text-label-md font-semibold"
          >
            Preview Page
          </button>
          <button
            type="button"
            onClick={handlePublish}
            className="cursor-pointer px-5 sm:px-8 py-2.5 rounded-full bg-primary text-on-primary hover:shadow-lg transition-all text-xs sm:text-label-md font-bold active:scale-95"
          >
            Publish Activity
          </button>
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-surface rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-outline-variant/30 flex flex-col">
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center sticky top-0 bg-surface z-10">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">visibility</span>
                <h3 className="font-display text-xl font-bold">
                  Preview: {TEMPLATES.find((t) => t.id === selectedTemplate)?.name} Template
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="cursor-pointer p-1 rounded-full hover:bg-surface-container text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-6 space-y-5">
              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="Cover"
                  className="w-full h-48 object-cover rounded-xl"
                />
              )}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {activityType} • {skillLevel} • {venueType}
                </span>
                <h2 className="font-display text-2xl font-bold mt-1">
                  {activityName || 'Untitled Activity'}
                </h2>
                {tagline && <p className="text-sm text-on-surface-variant mt-1">{tagline}</p>}
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed">
                {description || 'No description provided yet.'}
              </p>

              <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm pt-4 border-t border-outline-variant/20">
                <div>
                  <span className="text-outline block text-xs">Organizer</span>
                  <span className="font-semibold">{organizerName}</span>
                </div>
                <div>
                  <span className="text-outline block text-xs">Fee</span>
                  <span className="font-semibold">{fee ? `₹${fee}` : 'Free'}</span>
                </div>
                <div>
                  <span className="text-outline block text-xs">Age Group</span>
                  <span className="font-semibold">{ageGroup}</span>
                </div>
                <div>
                  <span className="text-outline block text-xs">Instructor</span>
                  <span className="font-semibold">{instructorDetails || 'TBD'}</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/20 flex justify-end">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="cursor-pointer px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWorkshops;
