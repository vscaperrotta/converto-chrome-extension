
<h3 align='center'>コンヴェルト - Converto</h3>
<p align='center'>Chrome Extension</p>

<br />
<br />
<div align='center'>
   <img src='./assets/icon.png' width='64' />
</div>
<br />
<br />
<br />

**Converto** is a Google Chrome extension for serv to devs a few functionalities to fast calc rem/px/em/point units.

![Converto Screenshot](assets/screenshot.jpg)

### Key Features

- **Popup**: Allows you to conert rem to px, nd vice versa, em to rem, px and points.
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
  Generates the production build.

- **Periodic build**: `npm run build:watch` runs a full build immediately and again every minute. Stop it with `Ctrl+C` and reload the extension in Chrome after each build.
- **ZIP**: `npm run zip` creates a fresh build and packages `dist/` as `units-converter-chrome-extension.zip`.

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

- **Node.js**: 24.x
- **Package Manager**: npm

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

Check the [TODO.md](TODO.md) file for a list of planned features and tasks.

