import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getEvent, listEvents } from '../api/events';
import NotFound from './NotFound';

const WorkshopDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const workshopId = id || searchParams.get('id') || 'tm-krishna-classroom';
  const [workshop, setWorkshop] = useState(null);
  const [relatedWorkshops, setRelatedWorkshops] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getEvent(workshopId), listEvents()])
      .then(([event, events]) => {
        if (!active) return;
        setWorkshop(event);
        setRelatedWorkshops(events.filter((item) => item.type === 'workshop' && !item.details?.homeOnly && !String(item.id).startsWith('home-') && item.id !== workshopId).slice(0, 3));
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
  }, [workshopId]);

  if (isLoading) return <main className="min-h-screen pt-32 text-center" role="status">Loading workshop...</main>;
  if (loadError) return <main className="min-h-screen pt-32 text-center text-red-700" role="alert">{loadError}</main>;
  if (!workshop || workshop.type !== 'workshop') return <NotFound />;

  const details = workshop.details || {};
  const date = workshop.dates?.label || workshop.dates?.startDate;
  const fee = workshop.fee?.amount;
  const lists = [
    ['Compositions covered', details.compositions, (item) => typeof item === 'string' ? item : [item.title, item.raga].filter(Boolean).join(' · ')],
    ['What you will learn', details.curriculum || details.objectives, (item) => item],
    ['Eligibility', details.eligibility, (item) => item],
    ['Schedule', details.schedule, (item) => [item.day, item.time, item.topics].filter(Boolean).join(' · ')],
    ['Workshop inclusions', details.deliverables, (item) => item]
  ].filter(([, items]) => Array.isArray(items) && items.length > 0);

  return (
    <main className="bg-surface text-on-surface min-h-screen pt-20">
      <section className="relative min-h-[420px] flex items-end overflow-hidden bg-[#241a15]">
        {workshop.bannerImage && <img src={workshop.bannerImage} alt={workshop.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />}
        <div className="relative z-10 max-w-container-max mx-auto w-full px-6 md:px-margin-desktop py-12 text-white">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/workshops" className="hover:text-white">Workshops</Link>
          </nav>
          {workshop.category && <p className="text-tertiary-fixed uppercase tracking-widest text-sm mb-3">{workshop.category}</p>}
          <h1 className="font-display text-4xl md:text-6xl leading-tight">{workshop.title}</h1>
          {details.subtitle && <p className="text-white/85 text-lg mt-4">{details.subtitle}</p>}
          {details.instructor && <p className="mt-5 text-white/80">{details.instructor}{details.instructorRole ? ` · ${details.instructorRole}` : ''}</p>}
        </div>
      </section>

      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop py-12 md:py-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {workshop.description && <section><h2 className="font-display text-2xl text-primary mb-3">About this workshop</h2><p className="leading-relaxed text-on-surface-variant whitespace-pre-line">{workshop.description}</p></section>}
          {details.instructorBio && <section className="bg-warm-cream rounded-2xl p-6 border border-outline-variant/30">
            <h2 className="font-display text-2xl mb-3">{details.instructor || 'Instructor'}</h2>
            {details.instructorRole && <p className="text-primary font-semibold mb-2">{details.instructorRole}</p>}
            <p className="leading-relaxed text-on-surface-variant whitespace-pre-line">{details.instructorBio}</p>
          </section>}
          {lists.map(([heading, items, formatItem]) => (
            <section key={heading}>
              <h2 className="font-display text-2xl text-primary mb-4">{heading}</h2>
              <ul className="space-y-3">
                {items.map((item, index) => <li key={`${heading}-${index}`} className="bg-white rounded-xl border border-outline-variant/30 p-4 text-on-surface-variant">{formatItem(item)}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <aside className="space-y-5">
          {(date || workshop.dates?.time || workshop.dates?.duration || workshop.venue || (fee !== '' && fee != null)) && (
            <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm space-y-4">
              {date && <p><span className="block text-xs text-on-surface-variant">Date</span><strong>{date}</strong></p>}
              {workshop.dates?.time && <p><span className="block text-xs text-on-surface-variant">Time</span><strong>{workshop.dates.time}</strong></p>}
              {workshop.dates?.duration && <p><span className="block text-xs text-on-surface-variant">Duration</span><strong>{workshop.dates.duration}</strong></p>}
              {workshop.mode && <p><span className="block text-xs text-on-surface-variant">Format</span><strong>{workshop.mode}</strong></p>}
              {workshop.venue && <p><span className="block text-xs text-on-surface-variant">Venue</span><strong>{workshop.venue}</strong></p>}
              {fee !== '' && fee != null && <p><span className="block text-xs text-on-surface-variant">Fee</span><strong>{fee} {workshop.fee?.currency}</strong></p>}
            </div>
          )}
          {workshop.formUrl && <a href={workshop.formUrl} target="_blank" rel="noreferrer" className="block text-center bg-primary text-on-primary py-4 rounded-xl font-bold hover:opacity-90">Register via Google Form</a>}
          {(details.contactEmail || details.contactPhone) && <div className="bg-warm-cream rounded-2xl p-5 text-sm border border-outline-variant/30">
            <h2 className="font-semibold mb-2">Contact</h2>
            {details.contactEmail && <p><a className="text-primary underline" href={`mailto:${details.contactEmail}`}>{details.contactEmail}</a></p>}
            {details.contactPhone && <p>{details.contactPhone}</p>}
          </div>}
        </aside>
      </section>

      {relatedWorkshops.length > 0 && <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop pb-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">More Workshops</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {relatedWorkshops.map((item) => <Link key={item.id} to={`/workshop-details/${item.id}`} className="bg-white rounded-2xl p-5 border border-outline-variant/30 hover:shadow-md">
            <h3 className="font-display text-lg font-bold text-cocoa-text">{item.title}</h3>
            {item.description && <p className="text-sm text-on-surface-variant mt-2 line-clamp-2">{item.description}</p>}
          </Link>)}
        </div>
      </section>}
    </main>
  );
};

export default WorkshopDetails;
