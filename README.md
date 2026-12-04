
# 🏍️ Road Journals

**A personal collection of road trips, routes, memories and travel plans by Aadhi.**

Road Journals is a lightweight, static website documenting motorcycle road trips and travel adventures. Each journey gets its own dedicated journal, complete with an independent visual theme, itinerary, planning tools and trip-specific details.

The homepage acts as a central archive, bringing all journeys together while allowing every trip to have its own identity.

🌐 **Live Website:** https://aadhi2910.github.io/road-journals/

---

## ✨ Project Highlights

- **Independent trip themes** – Every trip has its own visual identity and stylesheet.
- **Centralized trip registry** – Shared trip data and metadata are maintained in one place.
- **Interactive planning tools** – Shared JavaScript handles trip rendering and planning functionality.
- **Local-first storage** – Planning data stays in the visitor's browser.
- **Lightweight architecture** – Built with vanilla HTML, CSS and JavaScript.
- **GitHub Pages ready** – No backend, framework or build pipeline required.

## 📁 Project Structure

```text
road-journals/
│
├── index.html                  # Homepage and trip archive
│
├── assets/
│   ├── css/
│   │   └── home.css            # Homepage-specific theme
│   │
│   ├── data/
│   │   └── trips.js            # Shared trip data and registry
│   │
│   └── js/
│       └── app.js              # Shared rendering and planning logic
│
├── trips/
│   └── coffee-coast-curves/
│       ├── index.html          # Trip journal page
│       └── theme.css           # Trip-specific visual theme
│
└── README.md
```

## 🏗️ Architecture & Responsibilities

| Component | Responsibility |
|---|---|
| `index.html` | Homepage, trip archive and navigation |
| `home.css` | Homepage-only styling |
| `trips.js` | Trip metadata, itinerary data and registry |
| `app.js` | Shared rendering and planning functionality |
| `trips/<slug>/index.html` | Individual trip page |
| `trips/<slug>/theme.css` | Independent trip styling |

**Design principle:** Keep presentation independent and functionality shared.

The homepage should never depend on an individual trip's theme, and updating one trip should not affect another.

## 🚀 Getting Started

### Prerequisites

- Git
- Python 3
- Node.js and npm (for formatting scripts)

### Run locally

Clone the repository:

```bash
git clone https://github.com/aadhi2910/road-journals.git
cd road-journals
```

Install project dependencies:

```bash
npm install
```

Start a local HTTP server:

```bash
python3 -m http.server 8000
```

Open the website:

| Page | URL |
|---|---|
| Homepage | http://localhost:8000/ |
| Coffee, Coast & Curves | http://localhost:8000/trips/coffee-coast-curves/ |

**Important:** Always serve the repository root. Individual trip pages load shared assets using relative paths, so opening HTML files directly with `file://` may not work correctly.

## 🗺️ Adding a New Trip

Each trip is designed to be an independent journal. Adding a new journey should not require modifying existing trip themes or shared rendering logic.

### 1. Create a trip directory

Choose a unique, URL-friendly slug.

```text
trips/
└── your-trip-slug/
    ├── index.html
    └── theme.css
```

### 2. Create the trip page

Add the HTML structure and reference the trip's own stylesheet.

Load the shared JavaScript files:

```html
<link rel="stylesheet" href="theme.css">

<script src="../../assets/data/trips.js"></script>
<script src="../../assets/js/app.js"></script>
```

### 3. Add trip data

Add the itinerary and relevant trip information to:

```text
assets/data/trips.js
```

Register the new trip in the `TRIPS` registry.

### 4. Add a homepage card

Add a corresponding trip card to the root `index.html`.

Use an appropriate status:

- **In progress** – A trip currently being planned or documented.
- **Coming soon** – A future journey that has not started yet.
- **Completed** – A finished journey ready to revisit.

### 5. Verify the trip

Before publishing, check:

- [ ] The trip page loads correctly.
- [ ] Its independent theme is applied.
- [ ] Shared scripts and assets load successfully.
- [ ] Itinerary and planning tools work.
- [ ] Booking IDs are unique.
- [ ] Browser storage uses the correct trip ID.
- [ ] The homepage card links to the correct destination.

## 💾 Data & Browser Storage

Road Journals follows a local-first approach.

- Planning data is stored in the visitor's browser.
- Each trip has its own storage scope using its trip ID.
- Data is not synchronized between devices.
- Clearing browser storage may remove saved planning information.
- Booking IDs must remain unique to avoid conflicts.

No backend or external database is required.

## 🎨 Theme Guidelines

The project intentionally separates the homepage design from individual trip designs.

| Theme | Location | Scope |
|---|---|---|
| Homepage | `assets/css/home.css` | Entire trip archive |
| Individual trips | `trips/<slug>/theme.css` | Specific trip only |

When introducing a new trip:

1. Create a dedicated `theme.css`.
2. Keep trip-specific styles inside that file.
3. Avoid modifying `home.css` for trip-level changes.
4. Keep shared functionality inside `app.js`.
5. Keep trip information inside `trips.js`.

This allows every journal to evolve independently without introducing unnecessary dependencies.

## 🧹 Code Formatting

The project uses automated formatting to maintain consistent code style.

Format the project:

```bash
npm run format
```

Check formatting without modifying files:

```bash
npm run format:check
```

## 🌐 Deployment – GitHub Pages

The website is hosted using GitHub Pages.

### Deployment configuration

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/ (root)`

No build command or deployment pipeline is required.

### Live URLs

| Destination | URL |
|---|---|
| Road Journals | https://aadhi2910.github.io/road-journals/ |
| Coffee, Coast & Curves | https://aadhi2910.github.io/road-journals/trips/coffee-coast-curves/ |

New trips become accessible through GitHub Pages once their files are committed and pushed.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Themes and responsive layouts |
| JavaScript | Rendering and interactive functionality |
| Browser Storage | Local planning data |
| GitHub Pages | Static website hosting |

**No frameworks. No backend. No build step. Just HTML, CSS and JavaScript.**

---

*Built to document the roads travelled, the journeys planned and the memories collected along the way.* 🏍️
