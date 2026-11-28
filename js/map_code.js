// Loads AZGeo ADOT and BLM data

// ============== Initialize Map ===============

// Create Leaflet map
const map = L.map('map').setView([32.2226, -110.97], 12);

// Add basemap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributers'
}).addTo(map);