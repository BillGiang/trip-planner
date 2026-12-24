# Trip Planner

A phone-first trip planner that keeps a whole trip on one clear page. It works offline, installs to the home screen on iPhone and Android, and syncs between phones with a 6-digit code instead of an account.

**[Open the app](https://billgiang.github.io/trip-planner/)**

| Day map | Timeline | Place page | Planner |
|---|---|---|---|
| ![Day route on a map](docs/map.webp) | ![Illustrated timeline](docs/timeline.webp) | ![Place page with photo](docs/place.webp) | ![Day planner](docs/planner.webp) |

*Screenshots show a sample trip.*

## Features

- **Day view:** route map, to-scale timeline, travel times and estimated costs
- **AI day planner:** pick a mood, get an evening plan, edit it, then save. A built-in place list takes over if the AI cannot be reached
- **Sync without accounts:** edits from both phones merge item by item
- **Light and dark mode:** follows the phone, or switch it with one tap
- **Where am I:** live position with distance and direction to the next stop and hotel, over a stored city map that works with no signal
- **Offline:** plans, photos and map areas already viewed stay available
- **Made for getting around in China:** opens Amap directions, copies the Chinese destination for Didi, and shows a large "take me here" card for drivers

## How it works

- Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages
- A service worker caches the app and handles updates
- The Web Crypto API encrypts each trip on the device (PBKDF2 and AES-GCM) before it is stored on two public text stores, so one being down does not lock anyone out
- Leaflet and OpenStreetMap for maps, OSRM for routes, Photon for place search, Pollinations for the AI planner

**Security note:** a 6-digit code is convenient, not strong protection. Anyone who has or guesses the code can see and edit that trip, so do not store passport numbers, passwords or payment details.

## Run it locally

```sh
git clone https://github.com/BillGiang/trip-planner.git
cd trip-planner
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

[Leaflet](https://leafletjs.com) (BSD-2-Clause), [Lucide](https://lucide.dev) icons (ISC), map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Photos are from Wikimedia Commons under their own licences, with authors and links listed in [`photos.js`](photos.js) and shown in the app.
