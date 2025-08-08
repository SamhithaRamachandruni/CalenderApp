import React from 'react';
import { format } from 'date-fns';

// Components
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';
import EventForm from './components/EventForm';
import Header from './components/Header';
import Stats from './components/Stats';
import Footer from './components/Footer';

// Custom Hooks
import { useEvents } from './hooks/useEvents';
import { useModal } from './hooks/useModal';

// Utils
import { exportToJSON, importFromJSON } from './utils/fileUtils';

const App = () => {
  // Custom hooks for state management
  const { 
    events, 
    addEvent, 
    updateEvent, 
    deleteEvent, 
    replaceAllEvents, 
    getEventStats 
  } = useEvents();

  const eventModal = useModal();
  const eventForm = useModal();

  // Event handlers
  const handleEventClick = (event) => {
    eventModal.openModal(event);
  };

  const handleAddEvent = (date = format(new Date(), 'yyyy-MM-dd')) => {
    eventForm.openModal({ selectedDate: date, editingEvent: null });
  };

  const handleEditEvent = (event) => {
    eventModal.closeModal();
    eventForm.openModal({ selectedDate: null, editingEvent: event });
  };

  const handleDeleteEvent = (eventId) => {
    deleteEvent(eventId);
    eventModal.closeModal();
  };

  const handleSaveEvent = (eventData) => {
    const { editingEvent } = eventForm.data || {};
    
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData);
    } else {
      addEvent(eventData);
    }
    
    eventForm.closeModal();
  };

  // File operations
  const handleExportEvents = () => {
    exportToJSON(events, 'calendar-events.json');
  };

  const handleImportEvents = (event) => {
    const file = event.target.files[0];
    
    importFromJSON(
      file,
      (importedEvents) => {
        replaceAllEvents(importedEvents);
      },
      (error) => {
        alert(error);
      }
    );
    
    // Reset file input
    event.target.value = '';
  };

  // Get event statistics
  const { totalEvents, conflicts } = getEventStats();

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with action buttons */}
        <Header 
          onAddEvent={() => handleAddEvent()}
          onExportEvents={handleExportEvents}
          onImportEvents={handleImportEvents}
        />

        {/* Main calendar */}
        <div className="glassmorphism rounded-2xl p-6 shadow-2xl">
          <Calendar 
            events={events} 
            onEventClick={handleEventClick}
            onAddEvent={handleAddEvent}
          />
        </div>

        {/* Statistics */}
        <Stats totalEvents={totalEvents} conflicts={conflicts} />

        {/* Footer */}
        <Footer />
      </div>

      {/* Event Detail Modal */}
      <EventModal
        event={eventModal.data}
        isOpen={eventModal.isOpen}
        onClose={eventModal.closeModal}
        onEdit={handleEditEvent}
        onDelete={handleDeleteEvent}
      />

      {/* Event Form Modal */}
      <EventForm
        isOpen={eventForm.isOpen}
        onClose={eventForm.closeModal}
        onSave={handleSaveEvent}
        editingEvent={eventForm.data?.editingEvent}
        selectedDate={eventForm.data?.selectedDate}
      />
    </div>
  );
};

export default App;