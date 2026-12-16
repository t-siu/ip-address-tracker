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
// This sends a request to Geolocation.ipify, parses the JSON Response, and updates each text element on the page
async function fetchIPData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();


    } catch (error) {
        
    }
}