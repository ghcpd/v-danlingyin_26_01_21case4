import React from 'react';

function EventCard({ event, isGoing, onRsvpToggle }) {
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="event-card">
      <div className="event-info">
        <h3 className="event-title">{event.title}</h3>
        <p className="event-date">📅 {formatDate(event.date)}</p>
        <p className="event-location">📍 {event.location}</p>
      </div>
      <button 
        className={`rsvp-button ${isGoing ? 'going' : ''}`}
        onClick={() => onRsvpToggle(event.id)}
      >
        {isGoing ? 'Going' : 'RSVP'}
      </button>
    </div>
  );
}

export default EventCard;
