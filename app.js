const events = [
  {
    id: 1,
    title: "Sunset Yoga in the Park",
    date: "2026-02-03",
    location: "Seattle",
  },
  {
    id: 2,
    title: "Indie Film Screening",
    date: "2026-02-05",
    location: "Portland",
  },
  {
    id: 3,
    title: "Coffee Roasting Workshop",
    date: "2026-02-08",
    location: "Seattle",
  },
  {
    id: 4,
    title: "Tech Meetup: Frontend Futures",
    date: "2026-02-10",
    location: "San Francisco",
  },
  {
    id: 5,
    title: "Live Jazz Night",
    date: "2026-02-12",
    location: "Portland",
  },
  {
    id: 6,
    title: "Gallery Opening: Modern Forms",
    date: "2026-02-15",
    location: "San Francisco",
  },
];

const state = {
  filter: "All locations",
  going: new Set(),
};

const eventList = document.querySelector(".event-list");
const locationSelect = document.getElementById("locationFilter");
const template = document.getElementById("eventCardTemplate");

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function buildLocationOptions() {
  const locations = Array.from(new Set(events.map((e) => e.location))).sort();
  const options = ["All locations", ...locations];

  options.forEach((loc) => {
    const option = document.createElement("option");
    option.value = loc;
    option.textContent = loc;
    locationSelect.append(option);
  });
}

function renderEvents() {
  eventList.innerHTML = "";
  const filtered = events.filter((event) => {
    if (state.filter === "All locations") return true;
    return event.location === state.filter;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No events match this location.";
    eventList.append(empty);
    return;
  }

  filtered.forEach((event) => {
    const clone = template.content.cloneNode(true);
    const card = clone.querySelector(".event-card");
    card.querySelector(".event-date").textContent = formatDate(event.date);
    card.querySelector(".event-title").textContent = event.title;
    card.querySelector(".event-location").textContent = event.location;

    const button = card.querySelector(".rsvp-btn");
    updateButton(button, event.id);
    button.addEventListener("click", () => {
      toggleRsvp(event.id);
      updateButton(button, event.id);
    });

    eventList.append(clone);
  });
}

function updateButton(button, eventId) {
  const isGoing = state.going.has(eventId);
  button.textContent = isGoing ? "Going" : "RSVP";
  button.classList.toggle("going", isGoing);
}

function toggleRsvp(eventId) {
  if (state.going.has(eventId)) {
    state.going.delete(eventId);
  } else {
    state.going.add(eventId);
  }
}

locationSelect.addEventListener("change", (e) => {
  state.filter = e.target.value;
  renderEvents();
});

buildLocationOptions();
renderEvents();
