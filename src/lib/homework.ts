import { useSyncExternalStore } from "react";
import { Capacitor } from "@capacitor/core";
import { getTopic } from "../data/curriculum";
import type { GradeId } from "../data/types";
import { isSealedBlob } from "./secret";
import { openStore, sealStore, vaultUnlocked } from "./vault";
import { fill, type Copy, type Locale } from "./i18n";
import { encodeLesson, formatCode, LESSON_MINUTES } from "./lessonCode";
import { localizeTopic } from "./localize";

// Classes, contact cards and homework live on this device. Nothing is sent by the
// app itself: sending hands a ready message to Viber, mail, SMS or the share sheet.

export type Channel = "viber" | "email" | "sms" | "share";
export type Delivery = "pending" | "sent" | "done";

export type Room = { id: string; name: string; grade: GradeId };

export type Student = {
  id: string;
  roomId: string;
  name: string;
  parent: string;
  email: string;
  phone: string;
  viber: string;
  channel: Channel;
};

export type Attachment = { name: string; type: string; data: string };

export type Recipient = { status: Delivery; at: string };

export type Homework = {
  id: string;
  roomId: string;
  title: string;
  note: string;
  due: string;
  grade: GradeId;
  topicIds: string[];
  attachment?: Attachment;
  created: string;
  recipients: Record<string, Recipient>;
};

type Store = { rooms: Room[]; students: Student[]; homework: Homework[] };

export type StudentInput = Omit<Student, "id" | "roomId">;
export type HomeworkInput = Omit<Homework, "id" | "created" | "recipients"> & { studentIds: string[] };

const KEY = "faros.classes.v1";
const GRADES: GradeId[] = ["a", "b", "c", "d", "e", "st"];
export const CHANNELS: Channel[] = ["viber", "email", "sms", "share"];
export const ATTACHMENT_LIMIT = 1_000_000;
const HOME_MINUTES = LESSON_MINUTES[LESSON_MINUTES.length - 1];
const empty: Store = { rooms: [], students: [], homework: [] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, limit = 200): string {
  return typeof value === "string" ? value.slice(0, limit) : "";
}

function asGrade(value: unknown): GradeId {
  return GRADES.includes(value as GradeId) ? (value as GradeId) : "a";
}

function asChannel(value: unknown): Channel {
  return CHANNELS.includes(value as Channel) ? (value as Channel) : "share";
}

function asRoom(value: unknown): Room | null {
  if (!isRecord(value) || !text(value.id)) return null;
  return { id: text(value.id), name: text(value.name, 60), grade: asGrade(value.grade) };
}

function asStudent(value: unknown): Student | null {
  if (!isRecord(value) || !text(value.id) || !text(value.roomId)) return null;
  return {
    id: text(value.id),
    roomId: text(value.roomId),
    name: text(value.name, 40),
    parent: text(value.parent, 60),
    email: text(value.email, 80),
    phone: text(value.phone, 30),
    viber: text(value.viber, 30),
    channel: asChannel(value.channel),
  };
}

const ATTACH_TYPES = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

function asAttachment(value: unknown): Attachment | undefined {
  if (!isRecord(value)) return undefined;
  const data = text(value.data, ATTACHMENT_LIMIT * 2);
  const type = text(value.type, 100);
  if (!allowedDataUrl(data, type)) return undefined;
  return { name: text(value.name, 120) || "file", type, data };
}

function allowedDataUrl(data: string, type: string): boolean {
  if (!ATTACH_TYPES.has(type)) return false;
  return data.startsWith(`data:${type};base64,`) || (type === "image/jpeg" && data.startsWith("data:image/jpg;base64,"));
}

function magicOk(bytes: Uint8Array, type: string): boolean {
  if (type === "application/pdf") return bytes.length >= 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  if (type === "image/jpeg") return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (type === "image/webp") {
    return bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  }
  return false;
}

