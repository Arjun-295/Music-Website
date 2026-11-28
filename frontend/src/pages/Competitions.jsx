import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { listEvents } from '../api/events';

const CATEGORIES = ['All', 'Vocal', 'Veena', 'Violin', 'Percussion'];
const MODES = ['All', 'Online', 'Offline'];

const Competitions = () => {
  const [competitionEvents, setCompetitionEvents] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [favorites, setFavorites] = useState({});
  const [toastMessage, setToastMessage] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    let active = true;
    listEvents()
      .then((events) => {
        if (active) setCompetitionEvents(events.filter((event) => event.type === 'competition' && !event.details?.homeOnly && !String(event.id).startsWith('home-')));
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
  }, []);

  // Toggle favorite
  const toggleFavorite = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Share competition
  const handleShare = (e, comp) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/competition-details/${comp.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setToastMessage(`Link to "${comp.title}" copied!`);
        setTimeout(() => setToastMessage(''), 3000);
      }).catch(() => {
        setToastMessage('Link copied to clipboard!');
        setTimeout(() => setToastMessage(''), 3000);
      });
    } else {
      setToastMessage('Link copied to clipboard!');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  // Clear all filters
  const handleClearFilters = () => {
    setCategoryFilter('All');
    setModeFilter('All');
    setDateFilter('');
  };

  // Calculate active filter count
  const activeFilterCount =
    (categoryFilter !== 'All' ? 1 : 0) +
    (modeFilter !== 'All' ? 1 : 0) +
    (dateFilter ? 1 : 0);

  // Combined filtering logic
  const filteredCompetitions = useMemo(() => {
    return competitionEvents.map((event) => ({
      ...event,
      date: event.dates?.startDate || '',
      dateFormatted: event.dates?.label || event.dates?.startDate || '',
      posted: event.details?.posted || '',
      participation: event.details?.participation || '',
      participationIcon: event.details?.participationIcon || '',
      level: event.details?.level || '',
      image: event.bannerImage || '',
      alt: event.details?.imageAlt || event.title
    })).filter((item) => {
      // 1. Category Filter: 'All', 'Vocal', 'Veena', 'Violin', 'Percussion'
      const matchesCategory =
        categoryFilter === 'All' ||
        item.category.toLowerCase() === categoryFilter.toLowerCase();

      // 2. Mode Filter: 'All', 'Online', 'Offline'
      const matchesMode =
        modeFilter === 'All' ||
        item.mode.toLowerCase() === modeFilter.toLowerCase();

      // 3. Date Filter: matches exact date or matches if no date selected
      const matchesDate = !dateFilter || item.date === dateFilter;

      return matchesCategory && matchesMode && matchesDate;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'oldest') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [competitionEvents, categoryFilter, modeFilter, dateFilter, sortBy]);

  const displayedCompetitions = filteredCompetitions.slice(0, visibleCount);

  return (
    <div className="font-body bg-surface text-cocoa-text">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-cocoa-text text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce text-sm">
          <span className="material-symbols-outlined text-sm text-blush-pink">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="pt-32 pb-20 max-w-[1200px] mx-auto px-6 min-h-screen">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cocoa-text mb-4">
            Available Competitions
          </h1>
          <p className="text-on-surface-variant max-w-2xl">
            Discover and participate in prestigious Carnatic music competitions. Showcase your talent across various disciplines of South Indian classical music.
          </p>
        </div>

        {/* Primary Filters Section */}
        <div className="mb-8 p-5 bg-warm-cream/50 rounded-2xl border border-outline-variant/40 shadow-sm flex flex-col gap-4">
          {/* Top Row: Status pills, Filters badge, Clear button, Sort By */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline-variant/30">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-outline/50 bg-surface-container-low text-xs font-semibold">
                <span className="material-symbols-outlined text-base text-primary">filter_list</span>
                <span>Filters</span>
                <span className={`text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold transition-all ${
                  activeFilterCount > 0
                    ? 'bg-primary text-on-primary scale-110 shadow-sm'
                    : 'bg-outline-variant/60 text-cocoa-text'
                }`}>
                  {activeFilterCount}
                </span>
              </div>

              {/* Clear Filters Button */}
              {activeFilterCount > 0 && (
                <button
                  id="clear-filters-btn"
                  onClick={handleClearFilters}
                  className="cursor-pointer flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rosewood bg-blush-pink/40 hover:bg-blush-pink border border-rosewood/30 transition-all ml-1"
                  title="Reset all filters"
                >
                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                  Clear Filters
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-on-surface-variant font-medium">Sort By:</span>
              <select
                id="sort-by-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cursor-pointer px-3.5 py-2 rounded-xl border border-outline-variant/60 bg-surface text-xs font-medium text-cocoa-text outline-none focus:border-primary transition-all"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Category, Mode, and Date Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
            {/* Category Filter */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-category" className="text-xs font-semibold text-cocoa-text flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-primary">category</span>
                Category
              </label>
              <select
                id="filter-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium outline-none transition-all cursor-pointer ${
                  categoryFilter !== 'All'
                    ? 'border-primary bg-primary/10 text-cocoa-text font-semibold'
                    : 'border-outline-variant/60 bg-surface text-cocoa-text focus:border-primary'
                }`}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Mode Filter (Online / Offline) */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-mode" className="text-xs font-semibold text-cocoa-text flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-primary">location_on</span>
                Mode
              </label>
              <select
                id="filter-mode"
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-medium outline-none transition-all cursor-pointer ${
                  modeFilter !== 'All'
                    ? 'border-primary bg-primary/10 text-cocoa-text font-semibold'
                    : 'border-outline-variant/60 bg-surface text-cocoa-text focus:border-primary'
                }`}
              >
                {MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode === 'All' ? 'All Modes (Online & Offline)' : mode}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Filter */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="filter-date" className="text-xs font-semibold text-cocoa-text flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-primary">calendar_today</span>
                  Date
                </span>
                {dateFilter && (
                  <button
                    onClick={() => setDateFilter('')}
                    className="text-[11px] text-rosewood hover:underline font-semibold cursor-pointer"
                  >
                    Clear date
                  </button>
                )}
              </label>
              <div className="relative">
                <input
                  id="filter-date"
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className={`w-full px-3.5 py-2 rounded-xl border text-xs font-medium outline-none transition-all cursor-pointer ${
                    dateFilter
                      ? 'border-primary bg-primary/10 text-cocoa-text font-semibold'
                      : 'border-outline-variant/60 bg-surface text-cocoa-text focus:border-primary'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Active Filter Chips Summary */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant/30">
              <span className="text-xs text-on-surface-variant font-medium">Active Filters:</span>

              {categoryFilter !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-outline-variant text-[11px] font-medium text-cocoa-text">
                  Category: <strong className="font-semibold">{categoryFilter}</strong>
                  <button
                    onClick={() => setCategoryFilter('All')}
                    className="hover:text-error ml-0.5 cursor-pointer"
                    aria-label="Remove category filter"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}

              {modeFilter !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-outline-variant text-[11px] font-medium text-cocoa-text">
                  Mode: <strong className="font-semibold">{modeFilter}</strong>
                  <button
                    onClick={() => setModeFilter('All')}
                    className="hover:text-error ml-0.5 cursor-pointer"
                    aria-label="Remove mode filter"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}

              {dateFilter && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-outline-variant text-[11px] font-medium text-cocoa-text">
                  Date: <strong className="font-semibold">{dateFilter}</strong>
                  <button
                    onClick={() => setDateFilter('')}
                    className="hover:text-error ml-0.5 cursor-pointer"
                    aria-label="Remove date filter"
                  >
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}

              <button
                onClick={handleClearFilters}
                className="text-xs text-rosewood hover:underline font-semibold ml-2 cursor-pointer"
              >
                Reset All
              </button>
            </div>
          )}
        </div>

        {loadError && <p role="alert" className="mb-6 text-sm text-red-700">{loadError}</p>}
        {isLoading && <p role="status" className="mb-6 text-sm text-on-surface-variant">Loading competitions...</p>}

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs text-on-surface-variant font-medium">
            Showing <span className="font-bold text-cocoa-text">{displayedCompetitions.length}</span> of{' '}
            <span className="font-bold text-cocoa-text">{filteredCompetitions.length}</span>{' '}
            {filteredCompetitions.length === 1 ? 'competition' : 'competitions'}
          </p>
        </div>

        {/* Empty State */}
        {filteredCompetitions.length === 0 && !isLoading && !loadError && (
          <div className="bg-warm-cream rounded-2xl p-12 text-center border border-dashed border-outline-variant/60 my-6 shadow-sm">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">event_busy</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-cocoa-text mb-2">
              No Competitions Found
            </h3>
            <p className="text-on-surface-variant text-sm max-w-md mx-auto mb-6">
              We couldn't find any competitions matching your selected filter combination (
              {categoryFilter !== 'All' && `Category: ${categoryFilter}, `}
              {modeFilter !== 'All' && `Mode: ${modeFilter}, `}
              {dateFilter && `Date: ${dateFilter}`}
              ). Try clearing or adjusting your filters.
            </p>
            <button
              id="empty-state-clear-btn"
              onClick={handleClearFilters}
              className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:opacity-90 transition-all shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-base">restart_alt</span>
              Clear Filters &amp; Restore All
            </button>
          </div>
        )}

        {/* Competition Cards List */}
        <div className="flex flex-col gap-6">
          {displayedCompetitions.map((comp) => {
            const isFav = !!favorites[comp.id];

            return (
              <Link
                key={comp.id}
                to={`/competition-details/${comp.id}`}
                className="bg-warm-cream rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start gap-6 border border-outline-variant/30 shadow-sm hover:shadow-md transition-all group block text-inherit no-underline"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    {comp.dateFormatted && <span className="text-xs text-on-surface-variant/70 font-medium ml-auto hidden sm:inline-block">
                      Date: {comp.dateFormatted}
                    </span>}
                  </div>

                  <h2 className="font-display text-2xl md:text-3xl font-bold text-cocoa-text mb-2 group-hover:text-primary transition-colors">
                    {comp.title}
                  </h2>
                  {comp.venue && <p className="text-on-surface-variant mb-4 font-medium">{comp.venue}</p>}

                  <p className="text-charcoal-text text-sm mb-6 leading-relaxed line-clamp-2">
                    {comp.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      {comp.participationIcon && <span className="material-symbols-outlined text-lg">{comp.participationIcon}</span>}
                      {comp.participation && <span className="text-sm">{comp.participation}</span>}
                    </div>
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined text-lg">
                        {comp.mode === 'Online' ? 'videocam' : 'location_on'}
                      </span>
                      <span className="text-sm">
                        {comp.mode === 'Online' ? 'Online' : 'Physical Event'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {comp.category && <span className="px-3 py-1 bg-misty-sky text-on-secondary-container text-xs font-semibold rounded-lg">
                      {comp.category}
                    </span>}
                    {comp.level && <span className="px-3 py-1 bg-misty-sky text-on-secondary-container text-xs font-semibold rounded-lg">
                      {comp.level}
                    </span>}
                    {comp.mode && <span className="px-3 py-1 bg-blush-pink/60 text-on-primary-container text-xs font-semibold rounded-lg">
                      {comp.mode}
                    </span>}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-outline-variant">
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-on-surface-variant">{comp.posted}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, comp)}
                        aria-label="Share competition"
                        title="Share competition"
                        className="cursor-pointer text-on-surface-variant hover:text-primary transition-colors p-1 rounded-lg hover:bg-surface-container"
                      >
                        <span className="material-symbols-outlined">share</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => toggleFavorite(e, comp.id)}
                        aria-label="Save to favorites"
                        title={isFav ? 'Remove favorite' : 'Add favorite'}
                        className={`cursor-pointer transition-colors p-1 rounded-lg hover:bg-surface-container ${
                          isFav ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined"
                          style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {comp.image && <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img
                    alt={comp.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={comp.image}
                  />
                  {comp.mode && <span className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {comp.mode}
                  </span>}
                </div>}
              </Link>
            );
          })}
        </div>

        {/* Load More / End State */}
        {filteredCompetitions.length > 0 && (
          <div className="mt-16 text-center">
            {displayedCompetitions.length < filteredCompetitions.length ? (
              <button
                onClick={() => setVisibleCount((prev) => prev + 3)}
                className="cursor-pointer inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
              >
                Load More Competitions
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            ) : (
              <span className="text-xs text-on-surface-variant font-medium">
                Showing all {filteredCompetitions.length} available competitions
              </span>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Competitions;
