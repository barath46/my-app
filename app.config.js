const VALID_APP_VARIANTS = ['preview', 'production'];

if (!VALID_APP_VARIANTS.includes(process.env.APP_VARIANT)) {
  throw new Error(
    `❌ Deployment Halted: APP_VARIANT must be one of: ${VALID_APP_VARIANTS.join(', ')}. Got: "${process.env.APP_VARIANT ?? ''}"`,
  );
}

const IS_DEV = process.env.APP_VARIANT !== 'production';
const pushwooshMode = IS_DEV ? 'development' : 'production';
const pushwooshLogLevel = IS_DEV ? 'DEBUG' : 'INFO';

// TODO: Update bundle identifiers for your app
const bundleIdentifier = IS_DEV
  ? 'com.yourcompany.appname.dev'
  : 'com.yourcompany.appname';

// TODO: Set your EAS project IDs after running `eas init` for each variant
const projectId = IS_DEV
  ? 'YOUR_PREVIEW_EAS_PROJECT_ID'
  : 'YOUR_PRODUCTION_EAS_PROJECT_ID';

// TODO: Update slugs to match your app name
const slug = IS_DEV ? 'mobile-boilerplate-preview' : 'mobile-boilerplate';

const version = IS_DEV ? '0.0.1' : '1.0.0';

export default {
  name: IS_DEV ? '(Staging) App' : 'App',
  slug,
  version,
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  // TODO: Update scheme to match your app name
  scheme: 'mobileboilerplate',
  userInterfaceStyle: 'automatic',
  // TODO: Set your Apple Team ID
  appleTeamId: 'YOUR_APPLE_TEAM_ID',
  ios: {
    supportsTablet: true,
    bundleIdentifier,
    icon: './assets/expo.icon',
    config: {
      usesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
      backgroundColor: '#E6F4FE',
    },
    predictiveBackGestureEnabled: false,
    softwareKeyboardLayoutMode: 'resize',
    package: bundleIdentifier,
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON,
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    [
      'pushwoosh-expo-plugin',
      {
        mode: pushwooshMode,
        ios: {
          PW_API_TOKEN: process.env.EXPO_PUBLIC_PUSHWOOSH_TOKEN,
          Pushwoosh_LOG_LEVEL: pushwooshLogLevel,
        },
        android: {
          apiToken: process.env.EXPO_PUBLIC_PUSHWOOSH_TOKEN,
          logLevel: pushwooshLogLevel,
        },
      },
    ],
    'expo-router',
    'expo-secure-store',
    'expo-image',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#208AEF',
        android: {
          image: './assets/images/splash-icon.png',
          imageWidth: 76,
        },
      },
    ],
    [
      'expo-dev-client',
      {
        addGeneratedScheme: !!IS_DEV,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  runtimeVersion: {
    policy: 'appVersion',
  },
  extra: {
    eas: {
      projectId,
    },
    pushwooshAppId: process.env.EXPO_PUBLIC_PUSHWOOSH_APP_ID,
    pushwooshToken: process.env.EXPO_PUBLIC_PUSHWOOSH_TOKEN,
  },
};
