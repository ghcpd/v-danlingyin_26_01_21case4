# Event Discovery

A frontend application for discovering and RSVPing to events.

## Features

- **Event List**: View events with title, date, and location
- **Location Filter**: Filter events by location (updates immediately)
- **RSVP Button**: Toggle between "RSVP" and "Going" for each event

## Tech Stack

- React 18
- Vite (build tool)
- CSS (styling)

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
   ```bash
   cd event-discovery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5173`

## Project Structure

```
event-discovery/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Main app component
    ├── index.css         # Global styles
    ├── components/
    │   ├── EventCard.jsx     # Individual event card
    │   ├── EventList.jsx     # List of events
    │   └── LocationFilter.jsx # Location filter dropdown
    └── data/
        └── events.js     # Mock event data
```

## Usage

1. **Browse Events**: All events are displayed on the main page
2. **Filter by Location**: Use the dropdown to filter events by location
3. **RSVP to Events**: Click the RSVP button to mark yourself as "Going"
   - Click again to toggle back to "RSVP"

## Notes

- No authentication required
- Data is not persisted (resets on page refresh)
- Uses mock data for events
