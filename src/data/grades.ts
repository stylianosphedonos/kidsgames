import type { Grade, GradeId, SubjectId } from "./types";

export const GRADES: Grade[] = [
  {
    id: "a",
    label: "Α΄",
    title: "Α΄ Δημοτικού",
    ages: "6–7",
    focus: "Γράμματα, συλλαβές και ζευγάρια ως το 10",
  },
  {
    id: "b",
    label: "Β΄",
    title: "Β΄ Δημοτικού",
    ages: "7–8",
    focus: "Λέξεις, δεκάδες και πρόσθεση",
  },
  {
    id: "c",
    label: "Γ΄",
    title: "Γ΄ Δημοτικού",
    ages: "8–9",
    focus: "Κείμενα, προπαίδεια και κλάσματα",
  },
  {
    id: "d",
    label: "Δ΄",
    title: "Δ΄ Δημοτικού",
    ages: "9–10",
    focus: "Ιστορίες, γωνίες και εμβαδόν",
  },
  {
    id: "e",
    label: "Ε΄",
    title: "Ε΄ Δημοτικού",
    ages: "10–11",
    focus: "Γραμματική, πρώτοι αριθμοί, ΕΚΠ και ΜΚΔ",
  },
  {
    id: "st",
    label: "ΣΤ΄",
    title: "ΣΤ΄ Δημοτικού",
    ages: "11–12",
    focus: "Κουίζ, δεκαδικοί, ποσοστά και λόγοι",
  },
];

export const SUBJECTS: { id: SubjectId; label: string }[] = [
  { id: "language", label: "Γλώσσα" },
  { id: "maths", label: "Μαθηματικά" },
  { id: "world", label: "Μελέτη" },
  { id: "history", label: "Ιστορία" },
];

export const AVATARS = [
  { emoji: "🐬", label: "Δελφίνι" },
  { emoji: "🦉", label: "Κουκουβάγια" },
  { emoji: "🦊", label: "Αλεπού" },
  { emoji: "🐢", label: "Χελώνα" },
  { emoji: "🐱", label: "Γάτα" },
  { emoji: "🦁", label: "Λιοντάρι" },
];

export function gradeById(id: GradeId): Grade {
  const grade = GRADES.find((item) => item.id === id);
  if (!grade) throw new Error(`Unknown grade ${id}`);
  return grade;
}
