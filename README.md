# Coffee, Coast & Curves

A warm, editorial road journal and practical trip planner for an eight-day motorcycle route from Chennai through Karnataka’s coffee country, coast and Western Ghats.

## Project structure

- `index.html` — semantic page structure and content shell
- `assets/css/styles.css` — responsive editorial layout, print styles and accessibility preferences
- `assets/data/trips.js` — itinerary, map embeds, checklist items and shareable trip brief
- `assets/js/app.js` — itinerary rendering, maps and locally persisted planning tools

The project is static HTML, CSS and JavaScript. It has no framework, package installation or build step.

## Run locally

Open `index.html` directly, or serve the folder with any static server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing

Update trip content in `assets/data/trips.js`. Keep each day’s booking IDs unique because saved booking details use those IDs. Map views use the existing Google Maps embed URLs in `MAP_EMBEDS`.

Edit structure in `index.html`, presentation in `assets/css/styles.css`, and interaction behavior in `assets/js/app.js`. Booking details, calculator values and checklist progress are stored only in the visitor’s browser under:

- `ccc_bookings`
- `ccc_calc`
- `ccc_checks`

No personal planning data is sent to a server.

## Adding another trip

Trips are registered in the `TRIPS` array at the bottom of `assets/data/trips.js`. Each trip keeps its metadata, metrics, budget defaults, bikes, itinerary days, maps, checklist and share text together.

To add a trip:

1. Add its itinerary and supporting data in `assets/data/trips.js`.
2. Add a new normalized object to `TRIPS`.
3. Set `CURRENT_TRIP_ID` to the new trip’s unique `id`.

`assets/js/app.js` reads only `currentTrip`, so maps, day cards, calculations, checklist and sharing do not need trip-specific code. Browser storage is automatically scoped by trip ID while the original trip keeps its existing storage keys.

## Deployment

Deploy the root files and `assets/` directory to any static host. For GitHub Pages, push the repository to GitHub and configure Pages to publish from the repository root. Changes become available after the host finishes its static deployment.

Live site: https://aadhi2910.github.io/coffee-coast-curves/
