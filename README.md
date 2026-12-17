# Explore London — City Guide Website

An editorial London city guide web application rebuilt using **only HTML, CSS, and Vanilla JavaScript (DOM Manipulation)**.

## Project Folder Structure

```text
d:\assigmnet\
├── pages/
│   ├── index.html          # Home page (hero, 3-step strip, featured places, split feature, CTA)
│   ├── attractions.html    # Explore page with live DOM search & category filtering
│   ├── favourites.html     # My Places shortlist persisted in browser localStorage
│   ├── about.html          # About London editorial page with interactive DOM topic tabs
│   ├── contact.html        # Enquiry page with client-side DOM form validation
│   └── credits.html        # Photo credits page
├── css/
│   └── style.css           # Editorial layout, typography, responsive grid, modal & components
├── js/
│   └── script.js           # Pure DOM manipulation, filtering, modal, tabs & localStorage state
├── media/                  # Local photographs for hero and attraction cards
└── README.md               # Project documentation
```

## Key Features (DOM Manipulation)

- **Dynamic Header & Footer:** Built and injected via DOM APIs (`document.createElement`, `createElementNS`, `replaceChildren`) with an active-page indicator, responsive mobile toggle, and live saved-places badge count.
- **Featured & Full Attractions Grid:** Cards are rendered dynamically from a structured JavaScript array with heart save/unsave buttons and toast notifications.
- **Live Search & Category Filter (`attractions.html`):** Instant filtering by attraction name, category, borough, or summary text, plus live result counts and empty-state recovery.
- **Attraction Details Modal:** Clicking **View details** builds/updates an accessible modal dialog showing extended descriptions, nearest Tube station, opening hours, admission info, and official website link.
- **Saved Shortlist (`favourites.html`):** Persists favourite places in `localStorage` across page reloads and updates the DOM immediately when places are added, removed, or cleared.
- **Interactive About Tabs (`about.html`) & Form Validation (`contact.html`):** DOM-driven tab switching and inline form validation with live feedback messages.

## Running Locally

Open `index.html` directly in any modern web browser, or serve the folder using a static file server (e.g. VS Code Live Server or `python -m http.server`).