function asRecipients(value: unknown): Record<string, Recipient> {
  if (!isRecord(value)) return {};
  const out: Record<string, Recipient> = {};
  for (const [id, row] of Object.entries(value)) {
    if (!isRecord(row)) continue;
    const status = row.status === "sent" || row.status === "done" ? row.status : "pending";
    out[id] = { status, at: text(row.at, 30) };
  }
  return out;
}

function asHomework(value: unknown): Homework | null {
  if (!isRecord(value) || !text(value.id) || !text(value.roomId)) return null;
  return {
    id: text(value.id),
    roomId: text(value.roomId),
    title: text(value.title, 120),
    note: text(value.note, 2000),
    due: /^\d{4}-\d{2}-\d{2}$/.test(text(value.due)) ? text(value.due) : "",
    grade: asGrade(value.grade),
    topicIds: Array.isArray(value.topicIds) ? value.topicIds.filter((id): id is string => typeof id === "string") : [],
    attachment: asAttachment(value.attachment),
    created: text(value.created, 30),
    recipients: asRecipients(value.recipients),
  };
}

function parseStore(data: unknown): Store {
  if (!isRecord(data) || isSealedBlob(data)) return empty;
  const list = <T>(rows: unknown, read: (row: unknown) => T | null) =>
    Array.isArray(rows) ? rows.map(read).filter((row): row is T => row !== null) : [];
  return { rooms: list(data.rooms, asRoom), students: list(data.students, asStudent), homework: list(data.homework, asHomework) };
}

let store = empty;
const listeners = new Set<() => void>();

async function persist(next: Store) {
  if (!vaultUnlocked()) throw new Error("auth.admin");
  try {
    localStorage.setItem(KEY, await sealStore(next));
  } catch (reason) {
    if (reason instanceof Error && reason.message === "auth.admin") throw reason;
    throw new Error("hw.full");
  }
}

function emit(next: Store) {
  store = next;
  void persist(next).catch(() => {
    /* the caller already checked the vault; a later save can retry */
  });
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function guard() {
  if (!vaultUnlocked()) throw new Error("auth.admin");
}

export async function unlockClasses() {
  if (typeof localStorage === "undefined" || !vaultUnlocked()) {
    store = empty;
    listeners.forEach((listener) => listener());
    return;
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) store = empty;
    else {
      const data = JSON.parse(raw) as unknown;
      store = isSealedBlob(data) ? parseStore(await openStore(raw)) : parseStore(data);
      if (!isSealedBlob(data)) await persist(store);
    }
  } catch {
    store = empty;
  }
  listeners.forEach((listener) => listener());
}

export function lockClasses() {
  store = empty;
  listeners.forEach((listener) => listener());
}

function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

export function useClasses(): Store {
  return useSyncExternalStore(subscribe, () => store, () => empty);
}

export function addRoom(name: string, grade: GradeId): Room {
  guard();
  const clean = name.trim().slice(0, 60);
  if (!clean) throw new Error("hw.room");
  const room: Room = { id: newId("room"), name: clean, grade };
  emit({ ...store, rooms: [...store.rooms, room] });
  return room;
}

export function updateRoom(id: string, patch: Partial<Pick<Room, "name" | "grade">>) {
  guard();
  const name = patch.name?.trim().slice(0, 60);
  if (patch.name !== undefined && !name) throw new Error("hw.room");
  emit({ ...store, rooms: store.rooms.map((room) => (room.id === id ? { ...room, ...patch, name: name ?? room.name } : room)) });
}

export function deleteRoom(id: string) {
  guard();
  emit({
    rooms: store.rooms.filter((room) => room.id !== id),
    students: store.students.filter((row) => row.roomId !== id),
    homework: store.homework.filter((row) => row.roomId !== id),
  });
}

function cleanStudent(input: StudentInput): StudentInput {
  const name = input.name.trim().slice(0, 40);
  if (!name) throw new Error("hw.name");
  const email = input.email.trim().slice(0, 80);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("hw.email");
  const phone = phoneOf(input.phone);
  const viber = phoneOf(input.viber);
  if ((input.phone.trim() && !phone) || (input.viber.trim() && !viber)) throw new Error("hw.phone");
  return { name, parent: input.parent.trim().slice(0, 60), email, phone, viber, channel: asChannel(input.channel) };
}

