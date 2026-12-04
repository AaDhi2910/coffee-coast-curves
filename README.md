# Road Journals

A lightweight, static collection of road trips by Aadhi. The homepage has its own archive theme, and every trip keeps an independent visual theme under its own folder.

## Project structure

- `index.html` — Road Journals homepage and trip-card index
- `assets/css/home.css` — homepage-only theme
- `assets/data/trips.js` — shared trip data registry
- `assets/js/app.js` — shared trip rendering and planning tools
- `trips/<trip-slug>/index.html` — individual trip page
- `trips/<trip-slug>/theme.css` — trip-owned visual theme

The site uses only HTML, CSS and JavaScript. There is no framework or build step.

## Run locally

```sh
npm install
python3 -m http.server 8000
```

- Homepage: `http://localhost:8000/`
- Current trip: `http://localhost:8000/trips/coffee-coast-curves/`

Serve the repository root so trip pages can reach shared assets with relative paths.

## Themes

- The homepage theme lives only in `assets/css/home.css`.
- Each trip owns `trips/<trip-slug>/theme.css`.
- Shared behavior and data stay in `assets/js/app.js` and `assets/data/trips.js`.

This means future trips can look completely different without changing the homepage or other journals.

## Add a trip

1. Create `trips/<trip-slug>/`.
2. Add `index.html` and a local `theme.css`.
3. Point the trip page stylesheet to `theme.css`.
4. Load shared scripts as `../../assets/data/trips.js` and `../../assets/js/app.js`.
5. Add itinerary data to `assets/data/trips.js` and register it in `TRIPS`.
6. Add a homepage card in `index.html` with a status pill such as `In progress` or `Coming soon`.

Keep booking IDs unique. Browser storage is scoped by trip ID, and planning data stays on the visitor’s device.

## Formatting

```sh
npm run format
npm run format:check
```

## GitHub Pages

Publish from the repository root.

- Homepage: https://aadhi2910.github.io/road-journals/
- Current trip: https://aadhi2910.github.io/road-journals/trips/coffee-coast-curves/
