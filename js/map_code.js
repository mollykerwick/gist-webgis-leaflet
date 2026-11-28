// Loads AZGeo ADOT and BLM data

// ============== Initialize Map ===============

// Create Leaflet map
const map = L.map('map').setView([31.2226, -110.97], 20);


// ============== Add a Basemap ===============

// Add basemap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributers'
}).addTo(map);

// ========= Add & customize controls ==========

// Zoom controls
map.zoomControl.setPosition('topright');

// Scale bar
L.control.scale().addTo(map);


// ========== Create Layer Groups ==============

const lineLayer = L.layerGroup().addTo(map);
const pointLayer = L.layerGroup().addTo(map);
const polygonLayer = L.layerGroup().addTo(map);
