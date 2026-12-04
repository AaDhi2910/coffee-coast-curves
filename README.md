# Road Journals

A lightweight, static collection of road trips by Aadhi. The generic homepage indexes individual trip journals, while each trip has its own shareable URL and can use the shared interactive planner.

## Project structure

- `index.html` — the Road Journals homepage and trip-card index
- `trips/<trip-slug>/index.html` — an individual trip journal
- `assets/css/home.css` — homepage presentation
- `assets/css/styles.css` — shared trip-journal presentation
- `assets/data/trips.js` — trip data, itineraries, maps, checklists and share text
- `assets/js/app.js` — trip rendering and locally persisted planning tools

The site uses only HTML, CSS and JavaScript. There is no framework or build step.

## Run locally

Install the formatting dependency, then serve the repository root:

```sh
npm install
python3 -m http.server 8000
```

Open the homepage at `http://localhost:8000/`. To test the current journal directly, visit:

`http://localhost:8000/trips/coffee-coast-curves/`

Serving the root is important because trip pages load shared assets through root-relative directory traversal.

## Add a trip

1. Create `trips/<trip-slug>/index.html`, using an existing trip page as the structural starting point.
2. Reference shared files from that folder as `../../assets/css/styles.css`, `../../assets/data/trips.js` and `../../assets/js/app.js`.
3. Add the itinerary and supporting data to `assets/data/trips.js`.
4. Register a normalized trip object in `TRIPS` and set `CURRENT_TRIP_ID` as needed by the page.
5. Add a card to the trip index in the root `index.html`, linking to `trips/<trip-slug>/`.

Keep booking IDs unique. Browser storage is scoped by trip ID, and all planning data remains on the visitor’s device. Existing map views use Google Maps embed URLs in the trip data.

## Formatting

Format every supported project file and verify formatting with:

```sh
npm run format
npm run format:check
```

## GitHub Pages

Configure GitHub Pages to publish from the repository root. The anticipated project URL is:

https://aadhi2910.github.io/road-journals/
