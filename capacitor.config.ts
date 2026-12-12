import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "cy.faros.kids",
  appName: "KarosKids",
  webDir: "dist",
  backgroundColor: "#f3efe4",
  ios: {
    backgroundColor: "#f3efe4",
    contentInset: "never",
    allowsLinkPreview: false,
    zoomEnabled: true,
  },
  server: {
    iosScheme: "capacitor",
    androidScheme: "https",
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: "DARK",
      backgroundColor: "#f3efe4",
    },
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 0,
      backgroundColor: "#f3efe4",
      showSpinner: false,
    },
    Keyboard: {
      resize: "native",
      resizeOnFullScreen: true,
    },
  },
};

export default config;
