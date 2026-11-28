import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteEvent, listEvents } from '../api/events';

const EVENT_TYPES = [
  { value: 'all', label: 'All types' },
  { value: 'competition', label: 'Competitions' },
  { value: 'workshop', label: 'Workshops' },
  { value: 'concert', label: 'Concerts / Recitals' },
  { value: 'custom', label: 'Custom events' }
];

const TYPE_LABELS = {
  competition: 'Competition',
  workshop: 'Workshop',
  concert: 'Concert / Recital',
  custom: 'Custom Event'
};

const AdminEventsList = () => {
  const navigate = useNavigate();
  const [eventResult, setEventResult] = useState(null);
  const [selectedType, setSelectedType] = useState('all');
  const [deletingId, setDeletingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3500);
  };

  useEffect(() => {
    let active = true;

    listEvents()
      .then((events) => {
        if (active) setEventResult({ events, error: '' });
      })
      .catch((error) => {
        if (active) setEventResult({ events: [], error: error.message || 'Unable to load events.' });
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  const events = eventResult?.events || [];
  const filteredEvents =
    selectedType === 'all'
      ? events
      : events.filter((event) => event.type === selectedType);

  const handleDelete = async (event) => {
    if (!window.confirm(`Delete "${event.title}"? This cannot be undone.`)) return;

    setDeletingId(event.id);
    setErrorMessage('');
    try {
      await deleteEvent(event.id);
      setEventResult((current) => ({
        ...current,
        events: current.events.filter((item) => item.id !== event.id)
      }));
    } catch (error) {
      setErrorMessage(error.message || `Unable to delete "${event.title}".`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body text-on-background">
      {toast && (
        <div role="status" className="fixed right-6 top-20 z-50 rounded-xl bg-secondary px-5 py-3 text-sm text-on-secondary shadow-lg">
          {toast}
        </div>
      )}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-outline-variant bg-surface-container-low p-4 shadow-sm md:flex">
        <div className="mb-8 px-2">
          <h1 className="font-display text-headline-sm font-semibold text-primary">
            Carnatic Serenity
          </h1>
          <p className="text-label-sm text-on-surface-variant opacity-70">Admin Dashboard</p>
        </div>
        <nav className="space-y-2">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-label-md">Dashboard</span>
          </Link>
          <Link
            to="/admin/events"
            className="flex items-center gap-3 rounded-xl bg-secondary-container px-4 py-3 font-semibold text-on-secondary-container"
          >
            <span className="material-symbols-outlined text-primary">event</span>
            <span className="text-label-md">Events</span>
          </Link>
          <Link
            to="/admin/create-event"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">add_circle</span>
            <span className="text-label-md">Create Event</span>
          </Link>
          <a
            href="#students"
            onClick={(event) => {
              event.preventDefault();
              showToast('Student directory module loaded');
            }}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="text-label-md">Students</span>
          </a>
          <a
            href="#settings"
            onClick={(event) => {
              event.preventDefault();
              showToast('Academy settings module loaded');
            }}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="text-label-md">Settings</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-on-surface-variant transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-error">logout</span>
            <span className="text-label-md">Logout</span>
          </button>
        </nav>
      </aside>

      <header className="fixed left-0 right-0 top-0 z-20 flex h-16 items-center justify-between border-b border-outline-variant bg-surface/90 px-5 shadow-sm backdrop-blur-md md:left-64 md:px-8">
        <h2 className="font-display text-lg font-bold text-primary">Events</h2>
        <Link
          to="/admin/create-event"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-on-primary shadow-sm transition hover:opacity-90"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          Create Event
        </Link>
      </header>

      <main className="px-4 pb-16 pt-24 md:ml-64 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
                Event management
              </p>
              <h1 className="font-display text-3xl font-bold text-on-surface sm:text-4xl">
                All Events
              </h1>
              <p className="mt-2 text-sm text-on-surface-variant">
                View, edit, and remove events saved in the event library.
              </p>
            </div>
            <label className="text-sm font-semibold text-on-surface-variant">
              Filter by type
              <select
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
                className="mt-1 block w-full min-w-48 rounded-xl border border-outline-variant bg-surface px-3 py-2.5 text-on-surface outline-none focus:border-primary"
              >
                {EVENT_TYPES.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>

          {(eventResult?.error || errorMessage) && (
            <div role="alert" className="mb-5 rounded-xl border border-error/30 bg-error-container/40 p-4 text-sm text-error">
              {errorMessage || eventResult.error}
              {eventResult?.error && (
                <button
                  type="button"
                  onClick={() => {
                    setEventResult(null);
                    setRefreshKey((key) => key + 1);
                  }}
                  className="ml-3 font-bold underline"
                >
                  Retry
                </button>
              )}
            </div>
          )}

          {!eventResult ? (
            <p className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-8 text-center text-on-surface-variant">
              Loading events...
            </p>
          ) : eventResult.error ? null : filteredEvents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-outline-variant bg-surface-container-lowest p-12 text-center">
              <span className="material-symbols-outlined mb-3 block text-4xl text-outline-variant">event_busy</span>
              <h2 className="font-display text-xl font-bold text-on-surface">
                {events.length ? 'No events match this type' : 'No events yet'}
              </h2>
              <p className="mt-2 text-sm text-on-surface-variant">
                {events.length ? 'Choose another type to see more events.' : 'Create an event to add it to this list.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEvents.map((event) => (
                <article
                  key={event.id}
                  className="flex flex-col gap-5 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    {event.bannerImage ? (
                      <img
                        src={event.bannerImage}
                        alt=""
                        className="h-16 w-20 shrink-0 rounded-xl bg-surface-container object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-primary-container/50 text-primary">
                        <span className="material-symbols-outlined">event</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-primary-container/40 px-2.5 py-1 text-[11px] font-bold text-primary">
                          {TYPE_LABELS[event.type] || event.type || 'Event'}
                        </span>
                        {event.category && (
                          <span className="text-xs text-on-surface-variant">{event.category}</span>
                        )}
                      </div>
                      <h2 className="truncate font-display text-lg font-bold text-on-surface">
                        {event.title || 'Untitled Event'}
                      </h2>
                      <p className="mt-1 text-sm text-on-surface-variant">
                        {[event.dates?.label || event.dates?.startDate, event.mode, event.venue]
                          .filter(Boolean)
                          .join(' · ') || 'No date, mode, or venue provided'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                    <Link
                      to={`/admin/events/${encodeURIComponent(event.id)}/edit`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 px-3.5 py-2 text-sm font-semibold text-primary transition hover:bg-primary/5"
                    >
                      <span className="material-symbols-outlined text-base">edit</span>
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(event)}
                      disabled={deletingId === event.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-error/30 px-3.5 py-2 text-sm font-semibold text-error transition hover:bg-error-container/30 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                      {deletingId === event.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminEventsList;
