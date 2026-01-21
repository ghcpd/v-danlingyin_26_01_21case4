// Mock event data
const mockEvents = [
    {
        id: 1,
        title: "Summer Music Festival",
        date: "2026-07-15",
        location: "New York",
        isGoing: false
    },
    {
        id: 2,
        title: "Tech Conference 2026",
        date: "2026-03-10",
        location: "San Francisco",
        isGoing: false
    },
    {
        id: 3,
        title: "Art Exhibition Opening",
        date: "2026-02-20",
        location: "London",
        isGoing: false
    },
    {
        id: 4,
        title: "Food & Wine Tasting",
        date: "2026-05-05",
        location: "Paris",
        isGoing: false
    },
    {
        id: 5,
        title: "Marathon Run",
        date: "2026-04-12",
        location: "Boston",
        isGoing: false
    },
    {
        id: 6,
        title: "Jazz Night",
        date: "2026-06-08",
        location: "New York",
        isGoing: false
    },
    {
        id: 7,
        title: "Startup Pitch Event",
        date: "2026-08-22",
        location: "San Francisco",
        isGoing: false
    },
    {
        id: 8,
        title: "Book Fair",
        date: "2026-09-15",
        location: "London",
        isGoing: false
    },
    {
        id: 9,
        title: "Charity Gala",
        date: "2026-11-30",
        location: "Paris",
        isGoing: false
    },
    {
        id: 10,
        title: "Film Festival",
        date: "2026-10-18",
        location: "Los Angeles",
        isGoing: false
    }
];

// State
let events = [...mockEvents];
let currentFilter = 'all';

// DOM elements
const locationFilter = document.getElementById('location-filter');
const eventsContainer = document.getElementById('events-container');

// Initialize app
function init() {
    populateLocationFilter();
    setupEventListeners();
    renderEvents();
}

// Populate location filter dropdown with unique locations
function populateLocationFilter() {
    const locations = [...new Set(mockEvents.map(event => event.location))].sort();
    
    locations.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        locationFilter.appendChild(option);
    });
}

// Setup event listeners
function setupEventListeners() {
    locationFilter.addEventListener('change', handleFilterChange);
}

// Handle filter change
function handleFilterChange(e) {
    currentFilter = e.target.value;
    renderEvents();
}

// Filter events based on selected location
function getFilteredEvents() {
    if (currentFilter === 'all') {
        return events;
    }
    return events.filter(event => event.location === currentFilter);
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Toggle RSVP status
function toggleRSVP(eventId) {
    const event = events.find(e => e.id === eventId);
    if (event) {
        event.isGoing = !event.isGoing;
        renderEvents();
    }
}

// Create event card HTML
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    
    const buttonClass = event.isGoing ? 'going' : 'not-going';
    const buttonText = event.isGoing ? 'Going' : 'RSVP';
    
    card.innerHTML = `
        <h2 class="event-title">${event.title}</h2>
        <div class="event-details">
            <div class="event-detail">
                <strong>Date:</strong>
                <span>${formatDate(event.date)}</span>
            </div>
            <div class="event-detail">
                <strong>Location:</strong>
                <span>${event.location}</span>
            </div>
        </div>
        <button class="rsvp-button ${buttonClass}" onclick="toggleRSVP(${event.id})">
            ${buttonText}
        </button>
    `;
    
    return card;
}

// Render events to the DOM
function renderEvents() {
    eventsContainer.innerHTML = '';
    
    const filteredEvents = getFilteredEvents();
    
    if (filteredEvents.length === 0) {
        eventsContainer.innerHTML = '<div class="no-events">No events found for this location.</div>';
        return;
    }
    
    filteredEvents.forEach(event => {
        const card = createEventCard(event);
        eventsContainer.appendChild(card);
    });
}

// Start the app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
