import { Capacitor } from "@capacitor/core";

// The iPhone, iPad and Android apps are for children and their parents.
// Admin, classes, fees and invoice sending stay on the web desk.
export function storeApp(): boolean {
  return Capacitor.isNativePlatform();
}
