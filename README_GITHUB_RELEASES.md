# Technomancer Forge — GitHub Releases setup

## 1. Create a public GitHub repository
Create a repository for the desktop application. Public releases are the simplest supported way to deliver updates without requiring each user to authenticate. Do not publish private user data, backups, or personal font/artwork files.

## 2. Configure the update destination
In this project folder, run:

    Already configured: DaFookinBear / technomancer-forge

This updates `package.json` without changing the application ID or browser data keys.

## 3. Install and commit dependencies
Run `npm install` with Node.js 22. Commit the generated `package-lock.json` after running npm install locally, along with all project files and `.github/workflows/windows-release.yml`. The initial GitHub Actions workflow uses `npm install` because this kit does not include a lockfile. After generating and committing package-lock.json, switch it to `npm ci` for reproducible releases.

In GitHub repository Settings > Actions > General, allow workflows to run. The release workflow requests `contents: write` for the built-in GITHUB_TOKEN; repository or organization policies may need to allow that permission.

## 4. Publish the first release
Set `package.json` version to the version you are releasing (currently 1.2.0), commit and push, then create and push the matching tag `v1.2.0`:

    git tag v1.2.0
    git push origin v1.2.0

GitHub Actions builds a Windows NSIS installer and publishes a GitHub Release with update metadata (`latest.yml`) and installer assets. The release must remain published (not draft) for the update client to discover it.

## 5. Publish later versions
Update the application and increment `package.json` version (for example 1.2.1). Commit and push, then tag `v1.2.1`. The installed application can then check GitHub Releases, download the new installer, and install after user confirmation.

## Important cautions
- This project does NOT contain a compiled installer. A Windows build still needs to run in GitHub Actions or on Windows.
- Auto-updates should be tested by installing v1.2.0 and upgrading to a newer release, with a backup of your app data.
- Keep `build.appId`, `productName`, and the storage identity stable across releases.
- Windows code signing is strongly recommended before distributing to others; unsigned builds may trigger Windows SmartScreen warnings.
- Electron updater requires a packaged installation; it won't update when running `npm start` or a standalone HTML file.
- App updates do not migrate browser-profile data into Electron automatically.
- This GitHub workflow intentionally does not auto-install updates without confirmation.
