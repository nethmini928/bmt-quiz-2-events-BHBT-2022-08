
const events = [
  {
    title: "Opening Keynote: The Future of AI",
    type: "Keynote",
    date: "2025-11-20T09:00:00",
    description: "Join industry visionary Dr. Evelyn Reed as she unveils the next decade of AI innovation.",
    image: "keynote.jpg"
  },
  // Add all other events here...
];

const container = document.getElementById('events-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search');
const toggleDarkBtn = document.getElementById('toggle-dark');

// Load dark mode from localStorage
if(localStorage.getItem('darkMode') === 'true'){
    document.body.classList.add('dark-mode');
}

toggleDarkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

// Function to generate Google Calendar link
function createCalendarLink(event){
    const start = new Date(event.date).toISOString().replace(/-|:|\.\d+/g,"");
    const endDate = new Date(new Date(event.date).getTime() + 60*60*1000); // 1 hour later
    const end = endDate.toISOString().replace(/-|:|\.\d+/g,"");
    const url = https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${start}/${end}&details=${encodeURIComponent(event.description)}&sf=true&output=xml;
    return url;
}

// Function to render events
function renderEvents(eventList){
    container.innerHTML = "";
    eventList.forEach(event => {
        const card = document.createElement('div');
        card.classList.add('event-card');

        const img = document.createElement('img');
        img.src = event.image;
        img.alt = event.title;

        const title = document.createElement('h2');
        title.textContent = event.title;

        const type = document.createElement('p');
        type.textContent = ${event.type} | ${new Date(event.date).toLocaleString()};

        const desc = document.createElement('p');
        desc.textContent = event.description;

        const calendarBtn = document.createElement('a');
        calendarBtn.href = createCalendarLink(event);
        calendarBtn.target = "_blank";
        calendarBtn.classList.add('add-calendar');
        calendarBtn.textContent = "Add to Calendar";

        card.append(img, title, type, desc, calendarBtn);
        container.appendChild(card);
    });
}

// Initial render
renderEvents(events);

// Filter functionality
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const type = btn.dataset.type;
        const filtered = type === "All" ? events : events.filter(e => e.type === type);
        renderEvents(filtered);
    });
});

// Search functionality
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = events.filter(e => e.title.toLowerCase().includes(query) || e.description.toLowerCase().includes(query));
    renderEvents(filtered);
});