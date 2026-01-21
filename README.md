# Event Discovery

A simple frontend application for discovering and RSVPing to events with location-based filtering.

## Features

- **Event List**: Browse a list of upcoming events with title, date, and location
- **Location Filter**: Filter events by location using a dropdown menu
- **RSVP Functionality**: Toggle your attendance status with a button that switches between "RSVP" and "Going"

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks or build tools required)

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Running the Application

1. **Navigate to the project directory**:
   ```
   cd c:\Users\v-danlingyin\Documents\microsoft_projects_files\bugBash\26.1\1.21\case4\Claude-Sonnet-4.5
   ```

2. **Open the application**:
   - Double-click `index.html` to open it in your default browser, OR
   - Right-click `index.html` and select "Open with" your preferred browser

3. **Use the application**:
   - Browse the list of events displayed on the page
   - Use the "Filter by Location" dropdown to filter events by location
   - Click the "RSVP" button on any event to mark yourself as "Going"
   - Click "Going" to toggle back to "RSVP"

## Project Structure

```
Claude-Sonnet-4.5/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── app.js          # JavaScript logic and mock data
└── README.md       # This file
```

## Mock Data

The application includes 10 sample events across different locations:
- New York
- San Francisco
- London
- Paris
- Boston
- Los Angeles

## Behavior Notes

- **Filter Updates**: The event list updates immediately when you change the location filter
- **RSVP Toggle**: The RSVP button changes color and text when toggled:
  - Blue "RSVP" button → Green "Going" button
- **No Persistence**: RSVP statuses are not saved and will reset when you refresh the page
- **No Authentication**: No login or user authentication is required

## Browser Compatibility

This application works in all modern browsers that support ES6 JavaScript features.
