# SAE1-lunarnavigator — User Guide

## Purpose
This independent prototype introduces the lunar South Pole landing-site problem through terrain, solar illumination, and Earth-visibility concepts.

## Using the website
1. Select a candidate region from the site selector.
2. Select a UTC date and time. In this prototype, the time is displayed but does not drive an ephemeris calculation.
3. Choose Sun, Earth, or Both to show the corresponding markers.
4. Read the horizon chart: horizontal axis is azimuth; vertical axis is elevation. The sandy curve is an illustrative terrain horizon and the dashed line is the ideal 0-degree horizontal plane.
5. Review the information cards. A body above the terrain curve is geometrically unobstructed in this simplified demonstration only.
6. Open Data Sources to inspect the original NASA/JPL references.

## Important limitations
All coordinates, elevation values, and terrain curves in `static/js/app.js` are illustrative demo values. The app does not yet ingest LOLA GeoTIFFs or calculate time-dependent geometry with SPICE. It does not calculate solar-energy yield or a radio link budget. Do not use this prototype for real landing-site decisions.

## Run locally
```powershell
py -m pip install -r requirements.txt
py app.py
```
Open http://127.0.0.1:5000.

## Primary references
- NASA Space Apps Challenge 2026 — Lunar Landing Site Navigator: https://www.spaceappschallenge.org/2026/challenges/lunar-landing-site-navigator/
- NASA GSFC PGDA — High-Resolution LOLA Topography: https://pgda.gsfc.nasa.gov/products/78
- NASA GSFC PGDA — LOLA DEM files: https://pgda.gsfc.nasa.gov/data/LOLA_5mpp/
- NASA GSFC PGDA — Lunar Polar Illumination: https://pgda.gsfc.nasa.gov/products/69
- NASA/JPL NAIF — SPICE: https://naif.jpl.nasa.gov/naif/
- NASA — The Lunar South Pole Region: https://www.nasa.gov/reference/moonbase-environment/
- NASA Science — LRO instruments: https://science.nasa.gov/mission/lro/spacecraft-and-instruments/

This is an independent team prototype. Citations do not imply NASA endorsement or certification.