function phoneOf(value: string): string {
  const clean = value.replace(/[\s().-]/g, "");
  return /^\+?\d{6,15}$/.test(clean) ? clean : "";
}

export function addStudent(roomId: string, input: StudentInput): Student {
  guard();
  if (!store.rooms.some((room) => room.id === roomId)) throw new Error("hw.room");
  const student: Student = { ...cleanStudent(input), id: newId("kid"), roomId };
  emit({ ...store, students: [...store.students, student] });
  return student;
}

export function updateStudent(id: string, input: StudentInput) {
  guard();
  const clean = cleanStudent(input);
  emit({ ...store, students: store.students.map((row) => (row.id === id ? { ...row, ...clean } : row)) });
}

export function deleteStudent(id: string) {
  guard();
  emit({
    ...store,
    students: store.students.filter((row) => row.id !== id),
    homework: store.homework.map((row) => {
      if (!row.recipients[id]) return row;
      const { [id]: _gone, ...rest } = row.recipients;
      return { ...row, recipients: rest };
    }),
  });
}

export function homeworkCode(grade: GradeId, topicIds: string[]): string | null {
  if (topicIds.length === 0) return null;
  const code = encodeLesson({ grade, ids: topicIds, minutes: HOME_MINUTES });
  return code ? formatCode(code) : null;
}

export function canAssign(grade: GradeId, topicId: string): boolean {
  return homeworkCode(grade, [topicId]) !== null;
}

export function addHomework(input: HomeworkInput): Homework {
  guard();
  const title = input.title.trim().slice(0, 120);
  if (!title) throw new Error("hw.title");
  const ids = input.studentIds.filter((id) => store.students.some((row) => row.id === id && row.roomId === input.roomId));
  if (ids.length === 0) throw new Error("hw.recipients");
  if (input.topicIds.length > 0 && !homeworkCode(input.grade, input.topicIds)) throw new Error("hw.games");
  if (input.attachment && (!allowedDataUrl(input.attachment.data, input.attachment.type) || input.attachment.data.length > ATTACHMENT_LIMIT * 1.4)) {
    throw new Error("hw.file");
  }
  const homework: Homework = {
    id: newId("hw"),
    roomId: input.roomId,
    title,
    note: input.note.trim().slice(0, 2000),
    due: input.due,
    grade: input.grade,
    topicIds: input.topicIds,
    attachment: input.attachment,
    created: new Date().toISOString(),
    recipients: Object.fromEntries(ids.map((id) => [id, { status: "pending", at: "" }])),
  };
  emit({ ...store, homework: [homework, ...store.homework] });
  return homework;
}

export function deleteHomework(id: string) {
  guard();
  emit({ ...store, homework: store.homework.filter((row) => row.id !== id) });
}

export function setDelivery(homeworkId: string, studentId: string, status: Delivery) {
  guard();
  emit({
    ...store,
    homework: store.homework.map((row) =>
      row.id === homeworkId && row.recipients[studentId]
        ? { ...row, recipients: { ...row.recipients, [studentId]: { status, at: status === "pending" ? "" : new Date().toISOString() } } }
        : row,
    ),
  });
}

export function readAttachment(file: File): Promise<Attachment> {
  const type = file.type === "image/jpg" ? "image/jpeg" : file.type;
  if (file.size > ATTACHMENT_LIMIT || !ATTACH_TYPES.has(type)) return Promise.reject(new Error("hw.file"));
  return file.arrayBuffer().then((buffer) => {
    const bytes = new Uint8Array(buffer);
    if (!magicOk(bytes, type)) throw new Error("hw.file");
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return { name: file.name.slice(0, 120), type, data: `data:${type};base64,${btoa(binary)}` };
  });
}

