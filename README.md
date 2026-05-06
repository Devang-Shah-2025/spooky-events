# From the Other Side

From the Other Side is a small Node.js project for collecting and browsing paranormal sighting stories. It serves a simple static front end, stores sightings in a JSON file, and streams rotating spooky news updates over Server-Sent Events.

## Features

- Browse the home page, sightings page, and upload form from the `public/` folder
- Fetch stored sightings from a JSON data file
- Submit new sightings through a POST API
- Sanitize submitted text with `sanitize-html`
- Stream live news headlines from an SSE endpoint

## Tech Stack

- Node.js
- Native `http` module
- File-based storage with `data/data.json`
- `sanitize-html` for input sanitizing

## Requirements

- Node.js 18 or newer
- npm

## Setup

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The app runs on `http://localhost:8000`.

## Available Pages

- `/` - Home page
- `/sightings.html` - Browse sightings
- `/upload-sighting.html` - Submit a new sighting
- `/news.html` - Live spooky news feed

## API Routes

- `GET /api` - Returns all stored sightings as JSON
- `POST /api` - Adds a new sighting
- `GET /api/news` - Streams rotating spooky news stories

### POST `/api`

Send a JSON body with these fields:

```json
{
  "location": "Edinburgh, UK",
  "timeStamp": "20 March 2024 at 11:30",
  "title": "The Pianist's Lament",
  "text": "A ghostly figure appeared in the theater."
}
```

## Project Structure

```text
spooky events/
  server.js
  package.json
  data/
    data.json
    stories.js
  events/
    sightingEvents.js
  handlers/
    routeHandlers.js
  public/
    index.html
    index.css
    index.js
    sightings.html
    news.html
    news.js
    upload-sighting.html
    upload-sighting.js
  utils/
    addNewSighting.js
    createAlert.js
    getContentType.js
    getData.js
    parseJSONBody.js
    sanitizeinput.js
    sendResponse.js
    serveStatic.js
```

## Notes

- Sightings are saved directly into `data/data.json`.
- The news endpoint keeps the connection open, so it should be used from a browser `EventSource` client.
- If you change file names or folder names, update the relative imports in `server.js` and `handlers/routeHandlers.js`.