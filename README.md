# Windows 10X Revival

A vanilla HTML, CSS, and JavaScript recreation of Windows 10X. It remains a static web experience and can also run inside an optional Electron desktop shell.

## Project direction

This project began as an easy way to experience Windows 10X after the original OS was discontinued. Its direction has since grown beyond strict 1:1 recreation: keep the recognizable Windows 10X shell and visual foundation, while exploring what it could have become through the creator's perspective. The creator sees Windows 11 as carrying forward many 10X shell ideas and developing them into a more complete experience; that evolution is useful context for this project, alongside thoughtful, creative choices of its own. Preserve the spirit of 10X without treating historical fidelity as a limit on every future design decision.

## Project layout

The `C/` directory acts as the project’s simulated drive root. Its folders group the original experience as Windows installation data:

- `C/Windows/System32/` contains shell, platform, and OOBE modules.
- `C/Windows/SystemApps/` contains the Settings and Calculator modules.
- `C/Windows/Resources/`, `Fonts/`, `Boot/`, `OOBE/`, and `Web/Wallpaper/` contain the matching visual resources.
- `C/Users/Default/` contains the default account image.
- `C/ProgramData/Windows 10X/` contains shared setup data such as the EULA.

The repository-root `index.html` is a small static-host entry point that opens `C/index.html`. It exists so GitHub Pages and other root-based hosts can continue to serve the web edition.

## Run the web edition

```sh
npm start
```

Then open `http://localhost:4173`. A static server is required because the UI uses ES modules.

## Run the desktop edition

```sh
npm install
npm run desktop
```

Electron runs the same `C/index.html` page. Its renderer has Node integration disabled, context isolation enabled, and sandboxing enabled. Native access goes through a narrow preload API and validated IPC handlers.

## Follow-up work

- Once networking is functional, connect its connection status to the network indicator shown during OOBE.
- OOBE illustration vectorization and animation notes: [`work/oobe-vectorization/README.md`](work/oobe-vectorization/README.md).
- Shared visual language and window-mode references: [`C/Windows/Resources/Styles/DESIGN-SYSTEM.md`](C/Windows/Resources/Styles/DESIGN-SYSTEM.md).
