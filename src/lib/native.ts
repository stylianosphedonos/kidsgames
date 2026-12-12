import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { stopSpeak } from "./speech";

export function syncThemeColor() {
  if (typeof document === "undefined") return;
  const color = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  if (!color) return;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

export async function prepareNative() {
  syncThemeColor();
  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: true });
    await StatusBar.setStyle({ style: Style.Dark });
  } catch {
    /* status bar is unavailable outside the iOS shell */
  }
  await App.addListener("appStateChange", ({ isActive }) => {
    if (!isActive) stopSpeak();
  });
  await SplashScreen.hide();
}
