
<h3 align='center'>Converto - コンヴェルト</h3>
<br />
<div align='center'>
   <img src='./public/icons/icon128.png' width='48' />
</div>
<br />

**Converto** is a Google Chrome extension for serv to devs a few functionalities to fast calc rem/px/em/point units.

![Converto in the browser](assets/01-conversion.png)

[Chrome Web Store images](assets/)

### Key Features

- **Appearance**: The interface follows the system light or dark theme.

- **Popup**: Convert between pixels, rem, em, percentages, and base units. Choose units independently or use the conversion shortcuts, edit either value, and copy the result.
- **Conversion settings**: Customize the rem and em sizes, container width, and base unit. Changes update the conversion immediately and are saved locally; use Reset to restore the defaults.
- No login, cookies, or any user data require.

---

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/vscaperrotta/converto-chrome-extension
   ```
2. Install dependencies with npm:
   ```bash
   npm install
   ```
3. Start the development environment:
   ```bash
   npm run dev
   ```
4. Create a production build:
   ```bash
   npm run build
   ```
5. Load the extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the generated `dist` folder.

---

### Available Scripts

Scripts can be run using npm:

- **Development**:
  ```bash
  npm run dev
  ```
  Starts the development environment with Vite.

- **Build**:
  ```bash
  npm run build
  ```
  Generates the production build, manifest, and ZIP archive.

- **Lint**: `npm run lint` checks the source with ESLint.
- **Preview**: `npm run preview` serves the production build locally.
- **Periodic build**: `npm run build:watch` runs a full build immediately and again every minute. Stop it with `Ctrl+C` and reload the extension in Chrome after each build.
- **ZIP**: `npm run zip` runs the full build and creates the ZIP archive.

---

### Project Structure

- **`assets/`**: Static resources such as images and icons.
- **`config/`**: Additional configuration files.
- **`public/`**: Static files not processed by the bundler.
- **`scripts/`**: Utility scripts for automation.
- **`src/`**: Source code for the extension.

---

### Main Dependencies

- **React** and **React DOM** for UI management.
- **Vite** for development and production builds.
- **Sass** for styling.

---

### Requirements

- **Node.js**: >= 24.24.0 (the version in `.nvmrc`)
- **Package Manager**: npm (11.21.3)

---

### License

This project is released under the [MIT](LICENSE.md) license. You are free to use, modify, and redistribute it under the terms of the license.

---

### Authors

Created by Vittorio Scaperrotta.

---

### Contributions

Contributions, bug reports, and suggestions are welcome! Open an issue or submit a pull request in the repository.

---

### Privacy

Refer to the [PRIVACY.md](PRIVACY.md) file for details on the privacy policy.

---

### Roadmap

Check [TODO.md](TODO.md) for open items and ideas.