export function channelLabel(channel: Channel, t: Copy): string {
  return { viber: t.hwViber, email: t.hwEmail, sms: t.hwSms, share: t.hwShare }[channel];
}

export function contactOf(student: Student, channel = student.channel): string {
  if (channel === "email") return student.email;
  if (channel === "sms") return student.phone;
  if (channel === "viber") return student.viber || student.phone;
  return "share";
}

export type Message = { subject: string; body: string };

export function composeMessage(homework: Homework, student: Student, t: Copy, locale: Locale, school: string): Message {
  const kid = student.name;
  const lines: string[] = [student.parent ? fill(t.hwMsgHello, { parent: student.parent }) : t.hwMsgHelloPlain, ""];
  lines.push(fill(t.hwMsgIntro, { kid, title: homework.title }));
  if (homework.due) {
    const date = new Intl.DateTimeFormat(locale === "el" ? "el-CY" : "en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(
      new Date(`${homework.due}T00:00:00Z`),
    );
    lines.push(fill(t.hwMsgDue, { date }));
  }
  if (homework.note) lines.push("", homework.note);
  const code = homeworkCode(homework.grade, homework.topicIds);
  if (code) {
    lines.push("", t.hwMsgGames);
    for (const id of homework.topicIds) {
      const topic = getTopic(id, homework.grade);
      if (topic) lines.push(`• ${localizeTopic(topic, locale).title}`);
    }
    lines.push(fill(t.hwMsgCode, { code }));
  }
  if (homework.attachment) lines.push("", fill(t.hwMsgFile, { name: homework.attachment.name }));
  if (school) lines.push("", school);
  return { subject: fill(t.hwMsgSubject, { kid, title: homework.title }), body: lines.join("\n") };
}

function open(url: string) {
  window.location.href = url;
}

function attachmentFile(attachment: Attachment): File | null {
  try {
    const [head, data] = attachment.data.split(",", 2);
    const bytes = Uint8Array.from(atob(data), (char) => char.charCodeAt(0));
    return new File([bytes], attachment.name, { type: head.slice(5).split(";")[0] || attachment.type });
  } catch {
    return null;
  }
}

export function canShareFile(attachment: Attachment | undefined): boolean {
  if (!attachment || typeof navigator === "undefined" || !navigator.canShare) return false;
  const file = attachmentFile(attachment);
  return file !== null && navigator.canShare({ files: [file] });
}

export type SendResult = "opened" | "shared" | "copied" | "missing" | "cancelled";

async function copy(body: string): Promise<SendResult> {
  try {
    await navigator.clipboard.writeText(body);
    return "copied";
  } catch {
    return "cancelled";
  }
}

export async function shareMessage(message: Message, attachment?: Attachment): Promise<SendResult> {
  const file = attachment ? attachmentFile(attachment) : null;
  const data: ShareData = { title: message.subject, text: message.body };
  if (file && navigator.canShare?.({ files: [file] })) data.files = [file];
  if (!navigator.share) return copy(message.body);
  try {
    await navigator.share(data);
    return "shared";
  } catch (reason) {
    return reason instanceof DOMException && reason.name === "AbortError" ? "cancelled" : copy(message.body);
  }
}

export async function sendMessage(student: Student, message: Message, attachment?: Attachment): Promise<SendResult> {
  const to = contactOf(student);
  if (student.channel === "share") return shareMessage(message, attachment);
  if (!to && student.channel !== "viber") return "missing";
  if (student.channel === "email") {
    open(`mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.body)}`);
    return "opened";
  }
  if (student.channel === "sms") {
    const joiner = Capacitor.getPlatform() === "ios" || /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ? "&" : "?";
    open(`sms:${to}${joiner}body=${encodeURIComponent(message.body)}`);
    return "opened";
  }
  // Viber can prefill text only through its forward screen, where the contact is picked.
  await copy(message.body);
  open(`viber://forward?text=${encodeURIComponent(message.body)}`);
  return "opened";
}
