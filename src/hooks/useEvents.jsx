import { useState, useEffect } from 'react';
import eventsData from '../data/events.json';

export const useEvents = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Initialize with default events data
    setEvents(eventsData);
  }, []);

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: Math.max(...events.map(e => e.id), 0) + 1
    };
    setEvents(prevEvents => [...prevEvents, newEvent]);
  };

  const updateEvent = (eventId, eventData) => {
    setEvents(prevEvents =>
      prevEvents.map(event =>
        event.id === eventId ? { ...eventData, id: eventId } : event
      )
    );
  };

  const deleteEvent = (eventId) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
  };

  const replaceAllEvents = (newEvents) => {
    if (Array.isArray(newEvents)) {
      setEvents(newEvents);
    }
  };

  const getEventStats = () => {
    const conflictCount = events.filter(e => e.hasConflict).length;
    return {
      totalEvents: events.length,
      conflicts: conflictCount
    };
  };

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    replaceAllEvents,
    getEventStats
  };
};