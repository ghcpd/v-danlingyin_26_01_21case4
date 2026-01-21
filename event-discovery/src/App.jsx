import React, { useState, useMemo } from 'react';
import { mockEvents } from './data/events';
import LocationFilter from './components/LocationFilter';
import EventList from './components/EventList';

function App() {
  // State for selected location filter
  const [selectedLocation, setSelectedLocation] = useState('');
  
  // State for RSVP status (object with event id as key)
  const [rsvpStatus, setRsvpStatus] = useState({});

  // Get unique locations from events
  const locations = useMemo(() => {
    const uniqueLocations = [...new Set(mockEvents.map(event => event.location))];
    return uniqueLocations.sort();
  }, []);

  // Filter events based on selected location
  const filteredEvents = useMemo(() => {
    if (!selectedLocation) {
      return mockEvents;
    }
    return mockEvents.filter(event => event.location === selectedLocation);
  }, [selectedLocation]);

  // Toggle RSVP status for an event
  const handleRsvpToggle = (eventId) => {
    setRsvpStatus(prev => ({
      ...prev,
      [eventId]: !prev[eventId]
    }));
  };

  // Handle location filter change
  const handleLocationChange = (location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Event Discovery</h1>
      </header>
      
      <main className="app-main">
        <LocationFilter 
          locations={locations}
          selectedLocation={selectedLocation}
          onLocationChange={handleLocationChange}
        />
        
        <EventList 
          events={filteredEvents}
          rsvpStatus={rsvpStatus}
          onRsvpToggle={handleRsvpToggle}
        />
      </main>
    </div>
  );
}

export default App;
