# GIST 604B – WebGIS & Full-Stack Orchestration
Repository for building an interactive web mapping application using HTML, CSS, JavaScript, and Leaflet.

## Data

 - Traffic event point data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/bbbc856916104f7fb20cae59638c8bf0/about
 - Highway line data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/71f2e061d9b54a8aaac5470df878f28c/about
 - BLM Travel Plans polygon data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/1e81763db5484d5bb656ac8ffef8c006/explore?layer=1&location=34.182050%2C-111.971750%2C7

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
- Replace the placeholder filenames in `data/`, `js/`, and `css/` with your own files.
- All GeoJSON datasets must be in WGS84 (EPSG:4326) and placed in the `data/` folder.
- Run `npm install` to install dependencies and `npm start` to launch the local development server.
- Open `http://localhost:8080` in your browser to preview your map during development.
- The final web map is published using GitHub Pages.
