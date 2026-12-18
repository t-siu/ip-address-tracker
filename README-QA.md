# Tools & Technologies Used
* HTML5
* Tailwind CSS (v4)
* Vanilla JavaScript (app.js)
* Leaflet - Interactive mapping library
* IP Geolocation API (e.g, IPify) - Live source for IP address, location, timezone, ISP data, and map coordinates
* VS Code + Live Server - Local editing and browser preview workflow

# Reflection:
How did pausing live API fetches while refining your layout and skipping custom input validation affect the way you built and tested this project?

* Pausing live API fetches let me focus on getting the layout, layering, and small HTML details right without running into 403 errors every time Live Server reloaded. After creating a new account for a fresh API key with 1,000 available requests, I was able to return to testing live lookups cleanly. Skipping custom input validation also kept the project simpler while I got the core structure working. Overall, it taught me to build and test the visual parts first, then save live data and extra edge-case features for the final step.