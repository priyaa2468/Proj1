const API =
    "http://localhost:5000/events/create-event";

async function publishEvent() {

    const title =
        document.getElementById("title").value;

    const college =
        document.getElementById("college").value;

    const location =
        document.getElementById("location").value;

    const event_date =
        document.getElementById("event_date").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    const response = await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            title,
            description,
            college,
            location,
            category,
            event_date

        })

    });

    const data = await response.json();

    alert(data.message);

    showRecentEvent(
        title,
        description,
        college,
        location
    );

}

function showRecentEvent(
    title,
    description,
    college,
    location
) {

    const recent =
        document.getElementById("recentEvents");

    recent.innerHTML = `

        <div class="event-card">

            <h3>${title}</h3>

            <p>${description}</p>

            <p>🏫 ${college}</p>

            <p>📍 ${location}</p>

        </div>

    `;
}

function logout() {

    window.location.href = "index.html";

}