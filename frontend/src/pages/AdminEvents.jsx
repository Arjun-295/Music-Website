import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createEvent, getEvent, updateEvent } from '../api/events';

const EVENT_TYPES = [
  {
    id: 'competition',
    label: 'Competition',
    icon: 'emoji_events',
    desc: 'Vocal, instrumental, percussion, or ensemble contests with judging & prizes.'
  },
  {
    id: 'workshop',
    label: 'Workshop',
    icon: 'theater_comedy',
    desc: 'Intensive skill-building sessions, masterclasses, and hands-on training.'
  },
  {
    id: 'concert',
    label: 'Concert / Recital',
    icon: 'music_note',
    desc: 'Sabha concerts, student recitals, lecture-demos, and community gatherings.'
  },
  {
    id: 'custom',
    label: 'Custom Event',
    icon: 'edit_calendar',
    desc: 'Host any custom academy program, camp, or special cultural event.'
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
  }
];

const AdminEvents = () => {
  const navigate = useNavigate();
  const { id: eventId } = useParams();
  const fileInputRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [eventLoadResult, setEventLoadResult] = useState(null);
  const isLoadingEvent = Boolean(eventId && eventLoadResult?.id !== eventId);
  const eventLoadError = eventId && eventLoadResult?.id === eventId ? eventLoadResult.error : '';
  const [isSaving, setIsSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  // Step 1: Event Type
  const [eventType, setEventType] = useState('competition');
  const [customEventType, setCustomEventType] = useState('');

  // Step 2: Basic Info
  const [eventName, setEventName] = useState('');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [description, setDescription] = useState('');
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerImage, setBannerImage] = useState('');

  // Step 3: Schedule & Location
  const [eventDate, setEventDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [regDeadline, setRegDeadline] = useState('');
  const [venueType, setVenueType] = useState('');
  const [venueLink, setVenueLink] = useState('');

  // Step 4: Participation & Type-Specific Details
  const [participationMode, setParticipationMode] = useState('');
  const [customParticipationMode, setCustomParticipationMode] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [customAgeGroup, setCustomAgeGroup] = useState('');
  const [registrationFee, setRegistrationFee] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');
  const [prizeDetails, setPrizeDetails] = useState('');

  // Workshop-specific
  const [instructorDetails, setInstructorDetails] = useState('');
  const [skillLevel, setSkillLevel] = useState('');
  const [objectives, setObjectives] = useState([]);
  const [newObjective, setNewObjective] = useState('');

  // Concert / Custom-specific
  const [featuredArtists, setFeaturedArtists] = useState('');

  // Step 5: Google Form Link
  const [googleFormLink, setGoogleFormLink] = useState('');

  // Step 6: Display Template
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  // Toast & Autosave
  const [toast, setToast] = useState(null);
  const [autosaveTime, setAutosaveTime] = useState('');

  const effectiveEventType =
    eventType === 'custom'
      ? customEventType.trim() || 'Custom Event'
      : EVENT_TYPES.find((t) => t.id === eventType)?.label || 'Event';
  const effectiveCategory =
    category === 'Custom...' ? customCategory.trim() || 'Custom' : category;
  const effectiveParticipationMode =
    participationMode === 'Custom'
      ? customParticipationMode.trim() || 'Custom'
      : participationMode;
  const effectiveAgeGroup =
    ageGroup === 'Custom...' ? customAgeGroup.trim() || 'Custom' : ageGroup;

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (!eventId) return undefined;

    let active = true;

    getEvent(eventId)
      .then((event) => {
        if (!active) return;
        if (!event) {
          setEventLoadResult({ id: eventId, error: 'This event could not be found.' });
          return;
        }

        const details = event.details || {};
        const dateValue = event.dates?.startDate || '';
        const mode = event.mode || '';
        const supportedCategories = [
          'Singing (Vocal)',
          'Instrumental (Veena, Violin, Flute)',
          'Percussion (Mridangam, Ghatam)',
          'Group Band / Ensemble'
        ];

        setEventType(event.type || 'competition');
        setCustomEventType(details.customEventType || '');
        setEventName(event.title || '');
        setCategory(
          !event.category || supportedCategories.includes(event.category)
            ? event.category || ''
            : 'Custom...'
        );
        setCustomCategory(
          !event.category || supportedCategories.includes(event.category)
            ? ''
            : event.category
        );
        setDescription(event.description || '');
        setBannerImage(event.bannerImage || '');
        setBannerPreview(event.bannerImage || null);
        setEventDate(/^\d{4}-\d{2}-\d{2}$/.test(dateValue) ? dateValue : '');
        setStartTime(/^\d{2}:\d{2}$/.test(event.dates?.time || '') ? event.dates.time : '');
        setEndTime(details.endTime || '');
        setRegDeadline(details.registrationDeadline || '');
        setVenueType(
          mode === 'Online' || mode === 'Hybrid'
            ? mode
            : mode
              ? 'Offline (On-premise)'
              : ''
        );
        setVenueLink(event.venue || '');
        setParticipationMode(details.participationMode || '');
        setCustomParticipationMode(details.customParticipationMode || '');
        setAgeGroup(details.ageGroup || '');
        setCustomAgeGroup(details.customAgeGroup || '');
        setRegistrationFee(event.fee?.amount === '' ? '' : String(event.fee?.amount ?? ''));
        setMaxParticipants(event.capacity === null || event.capacity === '' ? '' : String(event.capacity));
        setPrizeDetails(details.prizeDetails || '');
        setInstructorDetails(details.instructorDetails || details.instructor || '');
        setSkillLevel(details.skillLevel || '');
        setObjectives(details.objectives || []);
        setFeaturedArtists(details.featuredArtists || '');
        setGoogleFormLink(event.formUrl || '');
        setSelectedTemplate(details.selectedTemplate || 'classic');
        setEventLoadResult({ id: eventId, error: '' });
      })
      .catch((error) => {
        if (active) {
          setEventLoadResult({
            id: eventId,
            error: error.message || 'Unable to load this event.'
          });
        }
      });

    return () => {
      active = false;
    };
  }, [eventId]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setBannerImage('');
      setBannerPreview(URL.createObjectURL(file));
      showToast(`Previewing ${file.name}; banner uploads are not saved in this prototype.`, 'info');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setBannerImage('');
      setBannerPreview(URL.createObjectURL(file));
      showToast(`Previewing ${file.name}; banner uploads are not saved in this prototype.`, 'info');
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

  const handleSaveEvent = async () => {
    const errors = {};
    if (!eventName.trim()) errors.eventName = 'Enter an event name.';
    if (eventType === 'custom' && !customEventType.trim()) {
      errors.customEventType = 'Enter a custom event type.';
    }
    if (category === 'Custom...' && !customCategory.trim()) {
      errors.customCategory = 'Enter a custom category.';
    }
    if (participationMode === 'Custom' && !customParticipationMode.trim()) {
      errors.customParticipationMode = 'Enter a custom participation mode.';
    }
    if (ageGroup === 'Custom...' && !customAgeGroup.trim()) {
      errors.customAgeGroup = 'Enter a custom age group.';
    }
    if (registrationFee !== '' && (!Number.isFinite(Number(registrationFee)) || Number(registrationFee) < 0)) {
      errors.registrationFee = 'Enter a fee of zero or more.';
    }
    if (maxParticipants !== '' && (!Number.isInteger(Number(maxParticipants)) || Number(maxParticipants) < 0)) {
      errors.maxParticipants = 'Enter a whole number of zero or more.';
    }
    if (googleFormLink.trim()) {
      try {
        const url = new URL(googleFormLink);
        if (url.protocol !== 'https:' && url.protocol !== 'http:') {
          errors.googleFormLink = 'Enter a valid http or https URL.';
        }
      } catch {
        errors.googleFormLink = 'Enter a valid URL.';
      }
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      showToast('Please fix the highlighted fields.', 'error');
      return;
    }

    setIsSaving(true);
    try {
      const existing = eventId ? await getEvent(eventId) : null;
      const event = {
        type: eventType,
        title: eventName.trim(),
        category: effectiveCategory === 'Custom' ? '' : effectiveCategory,
        mode: venueType === 'Offline (On-premise)' ? 'In-Person' : venueType,
        dates: {
          startDate: eventDate || existing?.dates?.startDate || '',
          label: eventDate || existing?.dates?.label || '',
          time: startTime || existing?.dates?.time || '',
          duration: existing?.dates?.duration || ''
        },
        venue: venueLink.trim(),
        fee: {
          amount: registrationFee === '' ? '' : Number(registrationFee),
          currency: registrationFee === '' ? '' : 'INR'
        },
        capacity: maxParticipants === '' ? null : Number(maxParticipants),
        bannerImage,
        formUrl: googleFormLink.trim(),
        description: description.trim(),
        details: {
          ...(existing?.details || {}),
          customEventType: eventType === 'custom' ? customEventType.trim() : '',
          customCategory: category === 'Custom...' ? customCategory.trim() : '',
          venueType,
          registrationDeadline: regDeadline,
          endTime,
          participationMode: effectiveParticipationMode === 'Custom' ? customParticipationMode.trim() : effectiveParticipationMode,
          customParticipationMode: participationMode === 'Custom' ? customParticipationMode.trim() : '',
          ageGroup: effectiveAgeGroup === 'Custom' ? customAgeGroup.trim() : effectiveAgeGroup,
          customAgeGroup: ageGroup === 'Custom...' ? customAgeGroup.trim() : '',
          prizeDetails: eventType === 'competition' ? prizeDetails.trim() : '',
          instructorDetails: eventType === 'workshop' ? instructorDetails.trim() : '',
          skillLevel: eventType === 'workshop' ? skillLevel : '',
          objectives: eventType === 'workshop' ? objectives.filter((objective) => objective.trim()) : [],
          featuredArtists: eventType === 'concert' || eventType === 'custom' ? featuredArtists.trim() : '',
          selectedTemplate
        }
      };
      const savedEvent = eventId
        ? await updateEvent(eventId, event)
        : await createEvent(event);
      setAutosaveTime(new Date(savedEvent.updatedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      }));
      showToast(`"${savedEvent.title}" ${eventId ? 'updated' : 'created'} successfully.`);
      if (!eventId) {
        navigate(`/admin/events/${savedEvent.id}/edit`, { replace: true });
      }
    } catch (error) {
      showToast(error.message || 'Unable to save this event.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  if (eventId && (isLoadingEvent || eventLoadError)) {
    return (
      <main className="min-h-screen bg-background px-6 pt-32 text-center text-on-surface">
        <p className="mb-4 text-on-surface-variant">
          {isLoadingEvent ? 'Loading event...' : eventLoadError}
        </p>
        {!isLoadingEvent && (
          <Link className="font-semibold text-primary hover:underline" to="/admin">
            Return to event form
          </Link>
        )}
      </main>
    );
  }

  return (
    <div className="bg-background text-on-background font-body min-h-screen relative selection:bg-primary-container selection:text-on-primary-container">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-20 right-8 z-[100] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 transition-all ${
            toast.type === 'error'
              ? 'bg-error text-on-error'
              : toast.type === 'info'
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">
            {toast.type === 'error' ? 'error' : toast.type === 'info' ? 'bookmark' : 'check_circle'}
          </span>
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

      {/* Sidebar Navigation */}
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
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-body text-label-md">Dashboard</span>
          </Link>

          <Link
            to="/admin/events"
            className="flex items-center gap-3 px-4 py-3 bg-secondary-container text-on-secondary-container rounded-xl font-semibold transition-all duration-200 active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined text-primary">event</span>
            <span className="font-body text-label-md">Events</span>
          </Link>

          <Link
            to="/admin/create-event"
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all duration-200 active:scale-95"
          >
            <span className="material-symbols-outlined">add_circle</span>
            <span className="font-body text-label-md">Create Event</span>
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
            <span className="font-body text-label-md">Students</span>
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
          <h2 className="font-display text-lg sm:text-headline-sm font-bold text-primary truncate">
            {eventId ? 'Edit Event' : 'Host New Event'}
          </h2>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="relative group hidden sm:block">
            <input
              className="bg-surface-container-low border-none rounded-full px-5 py-2 text-label-md w-48 lg:w-64 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="Search events..."
              type="text"
            />
            <span className="material-symbols-outlined absolute right-3 top-2 text-outline text-[20px]">
              search
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => showToast('No new notifications', 'info')}
              className="text-on-surface-variant hover:text-primary transition-colors p-1 relative rounded-full hover:bg-surface-container"
              title="Notifications"
            >
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
            </button>
            <button
              type="button"
              onClick={() => showToast('Admin Help Center: support@matasangeeta.org', 'info')}
              className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container"
              title="Help"
            >
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <Link
              to="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary flex items-center gap-1 transition-all"
              title="View Public Site"
            >
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              <span className="hidden sm:inline">Public Site</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="ml-0 md:ml-64 pt-24 pb-36 px-4 sm:px-8 md:px-12 max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-on-surface mb-4">
            {eventId ? 'Edit Event' : 'Craft an Experience'}
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            {eventId
              ? 'Update the event details and save your changes.'
              : 'Select the type of event to host, configure its schedule and participation details, and create it for the Vidyalaya community.'}
          </p>
        </div>

        <div className="space-y-12">
          {/* Step 1: Select Event Type */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-2xl">category</span>
              <h3 className="font-display text-2xl font-semibold">1. Select Event Type</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EVENT_TYPES.map((type) => {
                const isSelected = eventType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => {
                      setEventType(type.id);
                      setFieldErrors((current) => ({ ...current, customEventType: '' }));
                    }}
                    className={`cursor-pointer p-5 rounded-xl text-left border-2 transition-all ${
                      isSelected
                        ? 'border-primary bg-primary-container/20 shadow-sm'
                        : 'border-outline-variant/30 bg-surface-container-low/60 hover:border-primary/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-3xl text-primary mb-3 block">
                      {type.icon}
                    </span>
                    <h4 className="font-display text-lg font-bold text-on-surface mb-1">
                      {type.label}
                    </h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{type.desc}</p>
                  </button>
                );
              })}
            </div>

            {eventType === 'custom' && (
              <div className="mt-5 max-w-md">
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Custom Event Type *
                </label>
                <input
                  value={customEventType}
                  onChange={(e) => {
                    setCustomEventType(e.target.value);
                    setFieldErrors((current) => ({ ...current, customEventType: '' }));
                  }}
                  className="w-full bg-surface-container-low border border-primary/30 rounded-lg p-3.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none"
                  placeholder="e.g., Summer Gurukulam Camp, Lecture-Demo"
                  type="text"
                />
                {fieldErrors.customEventType && (
                  <p className="mt-1 text-sm text-error">{fieldErrors.customEventType}</p>
                )}
              </div>
            )}
          </section>

          {/* Step 2: Basic Information */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">info</span>
              <h3 className="font-display text-2xl font-semibold">2. Basic Information</h3>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Event Name *
                </label>
                <input
                  value={eventName}
                  onChange={(e) => {
                    setEventName(e.target.value);
                    setFieldErrors((current) => ({ ...current, eventName: '' }));
                  }}
                  aria-invalid={Boolean(fieldErrors.eventName)}
                  aria-describedby={fieldErrors.eventName ? 'event-name-error' : undefined}
                  className={`w-full bg-surface-container-low border rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none ${
                    fieldErrors.eventName ? 'border-error' : 'border-transparent'
                  }`}
                  placeholder="e.g., Margazhi Mahotsav 2026"
                  type="text"
                />
                {fieldErrors.eventName && (
                  <p id="event-name-error" className="mt-1 text-sm text-error">
                    {fieldErrors.eventName}
                  </p>
                )}
              </div>

              <div className="col-span-2 md:col-span-1">
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Discipline / Category
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setFieldErrors((current) => ({ ...current, customCategory: '' }));
                  }}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none cursor-pointer"
                >
                  <option value="">Select a category</option>
                  <option>Singing (Vocal)</option>
                  <option>Instrumental (Veena, Violin, Flute)</option>
                  <option>Percussion (Mridangam, Ghatam)</option>
                  <option>Group Band / Ensemble</option>
                  <option value="Custom...">Custom...</option>
                </select>
                {category === 'Custom...' && (
                  <input
                    value={customCategory}
                    onChange={(e) => {
                      setCustomCategory(e.target.value);
                      setFieldErrors((current) => ({ ...current, customCategory: '' }));
                    }}
                    className="mt-3 w-full bg-surface-container-low border border-primary/30 rounded-lg p-3.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none"
                    placeholder="Enter custom discipline or category"
                    type="text"
                  />
                )}
                {fieldErrors.customCategory && (
                  <p className="mt-1 text-sm text-error">{fieldErrors.customCategory}</p>
                )}
              </div>

              <div className="col-span-2">
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Short Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  placeholder="A brief overview of the event objectives, traditions, and highlights..."
                  rows="3"
                />
              </div>

              {/* Banner Image Upload */}
              <div className="col-span-2">
                <label className="block text-label-md font-semibold text-outline mb-4">
                  Banner Image
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                {bannerPreview ? (
                  <div className="relative rounded-xl overflow-hidden border border-outline-variant group">
                    <img
                      src={bannerPreview}
                      alt="Banner Preview"
                      className="w-full h-48 sm:h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-white text-on-surface px-4 py-2 rounded-lg font-semibold text-label-sm shadow hover:bg-surface-container transition-all"
                      >
                        Change Image
                      </button>
                      <button
                        type="button"
                        onClick={() => setBannerPreview(null)}
                        className="bg-error text-white px-4 py-2 rounded-lg font-semibold text-label-sm shadow hover:bg-red-700 transition-all"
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
                    className="relative group cursor-pointer border-2 border-dashed border-outline-variant rounded-xl p-10 sm:p-12 text-center hover:bg-primary-container/10 transition-all"
                  >
                    <span className="material-symbols-outlined text-4xl text-outline mb-2 group-hover:text-primary transition-colors">
                      add_photo_alternate
                    </span>
                    <p className="text-label-md text-on-surface-variant font-medium">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-label-sm text-outline mt-1">
                      Recommended size: 1200 x 400px (JPG, PNG, WebP)
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Step 3: Schedule & Location */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">calendar_month</span>
              <h3 className="font-display text-2xl font-semibold">3. Schedule &amp; Location</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Event Date
                </label>
                <input
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  type="date"
                />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Start Time
                </label>
                <input
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  type="time"
                />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  End Time
                </label>
                <input
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  type="time"
                />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Registration Deadline
                </label>
                <input
                  value={regDeadline}
                  onChange={(e) => setRegDeadline(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  type="date"
                />
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Venue Type
                </label>
                <select
                  value={venueType}
                  onChange={(e) => setVenueType(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none cursor-pointer"
                >
                  <option value="">Select a mode</option>
                  <option>Online</option>
                  <option>Offline (On-premise)</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Venue / Meeting Link
                </label>
                <input
                  value={venueLink}
                  onChange={(e) => setVenueLink(e.target.value)}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  placeholder="Location address or Zoom / Meet link"
                  type="text"
                />
              </div>
            </div>
          </section>

          {/* Step 4: Participation & Event-Specific Details */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">diversity_3</span>
              <h3 className="font-display text-2xl font-semibold">
                4. Participation &amp; Event Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Participation Mode
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setParticipationMode('Solo');
                      setFieldErrors((current) => ({ ...current, customParticipationMode: '' }));
                    }}
                    className={`flex-1 flex items-center justify-center p-4 rounded-lg cursor-pointer border-2 transition-all font-medium text-label-md ${
                      participationMode === 'Solo'
                        ? 'border-primary bg-primary-container/20 text-primary font-bold shadow-xs'
                        : 'border-transparent bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined mr-1.5 text-lg">person</span>
                    Solo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setParticipationMode('Group');
                      setFieldErrors((current) => ({ ...current, customParticipationMode: '' }));
                    }}
                    className={`flex-1 flex items-center justify-center p-4 rounded-lg cursor-pointer border-2 transition-all font-medium text-label-md ${
                      participationMode === 'Group'
                        ? 'border-primary bg-primary-container/20 text-primary font-bold shadow-xs'
                        : 'border-transparent bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined mr-1.5 text-lg">groups</span>
                    Group
                  </button>
                  <button
                    type="button"
                    onClick={() => setParticipationMode('Custom')}
                    className={`flex-1 flex items-center justify-center p-4 rounded-lg cursor-pointer border-2 transition-all font-medium text-label-md ${
                      participationMode === 'Custom'
                        ? 'border-primary bg-primary-container/20 text-primary font-bold shadow-xs'
                        : 'border-transparent bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined mr-1.5 text-lg">edit</span>
                    Custom
                  </button>
                </div>
                {participationMode === 'Custom' && (
                  <>
                    <input
                      value={customParticipationMode}
                      onChange={(e) => {
                        setCustomParticipationMode(e.target.value);
                        setFieldErrors((current) => ({ ...current, customParticipationMode: '' }));
                      }}
                      className="mt-3 w-full bg-surface-container-low border border-primary/30 rounded-lg p-3.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none"
                      placeholder="e.g., Duet, Trio, or Family Ensemble"
                      type="text"
                    />
                    {fieldErrors.customParticipationMode && (
                      <p className="mt-1 text-sm text-error">{fieldErrors.customParticipationMode}</p>
                    )}
                  </>
                )}
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Age Group
                </label>
                <select
                  value={ageGroup}
                  onChange={(e) => {
                    setAgeGroup(e.target.value);
                    setFieldErrors((current) => ({ ...current, customAgeGroup: '' }));
                  }}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none cursor-pointer"
                >
                  <option value="">Select an age group</option>
                  <option>All Ages</option>
                  <option>Under 10</option>
                  <option>10 - 15</option>
                  <option>15 - 18</option>
                  <option>Adults (20+)</option>
                  <option value="Custom...">Custom...</option>
                </select>
                {ageGroup === 'Custom...' && (
                  <>
                    <input
                      value={customAgeGroup}
                      onChange={(e) => {
                        setCustomAgeGroup(e.target.value);
                        setFieldErrors((current) => ({ ...current, customAgeGroup: '' }));
                      }}
                      className="mt-3 w-full bg-surface-container-low border border-primary/30 rounded-lg p-3.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all outline-none"
                      placeholder="Enter custom age group (e.g., 18 - 25 Years)"
                      type="text"
                    />
                    {fieldErrors.customAgeGroup && (
                      <p className="mt-1 text-sm text-error">{fieldErrors.customAgeGroup}</p>
                    )}
                  </>
                )}
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Registration Fee
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 font-semibold text-outline">₹</span>
                  <input
                    value={registrationFee}
                    onChange={(e) => {
                      setRegistrationFee(e.target.value);
                      setFieldErrors((current) => ({ ...current, registrationFee: '' }));
                    }}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 pl-10 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                    placeholder="500 (or leave blank for Free)"
                    type="number"
                    min="0"
                  />
                </div>
                {fieldErrors.registrationFee && (
                  <p className="mt-1 text-sm text-error">{fieldErrors.registrationFee}</p>
                )}
              </div>

              <div>
                <label className="block text-label-md font-semibold text-outline mb-2">
                  Max Participants
                </label>
                <input
                  value={maxParticipants}
                  onChange={(e) => {
                    setMaxParticipants(e.target.value);
                    setFieldErrors((current) => ({ ...current, maxParticipants: '' }));
                  }}
                  className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                  placeholder="No limit"
                  type="number"
                  min="0"
                />
                {fieldErrors.maxParticipants && (
                  <p className="mt-1 text-sm text-error">{fieldErrors.maxParticipants}</p>
                )}
              </div>

              {/* Type-Specific Fields */}
              {eventType === 'competition' && (
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-label-md font-semibold text-outline mb-2">
                    Prize Details
                  </label>
                  <textarea
                    value={prizeDetails}
                    onChange={(e) => setPrizeDetails(e.target.value)}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                    placeholder="e.g., 1st Prize: ₹5,000 + Golden Tambura Trophy, 2nd Prize: ₹3,000 + Certificate..."
                    rows="2"
                  />
                </div>
              )}

              {eventType === 'workshop' && (
                <>
                  <div>
                    <label className="block text-label-md font-semibold text-outline mb-2">
                      Instructor Details
                    </label>
                    <input
                      value={instructorDetails}
                      onChange={(e) => setInstructorDetails(e.target.value)}
                      className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                      placeholder="Instructor Name & Title"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md font-semibold text-outline mb-2">
                      Skill Level
                    </label>
                    <select
                      value={skillLevel}
                      onChange={(e) => setSkillLevel(e.target.value)}
                      className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none cursor-pointer"
                    >
                      <option value="">Select a skill level</option>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-3">
                    <label className="block text-label-md font-semibold text-outline">
                      Learning Objectives
                    </label>
                    {objectives.map((obj, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          className="flex-grow bg-surface-container-low border border-transparent rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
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
                          className="cursor-pointer text-outline hover:text-error p-1"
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
                        className="flex-grow bg-surface-container-low border border-transparent rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        placeholder="Add another learning objective..."
                        type="text"
                      />
                      <button
                        type="button"
                        onClick={handleAddObjective}
                        className="cursor-pointer text-primary p-1 hover:scale-110 transition-transform"
                      >
                        <span className="material-symbols-outlined">add_circle</span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              {(eventType === 'concert' || eventType === 'custom') && (
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-label-md font-semibold text-outline mb-2">
                    Featured Artists / Program Notes
                  </label>
                  <textarea
                    value={featuredArtists}
                    onChange={(e) => setFeaturedArtists(e.target.value)}
                    className="w-full bg-surface-container-low border border-transparent rounded-lg p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none"
                    placeholder="List featured vocalists, accompanists, or special program highlights..."
                    rows="2"
                  />
                </div>
              )}
            </div>
          </section>

          {/* Step 5: Registration Link (Google Form) */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-2xl">description</span>
                <h3 className="font-display text-2xl font-semibold">
                  5. Registration Link (Google Form)
                </h3>
              </div>
              {googleFormLink ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                  Link Connected
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-container text-outline border border-outline-variant/40">
                  Optional
                </span>
              )}
            </div>

            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-outline text-xl pointer-events-none">
                link
              </span>
              <input
                value={googleFormLink}
                onChange={(e) => {
                  setGoogleFormLink(e.target.value);
                  setFieldErrors((current) => ({ ...current, googleFormLink: '' }));
                }}
                aria-invalid={Boolean(fieldErrors.googleFormLink)}
                className="w-full bg-surface-container-low border border-transparent rounded-xl p-4 pl-12 pr-32 focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all outline-none text-on-surface"
                placeholder="https://forms.gle/xyz123 or https://docs.google.com/forms/..."
                type="url"
              />
              {googleFormLink && (
                <div className="absolute right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.open(googleFormLink, '_blank', 'noopener,noreferrer')}
                    className="cursor-pointer text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary text-on-primary"
                  >
                    Test Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setGoogleFormLink('')}
                    className="cursor-pointer p-1 rounded-lg text-outline hover:text-error"
                  >
                    <span className="material-symbols-outlined text-base">close</span>
                  </button>
                </div>
              )}
            </div>
            {fieldErrors.googleFormLink && (
              <p className="mt-2 text-sm text-error">{fieldErrors.googleFormLink}</p>
            )}
          </section>

          {/* Step 6: Display Template Selection */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/30 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">palette</span>
              <h3 className="font-display text-2xl font-semibold">
                6. Display Template Selection
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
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
                      className={`aspect-[3/4] rounded-xl overflow-hidden border-2 relative flex flex-col justify-end p-3 transition-all ${
                        isSelected
                          ? 'border-primary ring-2 ring-primary/20 shadow-md'
                          : 'border-outline-variant/40 grayscale hover:grayscale-0'
                      }`}
                    >
                      <img
                        src={tmpl.img}
                        alt={tmpl.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="relative text-xs font-bold text-white uppercase tracking-wider">
                        {tmpl.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Sticky Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 md:left-64 right-0 bg-white/90 backdrop-blur-md border-t border-outline-variant/30 h-20 flex items-center justify-between px-4 sm:px-8 md:px-12 z-40 shadow-lg">
        <div>
          <span className="text-label-sm text-outline uppercase tracking-widest font-semibold text-[11px] sm:text-xs">
            {autosaveTime ? `Last saved at ${autosaveTime}` : 'Changes not saved yet'}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
          <button
            type="button"
            onClick={() => setPreviewModalOpen(true)}
            className="cursor-pointer hidden sm:flex items-center gap-2 text-on-surface-variant font-semibold hover:text-primary transition-all text-sm"
          >
            <span className="material-symbols-outlined text-lg">visibility</span>
            Preview
          </button>
          <button
            type="button"
            onClick={handleSaveEvent}
            disabled={isSaving || isLoadingEvent}
            className="cursor-pointer px-5 sm:px-8 py-2.5 sm:py-3 rounded-xl bg-primary text-on-primary font-bold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all text-sm disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? 'Saving...' : eventId ? 'Save Changes' : 'Create Event'}
          </button>
        </div>
      </footer>

      {/* Modal: Live Event Preview */}
      {previewModalOpen && (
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
                onClick={() => setPreviewModalOpen(false)}
                className="cursor-pointer p-1 rounded-full hover:bg-surface-container text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden bg-primary-container relative flex items-center justify-center shadow-inner">
                {bannerPreview ? (
                  <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6 text-on-primary-container">
                    <span className="material-symbols-outlined text-5xl mb-2">event</span>
                    <h4 className="font-display text-2xl font-bold">
                      {eventName || 'Untitled Event'}
                    </h4>
                    <p className="text-sm opacity-80">
                      {effectiveEventType} • {effectiveCategory}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/20 space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {effectiveEventType}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-on-surface">
                      {eventName || 'Untitled Event'}
                    </h2>
                    <span className="inline-block bg-secondary-container text-on-secondary-container text-xs font-semibold px-3 py-1 rounded-full mt-2">
                      {effectiveCategory} • {effectiveParticipationMode}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {registrationFee ? `₹${registrationFee}` : 'Free Entry'}
                    </div>
                    <span className="text-xs text-outline">Per Registration</span>
                  </div>
                </div>

                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {description || 'Join us at Mata Sangeeta Vidyalaya for this special Carnatic event.'}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/20 text-sm">
                  <div>
                    <span className="text-outline text-xs block">Event Date</span>
                    <span className="font-semibold">{eventDate || 'TBD'}</span>
                  </div>
                  <div>
                    <span className="text-outline text-xs block">Timing</span>
                    <span className="font-semibold">
                      {startTime || '10:00 AM'} - {endTime || '05:00 PM'}
                    </span>
                  </div>
                  <div>
                    <span className="text-outline text-xs block">Venue</span>
                    <span className="font-semibold">
                      {venueType} ({venueLink || 'Campus Auditorium'})
                    </span>
                  </div>
                  <div>
                    <span className="text-outline text-xs block">Age Category</span>
                    <span className="font-semibold">{effectiveAgeGroup}</span>
                  </div>
                </div>

                {eventType === 'competition' && prizeDetails && (
                  <div className="p-4 bg-tertiary-container/30 rounded-lg border border-tertiary/20">
                    <span className="text-xs font-bold uppercase tracking-wider text-tertiary block mb-1">
                      Prizes &amp; Awards
                    </span>
                    <p className="text-sm font-medium text-on-surface">{prizeDetails}</p>
                  </div>
                )}

                {eventType === 'workshop' && (instructorDetails || objectives.length > 0) && (
                  <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/20 space-y-1 text-sm">
                    <p>
                      <span className="font-semibold">Instructor:</span>{' '}
                      {instructorDetails || 'TBD'} ({skillLevel})
                    </p>
                  </div>
                )}

                {(eventType === 'concert' || eventType === 'custom') && featuredArtists && (
                  <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/20 text-sm">
                    <span className="font-semibold block mb-1">Featured Artists / Program</span>
                    <p className="text-on-surface-variant">{featuredArtists}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/20 flex justify-end bg-surface sticky bottom-0">
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                className="cursor-pointer px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold shadow-md hover:scale-105 active:scale-95 transition-all"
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

export default AdminEvents;
