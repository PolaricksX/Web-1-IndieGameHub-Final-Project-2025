# Indie Game Hub

Indie Game Hub is a browser-based game discovery and collection experience. It gives players one place to browse a catalog, keep a personal library, and see a lightweight record of what they have been playing.

This project was created as a final project for a web development course. It explores how a familiar digital game storefront can be built with front-end web technologies, including interactive catalog and profile views, without requiring a separate application server.

## Features

- **Welcome and profile setup:** Enter a username and optionally choose a profile picture.
- **Game store:** Browse games from the RAWG Video Games Database and search by title.
- **Personal library:** Add games from the store, search your collection, and view each game's playtime.
- **Play activity:** Use the library's Play Game action to record playtime and the most recent play date.
- **Player profile:** View your collection size, game list, playtime, and recent activity.
- **Responsive, themed interface:** Move between the Store, Library, and Profile pages using the shared navigation.

## Screenshots

### Welcome
![Indie Game Hub welcome screen](Public/Assets/Landing%20page.png)

### Store
![Indie Game Hub store](Public/Assets/Store.jpg)

### Library
![Indie Game Hub library](Public/Assets/Library.png)

### Profile
![Indie Game Hub profile](Public/Assets/Profile.png)

## Run locally

The project has no build step or package installation. Because it uses JavaScript modules and fetches game data, open it through a local web server rather than directly as a `file://` URL.

1. Make sure Python is installed, or use another static file server.
2. From the repository root, start the server:

   ```bash
   python -m http.server 8000
   ```

   On some Windows installations, use `py -m http.server 8000` instead.
3. Visit [http://localhost:8000](http://localhost:8000). The root page redirects to the welcome screen.

The Store retrieves catalog data from the RAWG API, so it needs an internet connection and the configured API access to be available. The pages also load jQuery from its CDN.

## Using the app

1. Enter a username on the welcome screen and optionally select a profile image.
2. Browse and search the Store, then select **Add to Library** on games you want to collect.
3. Open the Library to search your games or select **Play Game** to add an hour to that game's playtime.
4. Visit the Profile page to see your game count and recent play activity.

## Project structure

```text
.
├── index.html                 # Redirects to the welcome page
├── Constants/
│   └── games.js               # Sample game data
├── Features/
│   ├── Landing Page/          # Username and optional picture setup
│   ├── Store/                 # Catalog, search, and add-to-library flow
│   ├── Library/               # Collection, search, and playtime
│   └── Profile/               # Collection summary and recent activity
└── Public/
    ├── games.js               # RAWG API requests
    └── Assets/                # Page artwork and screenshots
```

The interface is built with HTML, CSS, and JavaScript ES modules. The Store uses the RAWG API; `Constants/games.js` contains mock game data, while user, library, and activity data are kept in the browser's `sessionStorage`.

## Notes and limitations

- User profile details, the library, playtime, and last-played dates are stored in `sessionStorage`. They are local to the current browser session and are not backed by an account or database.
- The Store depends on the external RAWG service and network access. The rest of the interface is served locally.
- Game covers and descriptions are provided by the external catalog; availability and content can change.
