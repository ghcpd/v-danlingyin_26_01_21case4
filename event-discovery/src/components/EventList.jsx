import React from 'react';
import EventCard from './EventCard';

function EventList({ events, rsvpStatus, onRsvpToggle }) {
  if (events.length === 0) {
    return (
      <div className="no-events">
        <p>No events found for this location.</p>
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard 
          key={event.id}
          event={event}
          isGoing={rsvpStatus[event.id] || false}
          onRsvpToggle={onRsvpToggle}
        />
      ))}
    </div>
  );
}

export default EventList;
