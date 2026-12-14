# Technomancer Forge automatic updates

This package adds manual check, download, and restart-to-install in Settings. It does NOT ship with a live update server.

1. Create a GitHub repository for publishing releases.
2. Edit package.json build.publish[0].owner and .repo to your GitHub owner/repository.
3. Keep build.appId and package.name unchanged, and increment package.version for each release.
4. Install Node.js LTS, then run npm install.
5. Build and publish a Windows NSIS release with npx electron-builder --win nsis --x64 --publish always (GITHUB_TOKEN must have permission to upload releases).
6. Publish the generated setup EXE, latest.yml, and blockmap files together as GitHub Release assets.
7. Install the first release normally. Later releases can be checked/downloaded/installed from Settings.

For private repositories, update access needs an authenticated distribution solution; public GitHub Releases are the straightforward option.
For production distribution, code-sign the installer and update artifacts to reduce Windows SmartScreen warnings and strengthen trust.

Do not change the Electron appId or data partition across releases. The app's local userData storage should survive normal in-place updates. Back up Grimoire, Codex, uploaded files, fonts, sigils and tarot art before installing a new build; some data stores have separate exports.

The updater cannot run from the HTML preview or unpackaged development mode. No automatic download is performed on startup.
