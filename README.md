# Ikasi Euskara - Aditz trinkoak

Interactive application to study and practice Basque aditz trinkoak (simple verb forms), organized by NOR and NORK in present and past tense (orainaldia and lehenaldia).

Now with multilingual support (Euskara and Spanish). Euskara is the default language and can be changed with the selector in the top bar.

## Content
Includes the following tables:
- NOR - Orainaldia (Present tense)
- NOR - Lehenaldia (Past tense)
- NORK - Orainaldia (Present tense) (Ukan, Eduki, Jakin / Ekarri, Eraman)
- NORK - Lehenaldia (Past tense) (Ukan, Eduki, Jakin / Ekarri, Eraman)

In NOR, each verb is shown with a single column (no singular/plural distinction).
In NORK, each verb is shown with two columns (Singular and Plural).
All tables have rows per pronoun (izenordainak).

## Modes
- Study / Ikastea: shows the solutions directly.
- Practice / Ariketa: empty inputs to fill in. "Show solutions / Erantzunak erakutsi" can be activated as help.

## Internationalization
Text strings are in `src/i18n/eu.json` and `src/i18n/es.json`. To add new languages, create another JSON file and extend `messages` in `src/i18n/index.js`.
The selected language is automatically saved to `localStorage` (key `locale`) and restored on reload.

## Theme (Light / Dark)
Theme selector in the top bar (dark by default). The preference is saved to `localStorage` with key `theme` and can force light mode even if the system is in dark mode.

## Data Structure
Data is in `src/data/verbTables.js` with `titleKey` keys for translating titles. For NOR, `expandNorData` is used to normalize forms to `{ singular, plural }` objects.

## Requirements
- Node >= 20 (according to `package.json`).

## Installation and Running
```sh
npm install
npm run dev
```
Open the URL indicated by Vite (default http://localhost:5173/).

**Access from other devices on the local network:**
The server is configured to accept connections from any device on your local network. 
When you start the server with `npm run dev`, Vite will display multiple URLs:
- `http://localhost:5173/` - To access from the same computer
- `http://192.168.x.x:5173/` - To access from other devices on your local network

Copy the URL with your local IP and use it on any device connected to the same network.

## Production Build
```sh
npm run build
npm run preview
```

## Docker Deployment

Build and run the application using Docker:

```sh
# Build the Docker image
docker build -t euskera-app .

# Run the container
docker run -d -p 5173:5173 --name euskera euskera-app
```

The application will be available at `http://localhost:5173`.

To stop and remove the container:
```sh
docker stop euskera
docker rm euskera
```

### Docker Compose (optional)

Create a `docker-compose.yml` file:
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "5173:5173"
    restart: unless-stopped
```

Then run:
```sh
docker-compose up -d
```

## Suggested Next Steps
- Add PDF export/printing of tables.
- Add random mode (only some empty cells).
- Save progress to localStorage.
- Include more tenses (geroaldia, subjuntiboa, etc.).
- Add more languages.

## License
Verb data provided by the user. Code free for educational use.
