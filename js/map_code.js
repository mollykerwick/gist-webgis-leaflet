// Loads AZGeo ADOT and BLM data

// ============== Initialize Map ===============

// Create Leaflet map
const map = L.map('map').setView([34.125902, -111.681571], 4.7);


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


// ============ Create Layer Groups ==============

const lineLayer = L.layerGroup().addTo(map);
const polygonLayer = L.layerGroup().addTo(map);
const pointLayer = L.layerGroup().addTo(map);

// toggle layers UI
L.control.layers(null, {
    'Highways': lineLayer,
    'Urbanized Areas': polygonLayer,
    'Traffic Incidents': pointLayer
}).addTo(map);

// ================ Load Line Data ======================

fetch('data/ADOT_NationalHighwaySystem_2023_-1275475527542253083.geojson')
.then(res => res.json())
.then(data => {L.geoJSON(data, {

    // Style lines
    style: function(feature) {
        return {
            color: '#1b9e77',
            weight: 3
        };
    },
}).addTo(lineLayer);
})
.catch(err => console.error('Error loading cycleways:', err));

// ================ Load Polygon Data ===================

fetch('data/UZA_2023_gdb.geojson')
.then(res => res.json())
.then(data => {

    // Add polygon and immediately fit display to bounds
    map.fitBounds(
        L.geoJSON(data, {
            style: function() {
                return {
                    color: '#7570b3',
                    weight: 3,
                    fill: true,
                    fillOpacity: 0.2
                };
            }
        })
        .addTo(polygonLayer)
        .getBounds()
    );
})
.catch(err => console.error('Error loading boundary:', err));

// ============== Load Point Data =================
fetch('data/ADOT_Traffic_Events.geojson')
.then(res => res.json())
.then(data => {L.geoJSON(data, {
    
    // Style points as circle markers
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 5,
            fillColor: '#d95f02',
            color: '#ffffff',
            weight: 1,
            fillOpacity: 0.9
        });
    },

    // Add popups
    onEachFeature: function(features, layer) {
        const name = features.properties.Severity || 'Severity Unknown';
        layer.bindPopup(`<strong>${name}</strong>`);
    }
}).addTo(pointLayer);
})
.catch(err => console.error('Error loading traffic incidents', err));

polygonLayer.bringToBack();
lineLayer.bringToBack();
pointLayer.bringToFront();
