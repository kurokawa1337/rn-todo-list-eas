import { ConfigContext, ExpoConfig } from "expo/config";

const EAS_PROJECT_ID = "YOUR_EAS_PROJECT_ID";
const PROJECT_SLUG = "rn-todo-list";
const OWNER = "your-expo-username";

const APP_NAME = "Todo App";
const BASE_ID = `com.${OWNER}.rntodolist`;
const SCHEME = "rntodolist";

const ICON = "./assets/images/icon.png";
const FOREGROUND = "./assets/images/android-icon-foreground.png";
const BACKGROUND = "./assets/images/android-icon-background.png";
const MONOCHROME = "./assets/images/android-icon-monochrome.png";

export default ({ config }: ConfigContext): ExpoConfig => {
  const env =
    (process.env.APP_ENV as "development" | "preview" | "production") ||
    "development";

  console.log("Building for:", env);

  const dynamicConfig = getDynamicAppConfig(env);

  return {
    ...config,
    name: dynamicConfig.name,
    slug: PROJECT_SLUG,
    version: "1.0.0",
    orientation: "portrait",
    icon: dynamicConfig.icon,
    scheme: dynamicConfig.scheme,
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
      supportsTablet: true,
      bundleIdentifier: dynamicConfig.bundleIdentifier,
      buildNumber: "1",
    },

    android: {
      package: dynamicConfig.packageName,
      versionCode: 1,
      edgeToEdgeEnabled: true,
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: dynamicConfig.adaptiveIconForeground,
        backgroundImage: dynamicConfig.adaptiveIconBackground,
        monochromeImage: dynamicConfig.adaptiveIconMonochrome,
      },
    },

    web: {
      output: "static",
      favicon: "./assets/images/favicon.png",
    },

    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
          dark: {
            backgroundColor: "#000000",
          },
        },
      ],
    ],

    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },

    updates: {
      url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
    },
    runtimeVersion: {
      policy: "appVersion",
    },

    extra: {
      eas: {
        projectId: EAS_PROJECT_ID,
      },
      router: {},
    },

    owner: OWNER,
  };
};

export const getDynamicAppConfig = (
  env: "development" | "preview" | "production"
) => {
  if (env === "development") {
    return {
      name: `${APP_NAME} Dev`,
      bundleIdentifier: `${BASE_ID}.dev`,
      packageName: `${BASE_ID}.dev`,
      icon: "./assets/images/icons/icon-dev.png",
      adaptiveIconForeground:
        "./assets/images/icons/android-icon-foreground-dev.png",
      adaptiveIconBackground: BACKGROUND,
      adaptiveIconMonochrome: MONOCHROME,
      scheme: `${SCHEME}-dev`,
    };
  }

  if (env === "preview") {
    return {
      name: `${APP_NAME} Preview`,
      bundleIdentifier: `${BASE_ID}.preview`,
      packageName: `${BASE_ID}.preview`,
      icon: "./assets/images/icons/icon-preview.png",
      adaptiveIconForeground:
        "./assets/images/icons/android-icon-foreground-preview.png",
      adaptiveIconBackground: BACKGROUND,
      adaptiveIconMonochrome: MONOCHROME,
      scheme: `${SCHEME}-preview`,
    };
  }

  return {
    name: APP_NAME,
    bundleIdentifier: BASE_ID,
    packageName: BASE_ID,
    icon: ICON,
    adaptiveIconForeground: FOREGROUND,
    adaptiveIconBackground: BACKGROUND,
    adaptiveIconMonochrome: MONOCHROME,
    scheme: SCHEME,
  };
};
