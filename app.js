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
async function fetchIPData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        // Update text fields with fallback values if a field is missing
        ipOutput.textContent = data.ip || "-";
        locationOutput.textContent = `${data.location.city}, ${data.location.region}`;
        timezoneOutput.textContent = `UTC ${data.location.timezone}`;
        ispOutput.textContent = data.isp || "-";
    } catch (error) {
        console.error("Failed to fetch IP data:", error);
    }
}

// Initial Fetch
fetchIPData(initialUrl);