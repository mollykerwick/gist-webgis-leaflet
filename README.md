# Arizona 2023 Traffic Incidents Web Map

## Project Description

This is an interactive web map of traffic incidents in Arizona in 2023 deployed using Github Pages. It includes census defined urbanized areas as polygons, and ADOT highways as line data. Traffic incidents are stored as point data and are labeled with their severity. The map is built in `map_code.js` using Leaflet, and the base map is from OpenStreetMap.

## Tools and Technologies

- JavaScript/CSS/HTML
- [Leaflet](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/about)

## How to View / Run

- The map is hosted using Github Pages and can be found [here](https://mollykerwick.github.io/gist-webgis-leaflet/). If the point data do not render as the top layer, use the layer tool in the top right corner of the map to toggle off and on "Traffic Incidents". This will make the point layer load on top.

## Data

All data are free to download from the AZGeo Arizona geospatial data collective platform.

 - Traffic event point data: [ADOT Traffic Events](https://azgeo-data-hub-agic.hub.arcgis.com/datasets/bbbc856916104f7fb20cae59638c8bf0/about)
 - Highway line data: [ADOT 2023 National Highway System (NHS)](https://azgeo-data-hub-agic.hub.arcgis.com/datasets/71f2e061d9b54a8aaac5470df878f28c/about)
 - Urbanized census polygon data: [Arizona Urbanized Areas, Adjusted, 2023](https://azgeo-data-hub-agic.hub.arcgis.com/datasets/c3205f801793477194c207e70753e69b/about)

## Repository Structure

    .
    ├── data/
    │   ├── your_point_layer.geojson
    │   ├── your_line_layer.geojson
    │   └── your_polygon_layer.geojson
    ├── js/
    │   └── your_js_file.js
    ├── css/
    │   └── your_css_file.css
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── .gitignore
    └── README.md

## Notes

- GeoJSON datasets are in WGS84 (EPSG:4326) and are located in the `data/` folder.
- Project layout from the University of Arizona, GIST 604B – Open Source GIS
