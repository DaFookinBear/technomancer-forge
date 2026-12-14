TECHNOMANCER FORGE — WINDOWS DESKTOP BUILD KIT

This ZIP contains the full app and an Electron wrapper configured to create a Windows installer.
It does NOT contain a prebuilt EXE. Building requires Windows, Node.js LTS, and an internet connection for npm dependencies.

HOW TO BUILD:
1. Extract this ZIP to a folder on your Windows PC.
2. Install Node.js LTS from https://nodejs.org/ if not installed.
3. Double-click BUILD_ON_WINDOWS.bat.
4. Wait for dependencies and the installer build.
5. Open the dist folder and run the Technomancer Forge Setup EXE.

HOW TO RUN WITHOUT BUILDING INSTALLER:
Open a terminal in this folder, run `npm install`, then `npm start`.

DATA IMPORTANT:
Your browser version and desktop version have separate browser profiles. Export backups from the old version first, then import them in the desktop version where supported. Arcane Library uploaded files must be exported separately using its ZIP export feature. The desktop app stores its own local data and does not migrate existing browser data automatically.

Your permanent Violet Ward font is not changed by this desktop wrapper. The embedded application HTML is copied from the latest File Library edition.

The EXE will be unsigned and may show Windows SmartScreen warnings. Do not bypass security warnings unless you trust the build and have verified its source.
