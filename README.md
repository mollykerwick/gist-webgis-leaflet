# [Project Title]

**Student:** Molly Kerwick

**Course:** GIST 604B – Open Source GIS

**Module:** [MODULE NUMBER AND NAME]

**University of Arizona**

## Project Description
[2–3 sentences describing what this project is about and what you built or analyzed.]

## Tools and Technologies
- [Tool 1, e.g. QGIS, PostGIS, GeoPandas, Leaflet]
- [Tool 2]
- [Tool 3]

## What I Did
[3–5 bullet points summarizing the key tasks completed in this assignment.]

## How to View / Run
[Instructions for viewing the project. For example:
- Link to live GitHub Pages site (if applicable)
- How to run a Python script
- How to open the map]

## Repository Structure
[Brief description of folders and key files]




# GIST 604B – WebGIS & Full-Stack Orchestration
Repository for building an interactive web mapping application using HTML, CSS, JavaScript, and Leaflet.

## Data

 - Traffic event point data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/bbbc856916104f7fb20cae59638c8bf0/about
 - Highway line data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/71f2e061d9b54a8aaac5470df878f28c/about
 - Urbanized census area data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/c3205f801793477194c207e70753e69b/about
 - [RETIRED] BLM Travel Plans polygon data: https://azgeo-data-hub-agic.hub.arcgis.com/datasets/1e81763db5484d5bb656ac8ffef8c006/explore?layer=1&location=34.182050%2C-111.971750%2C7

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
