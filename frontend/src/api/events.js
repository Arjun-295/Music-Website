import { seedEvents } from './eventSeed.js';

const STORAGE_KEY = 'music-website.events';
const ARTIFICIAL_DELAY_MS = 150;

const delay = () => new Promise((resolve) => setTimeout(resolve, ARTIFICIAL_DELAY_MS));
const clone = (value) => JSON.parse(JSON.stringify(value));

const writeEvents = (events) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch (error) {
    throw new Error(`Unable to save events to local storage: ${error.message}`, {
      cause: error
    });
  }
};

const readEvents = () => {
  let serialized;
  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    throw new Error(`Unable to read events from local storage: ${error.message}`, {
      cause: error
    });
  }

  if (serialized === null) {
    const initialEvents = clone(seedEvents);
    writeEvents(initialEvents);
    return initialEvents;
  }

  let events;
  try {
    events = JSON.parse(serialized);
  } catch (error) {
    throw new Error(`Stored events contain invalid JSON: ${error.message}`, {
      cause: error
    });
  }

  if (!Array.isArray(events)) {
    throw new Error('Stored events must be an array.');
  }

  return events;
};

const makeId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

export async function listEvents() {
  await delay();
  return clone(readEvents());
}

export async function getEvent(id) {
  await delay();
  const event = readEvents().find((item) => String(item.id) === String(id));
  return event ? clone(event) : null;
}

export async function createEvent(event) {
  await delay();
  if (!event || typeof event !== 'object' || Array.isArray(event)) {
    throw new Error('An event object is required.');
  }

  const now = new Date().toISOString();
  const createdEvent = {
    ...clone(event),
    id: makeId(),
    createdAt: now,
    updatedAt: now
  };
  const events = readEvents();
  events.push(createdEvent);
  writeEvents(events);
  return clone(createdEvent);
}

export async function updateEvent(id, updates) {
  await delay();
  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
    throw new Error('Event updates must be an object.');
  }

  const events = readEvents();
  const index = events.findIndex((event) => String(event.id) === String(id));
  if (index < 0) throw new Error(`Event "${id}" was not found.`);

  const updatedEvent = {
    ...events[index],
    ...clone(updates),
    id: events[index].id,
    createdAt: events[index].createdAt,
    updatedAt: new Date().toISOString()
  };
  events[index] = updatedEvent;
  writeEvents(events);
  return clone(updatedEvent);
}

export async function deleteEvent(id) {
  await delay();
  const events = readEvents();
  const remainingEvents = events.filter((event) => String(event.id) !== String(id));
  if (remainingEvents.length === events.length) {
    throw new Error(`Event "${id}" was not found.`);
  }

  writeEvents(remainingEvents);
}
