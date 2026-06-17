const API_URL = "http://localhost:5000/events";

async function loadEvents() {

    const response = await fetch(API_URL);

    const data = await response.json();

    displayEvents(data);
}

async function searchEvents() {

    const search = document.getElementById("search").value;

    const response = await fetch(
        `${API_URL}?search=${search}`
    );

    const data = await response.json();

    displayEvents(data);
}

function displayEvents(events) {

    const container =
        document.getElementById("eventsContainer");

    container.innerHTML = "";

    events.forEach(event => {

        container.innerHTML += `
            <div class="event-card">

                <h3>${event.title}</h3>

                <p>${event.description}</p>

                <p><b>Date:</b> ${event.event_date}</p>

                <p><b>Location:</b> ${event.location}</p>

                <p><b>Category:</b> ${event.category}</p>

            </div>
        `;
    });
}