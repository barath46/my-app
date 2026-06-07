# App Name

## Third-Party Accounts

The following services are required before setting up the project:

| Service                                                | Purpose                                                     | Required     |
| ------------------------------------------------------ | ----------------------------------------------------------- | ------------ |
| [Expo](https://expo.dev)                               | Hosting, EAS builds, OTA updates, environment variables     | ✅           |
| [Pushwoosh](https://pushwoosh.com)                     | Push notifications (iOS & Android)                          | ✅           |
| [Firebase](https://firebase.google.com)                | Android push notifications via FCM (`google-services.json`) | Android only |
| [Apple Developer](https://developer.apple.com)         | iOS push certificates, App Store submission                 | iOS only     |
| [Google Play Console](https://play.google.com/console) | Android app submission                                      | Android only |

---

## First Time Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   Environment variables are managed per-environment on [expo.dev](https://expo.dev) under your project's **Environment Variables** settings.
   - `preview` environment → used for staging/preview builds
   - `production` environment → used for production builds

   Set the following variables per environment on expo.dev:

   | Variable                       | Required     | Purpose                                                                                               |
   | ------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------- |
   | `EXPO_PUBLIC_API_URL`          | ✅           | Base URL of the GraphQL API (e.g. `https://api.yourapp.com`)                                          |
   | `EXPO_PUBLIC_ENV_NAME`         | ✅           | Environment name used for storage key prefixing and mock link toggling (e.g. `preview`, `production`) |
   | `EXPO_PUBLIC_PUSHWOOSH_APP_ID` | ✅           | Pushwoosh application code from the Pushwoosh Control Panel                                           |
   | `EXPO_PUBLIC_PUSHWOOSH_TOKEN`  | ✅           | Pushwoosh Device API Token for iOS/Android push registration                                          |
   | `GOOGLE_SERVICES_JSON`         | Android only | Path to `google-services.json` for Firebase/FCM on Android                                            |

   > `APP_VARIANT` is a **local shell variable** only — never set it on expo.dev. It is injected automatically by EAS via `eas.json` during builds.

   Once set on expo.dev, pull them locally:

   ```bash
   export APP_VARIANT=preview

   npm run pull-env
   ```

   This creates a `.env.local` file used by Metro and codegen.

3. **Update `app.config.js`**

   Replace all `TODO` placeholders:
   - `bundleIdentifier` — your iOS/Android bundle ID
   - `projectId` — run `eas init` to create EAS projects and get IDs
   - `slug` — your app slug on Expo
   - `appleTeamId` — your Apple Developer Team ID
   - App `name` and `scheme`

4. **Update `eas.json`**

   Replace `YOUR_ASC_APP_ID`, `YOUR_PREVIEW_ASC_APP_ID`, and `YOUR_APPLE_TEAM_ID` in the `submit` section.

5. **Set up GraphQL codegen** _(once API is available)_

   ```bash
   npm run generate-types
   ```

   This generates `src/generated/graphql.ts` from your API schema.

---

## Running Locally

All commands require `APP_VARIANT` to be set in your shell. Set it once per session:

```bash
export APP_VARIANT=preview   # or: production
```

**Run on device:**

```bash
npm run ios
npm run android
```

---

## Building

> **⚠️ Version bump reminder:** Bump `version` in `app.config.js` when releasing a new **public-facing version** to the store (e.g. `1.0.0` → `1.1.0`). Internal/testing builds on the same public version do not require a bump.

### EAS (cloud builds)

```bash
export APP_VARIANT=preview   # or: production

npm run eas:ios
npm run eas:android
```

### GitHub Actions (manual trigger)

The workflow at `.github/workflows/manual-build.yml` does the same as `eas:ios` + `eas:android` above, but triggered from GitHub instead of your local machine. It automatically determines the variant from the branch:

- `staging` branch → `APP_VARIANT=preview`, EAS profile `preview`
- `main` branch → `APP_VARIANT=production`, EAS profile `production`

To trigger: go to **Actions → Manual EAS Build → Run workflow** on GitHub. Requires `EXPO_TOKEN` to be set in your repository secrets.

### Local builds

Pulls env and builds locally. Requires native toolchain (Xcode / Android Studio).

> **Note:** Variables that point to file paths (e.g. `GOOGLE_SERVICES_JSON`) are not automatically read from `.env.local` during local builds. You must export them manually in your shell before running the build command:
>
> ```bash
> export GOOGLE_SERVICES_JSON=/path/to/google-services.json
> ```

```bash
export APP_VARIANT=preview   # or: production

npm run build:ios
npm run build:android
```

### Prebuild (regenerate native folders)

```bash
export APP_VARIANT=preview   # or: production

npm run clean
```

---

## Other Commands

| Command                  | Description               |
| ------------------------ | ------------------------- |
| `npm run lint`           | TypeScript check + ESLint |
| `npm run format-check`   | Check Prettier formatting |
| `npm run format-write`   | Auto-fix formatting       |
| `npm run pull-env`       | Pull env vars from EAS    |
| `npm run generate-types` | Regenerate GraphQL types  |
