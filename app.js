// API Configuration
const apiKey = "at_I17kas8BVNQzydSNvKo2bIxVGDqXK";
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

        // Stops early if the API response has no location object
        if (!data.location) {
            console.warn("No location data found in response:", data);
            return;
        }

        // Update text fields with fallback values if a field is missing
        ipOutput.textContent = data.ip || "-";
        locationOutput.textContent = `${data.location.city || "-"}, ${data.location.region || "-"}`;
        timezoneOutput.textContent = `UTC ${data.location.timezone}`;
        ispOutput.textContent = data.isp || "-";

        // Update the Leaflet map and pin using coordinates from Geo.ipify
        updateMap(data.location.lat, data.location.lng);
    } catch (error) {
        console.error("Failed to fetch IP data:", error);
    }
}

// Initial Fetch
// fetchIpData(initialUrl);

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

        marker = L.marker([lat, lng], { icon: customIcon }).addTo(map); // <--- Custom map icon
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

    fetchIpData(buildSearchUrl(query));
})

// IP or Domain Lookup
// Choose "ipAddress" for numbers/dots or "domain" for domain names
function buildSearchUrl(query) {
    const withoutDots = query.replaceAll(".", ""); //Removes all dots on "ipAddress" and "domain"
    const looksLikeIp = withoutDots.length > 0 && !Number.isNaN(Number(withoutDots)); // <---- Check that there is one character left and that it converts to a real number
    const paramName = looksLikeIp ? "ipAddress" : "domain"; // <--- Check "ipAddress" for IP-like inputs or "domain" for everything else

    // Return the full API URL with API key, chosen parameter name, and encoded query
    return `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&${paramName}=${encodeURIComponent(query)}`;
}

// Custom Map Marker
const customIcon = L.icon ({
    iconUrl: "./images/icon-location.svg",
    iconSize: [46, 56], // Width and height of the icon in pixels
    iconAnchor: [23, 56] // Bottom-center point of the pin that sits on the exact coordinates
})
