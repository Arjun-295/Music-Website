import { competitionsData } from '../data/competitionsData.js';
import { workshops } from '../data/workshopsData.js';

const emptyFee = { amount: '', currency: '' };

const competitionEvents = competitionsData.map((competition) => ({
  id: `competition-${competition.id}`,
  type: 'competition',
  title: competition.title,
  category: competition.category || '',
  mode: competition.mode || '',
  dates: {
    startDate: competition.date || '',
    label: competition.dateFormatted || '',
    time: '',
    duration: ''
  },
  venue: competition.venue || '',
  fee: { ...emptyFee },
  capacity: null,
  bannerImage: competition.image || '',
  formUrl: '',
  description: competition.description || '',
  details: {
    posted: competition.posted || '',
    location: competition.location || '',
    participation: competition.participation || '',
    participationIcon: competition.participationIcon || '',
    level: competition.level || '',
    imageAlt: competition.alt || ''
  }
}));

const workshopEvents = workshops.map((workshop) => ({
  id: workshop.id,
  type: 'workshop',
  title: workshop.title,
  category: workshop.category || '',
  mode: workshop.mode || '',
  dates: {
    startDate: '',
    label: workshop.dates || '',
    time: workshop.time || '',
    duration: workshop.duration || ''
  },
  venue: workshop.venue || '',
  fee: { amount: workshop.fee ?? '', currency: workshop.currency || '' },
  capacity: workshop.seatsTotal ?? null,
  bannerImage: workshop.image || '',
  formUrl: '',
  description: workshop.overview || '',
  details: {
    subtitle: workshop.subtitle || '',
    badge: workshop.badge || '',
    instructor: workshop.instructor || '',
    instructorRole: workshop.instructorRole || '',
    instructorImage: workshop.instructorImage || '',
    instructorBio: workshop.instructorBio || '',
    compositions: workshop.compositions || [],
    eligibility: workshop.eligibility || [],
    curriculum: workshop.curriculum || [],
    schedule: workshop.schedule || [],
    deliverables: workshop.deliverables || [],
    contactEmail: workshop.contactEmail || '',
    contactPhone: workshop.contactPhone || ''
  }
}));

const homeOnlyEvents = [
  {
    id: 'home-competition-varnam-challenge-2024',
    type: 'competition',
    title: 'Varnam Challenge 2024',
    category: '',
    mode: '',
    dates: { startDate: '', label: '15 Oct', time: '', duration: '' },
    venue: '',
    fee: { ...emptyFee },
    capacity: null,
    bannerImage: '',
    formUrl: '',
    description: 'Showcase your mastery of complex Adi Tala Varnams.',
    details: { homeOnly: true }
  },
  {
    id: 'home-competition-junior-swara-kalpana',
    type: 'competition',
    title: 'Junior Swara Kalpana',
    category: '',
    mode: '',
    dates: { startDate: '', label: '02 Nov', time: '', duration: '' },
    venue: '',
    fee: { ...emptyFee },
    capacity: null,
    bannerImage: '',
    formUrl: '',
    description: 'Creativity competition for young aspirants (under 12).',
    details: { homeOnly: true }
  },
  {
    id: 'home-workshop-art-of-manodharma',
    type: 'workshop',
    title: 'The Art of Manodharma',
    category: '',
    mode: '',
    dates: { startDate: '', label: '20 Oct', time: '', duration: '' },
    venue: '',
    fee: { ...emptyFee },
    capacity: null,
    bannerImage: '',
    formUrl: '',
    description: 'Improvisational techniques by Smt. Syamala Sajanani.',
    details: { homeOnly: true }
  },
  {
    id: 'home-workshop-laya-rhythm-patterns',
    type: 'workshop',
    title: 'Laya & Rhythm Patterns',
    category: '',
    mode: '',
    dates: { startDate: '', label: '12 Nov', time: '', duration: '' },
    venue: '',
    fee: { ...emptyFee },
    capacity: null,
    bannerImage: '',
    formUrl: '',
    description: 'Understanding complex tala cycles for vocalists.',
    details: { homeOnly: true }
  }
];

const seededAt = new Date().toISOString();
export const seedEvents = [...competitionEvents, ...workshopEvents, ...homeOnlyEvents].map(
  (event) => ({ ...event, createdAt: seededAt, updatedAt: seededAt })
);
