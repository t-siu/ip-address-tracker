// API Configuration
const apiKey = "at_YkkmjAq3S0h8nXDJTf7SzdAKlRHht";
const initialUrl = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}`;

// DOM Output References
// Grab the HTML Elements where lookup results will appear
const ipOutput = document.getElementById("ip-output");
const locationOutput = document.getElementById("location-output");
const timezoneOutput = document.getElementById("timezone-output");
const ispOutput = document.getElementById("isp-output");

// Fetch & Display IP Data
// This sends a request to Geo.ipify, parses the JSON Response, and updates each text element on the page
async function fetchIpData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        // Update text fields with fallback values if a field is missing
        ipOutput.textContent = data.ip || "-";
        locationOutput.textContent = `${data.location.city}, ${data.location.region}`;
        timezoneOutput.textContent = `UTC ${data.location.timezone}`;
        ispOutput.textContent = data.isp || "-";

        // Update the Leaflet map and pin using coordinates from Geo.ipify
        updateMap(data.location.lat, data.location.lng);
    } catch (error) {
        console.error("Failed to fetch IP data:", error);
    }
}

// Initial Fetch
fetchIpData(initialUrl);

// Leaflet Map Setup
let map;
let marker;

function updateMap(lat, lng) {
    if (typeof lat !== "number" || typeof lng !== "number") return;

    if (!map) {
        map = L.map("map").setView([lat, lng], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        marker = L.marker([lat, lng]).addTo(map);
    } else {
        map.setView([lat, lng], 13);
        marker.setLatLng([lat, lng]);
    }
}

// Search Form Lookup
const searchForm = document.getElementById("search-form");
const ipInput = document.getElementById("ip-input");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stops the browser from reloading the page on form submit, keeping your current map and script state intact

    const query = ipInput.value.trim(); // Reads what the user typed and removes accidental leading or trailing spaces
    if (!query) return; // Exits early if the input box is empty so you do not send a blank search

    const searchUrl = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${encodeURIComponent(query)}`; //encodeURIComponent(query) <---- Safely formats characters in the search value for a URL query string
    fetchIpData(searchUrl);
})