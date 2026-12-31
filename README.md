<h1 align="center">Startpage</h1>

<p align="center">A browser homepage with a live clock and bookmarks grouped by category.</p>

<p align="center">HTML · CSS · JavaScript · <a href="https://github.com/wqzx0">WQZX</a></p>

<p align="center"><img src="./assets/preview.webp" alt="Dark start page with a personal greeting, a live clock, and bookmark cards for Development, Cybersecurity, Social, and Utilities"></p>

## Quick start

```sh
git clone https://github.com/wqzx0/startpage.git
cd startpage
```

Open `index.html` in your browser. No build step or local server is required.

The root `index.html` redirects to `html/index.html`. Avatar and wallpaper paths are relative to the project root.

## Make it yours

Edit [config.js](./js/config.js), save your changes, and reload the page.

| Setting | What to change |
| --- | --- |
| `name`, `avatar`, `profileLink` | Set your display name, local avatar path, and optional profile URL. |
| `clockFormat` | Choose `"12"` or `"24"` for the live clock. |
| `background` | Pick a color, add a local wallpaper, or set `grid` to `false` to hide the grid. |
| `bookmarks` | Rename groups and add, remove, or reorder links. |

To add a shortcut to your GitHub profile, insert this line in the Development group's `links` array and replace `your-username` with your handle.

```js
["My GitHub", "https://github.com/your-username", "github"],
```

The icon is optional. Available icon IDs are defined in [index.html](./html/index.html) with the `icon-` prefix removed when used in configuration.
