import { lockClasses, unlockClasses } from "./homework";
import { lockFinance, unlockFinance } from "./finance";
import { lockReminders, unlockReminders } from "./reminders";

export async function unlockAdminStores() {
  await unlockFinance();
  await unlockClasses();
  await unlockReminders();
}

export function lockAdminStores() {
  lockFinance();
  lockClasses();
  lockReminders();
}
