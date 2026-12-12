import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { Keyboard } from "@capacitor/keyboard";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { stopSpeak } from "./speech";

export function syncThemeColor() {
  if (typeof document === "undefined") return;
  const color = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  if (!color) return;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

function setKeyboardInset(height: number) {
  const inset = height > 0 ? height + 16 : 0;
  document.documentElement.style.setProperty("--keyboard-inset", `${inset}px`);
  requestAnimationFrame(revealFocusedField);
}

function revealFocusedField() {
  const el = document.activeElement;
  if (!(el instanceof HTMLElement) || !el.matches("input, textarea, select")) return;
  el.scrollIntoView({ block: "start", inline: "nearest" });
}

export async function prepareNative() {
  syncThemeColor();
  if (!Capacitor.isNativePlatform()) return;
  if (Capacitor.getPlatform() === "ios") {
    await Keyboard.addListener("keyboardWillShow", (info) => setKeyboardInset(info.keyboardHeight));
    await Keyboard.addListener("keyboardDidShow", (info) => setKeyboardInset(info.keyboardHeight));
    await Keyboard.addListener("keyboardWillHide", () => setKeyboardInset(0));
    document.addEventListener("focusin", () => {
      window.setTimeout(revealFocusedField, 50);
    });
  }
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
