import React from 'react';

function LocationFilter({ locations, selectedLocation, onLocationChange }) {
  return (
    <div className="filter-container">
      <label htmlFor="location-filter">Filter by Location:</label>
      <select 
        id="location-filter"
        value={selectedLocation}
        onChange={(e) => onLocationChange(e.target.value)}
      >
        <option value="">All Locations</option>
        {locations.map((location) => (
          <option key={location} value={location}>
            {location}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LocationFilter;
