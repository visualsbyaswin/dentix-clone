# Dentix clone

A responsive vanilla HTML, CSS, and JavaScript recreation of the Dentix reference website.

## Run locally

Open `index.html` in a browser, or serve the project directory with any static-file server. For example, if Node.js is installed:

```powershell
node server.cjs
```

Run the command inside `dentix-clone`, then open the URL shown by the command.

## Project structure

- `index.html` — semantic page structure
- `css/style.css` — design system and desktop styles
- `css/responsive.css` — tablet and mobile layouts
- `css/animations.css` — reveal motion and reduced-motion support
- `js/navigation.js` — accessible mobile navigation
- `js/animations.js` — scroll-reveal behavior
- `js/main.js` — booking dialog and experts carousel
- `assets/` — locally stored reference imagery and Manrope font files

## Notes

The four pages are `home.html`, `services.html`, `dentists.html`, and `contacts.html`. The navigation uses these filenames, so they can also be opened directly from the project folder. The contact form prepares a message in the visitor's email app; it does not submit to a booking backend. The page uses no framework or runtime dependencies. The map loads from Google Maps.
