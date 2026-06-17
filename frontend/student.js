const API = "http://localhost:5000/events";

async function searchEvents() {

    const college =
        document.getElementById("college").value;

    const location =
        document.getElementById("location").value;

    const response = await fetch(
        `${API}?college=${college}&location=${location}`
    );

    const data = await response.json();

    displayEvents(data);

}

function displayEvents(events) {

    const cards =
        document.getElementById("cards");

    const count =
        document.getElementById("count");

    cards.innerHTML = "";

    count.innerHTML =
        `${events.length} EVENTS FOUND`;

    if (events.length === 0) {

        cards.innerHTML = `
            <div class="no-data">
                No Relevant Data Found
            </div>
        `;

        return;
    }

    events.forEach(event => {

        cards.innerHTML += `

            <div class="card">

                <div class="top">

                    <span class="badge">
                        ${event.category}
                    </span>

                    <span class="date">
                        📅 ${event.event_date}
                    </span>

                </div>

                <h2>${event.title}</h2>

                <p class="desc">
                    ${event.description}
                </p>

                <div class="info">

                    <p>
                        🏫 ${event.college}
                    </p>

                    <p>
                        📍 ${event.location}
                    </p>

                </div>

                <button class="register-btn">
                    Register Now →
                </button>

            </div>

        `;
    });

}

function logout() {

    window.location.href = "index.html";

}
