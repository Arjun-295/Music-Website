import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getEvent } from '../api/events';
import NotFound from './NotFound';

const CompetitionDetails = () => {
  const { id } = useParams();
  const competitionId = id || 'competition-1';
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    getEvent(competitionId)
      .then((result) => {
        if (active) setEvent(result);
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [competitionId]);

  if (isLoading) return <main className="min-h-screen pt-32 text-center" role="status">Loading competition...</main>;
  if (loadError) return <main className="min-h-screen pt-32 text-center text-red-700" role="alert">{loadError}</main>;
  if (!event || event.type !== 'competition') return <NotFound />;

  const details = event.details || {};
  const date = event.dates?.label || event.dates?.startDate;

  return (
    <main className="bg-surface text-on-surface min-h-screen pt-20">
      <section className="relative min-h-[360px] flex items-end overflow-hidden bg-[#241a15]">
        {event.bannerImage && <img src={event.bannerImage} alt={details.imageAlt || event.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />}
        <div className="relative z-10 max-w-container-max mx-auto w-full px-6 md:px-margin-desktop py-12 text-white">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/competitions" className="hover:text-white">Competitions</Link>
          </nav>
          {event.category && <p className="text-tertiary-fixed uppercase tracking-widest text-sm mb-3">{event.category}</p>}
          <h1 className="font-display text-4xl md:text-6xl leading-tight">{event.title}</h1>
          {(date || event.dates?.time) && <p className="mt-4 text-white/80">{[date, event.dates?.time].filter(Boolean).join(' · ')}</p>}
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-12 md:py-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {event.description && <section><h2 className="font-display text-2xl text-primary mb-3">About this competition</h2><p className="leading-relaxed text-on-surface-variant whitespace-pre-line">{event.description}</p></section>}
          {(event.venue || event.mode || details.participationMode || details.ageGroup || details.prizeDetails) && (
            <section className="bg-warm-cream rounded-2xl p-6 border border-outline-variant/30">
              <h2 className="font-display text-2xl mb-5">Event details</h2>
              <dl className="grid sm:grid-cols-2 gap-5">
                {event.venue && <div><dt className="text-sm text-on-surface-variant">Venue</dt><dd className="font-semibold">{event.venue}</dd></div>}
                {event.mode && <div><dt className="text-sm text-on-surface-variant">Format</dt><dd className="font-semibold">{event.mode}</dd></div>}
                {details.participationMode && <div><dt className="text-sm text-on-surface-variant">Participation</dt><dd className="font-semibold">{details.participationMode}</dd></div>}
                {details.ageGroup && <div><dt className="text-sm text-on-surface-variant">Age group</dt><dd className="font-semibold">{details.ageGroup}</dd></div>}
                {details.prizeDetails && <div className="sm:col-span-2"><dt className="text-sm text-on-surface-variant">Prize details</dt><dd className="font-semibold whitespace-pre-line">{details.prizeDetails}</dd></div>}
              </dl>
            </section>
          )}
        </div>

        <aside className="space-y-5">
          {(date || event.dates?.time || (event.fee?.amount != null && event.fee.amount !== '') || event.venue) && (
            <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm space-y-4">
              {date && <p><span className="block text-xs text-on-surface-variant">Date</span><strong>{date}</strong></p>}
              {event.dates?.time && <p><span className="block text-xs text-on-surface-variant">Time</span><strong>{event.dates.time}</strong></p>}
              {event.venue && <p><span className="block text-xs text-on-surface-variant">Venue</span><strong>{event.venue}</strong></p>}
              {event.fee?.amount !== '' && event.fee?.amount != null && <p><span className="block text-xs text-on-surface-variant">Fee</span><strong>{event.fee.amount} {event.fee.currency}</strong></p>}
            </div>
          )}
          {event.formUrl && <a href={event.formUrl} target="_blank" rel="noreferrer" className="block text-center bg-primary text-on-primary py-4 rounded-xl font-bold hover:opacity-90">Register via Google Form</a>}
        </aside>
      </section>
    </main>
  );
};

export default CompetitionDetails;
