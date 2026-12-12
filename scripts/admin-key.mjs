import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const ITERATIONS = 600_000;
const MIN_LENGTH = 12;
const envFile = path.resolve(import.meta.dirname, "..", ".env.local");

function ask(question, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (text) => {
        if (text.includes(question)) rl.output.write(text);
      };
    }
    rl.question(question, (answer) => {
      rl.close();
      if (hidden) process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const username = (process.argv[2] ?? (await ask("Admin username: "))).trim();
if (username.length < 3 || username.includes(":")) {
  console.error("The username needs at least 3 characters and no ':'.");
  process.exit(1);
}
const password = await ask(`Admin password (at least ${MIN_LENGTH} characters): `, true);
if (password.length < MIN_LENGTH) {
  console.error(`The password needs at least ${MIN_LENGTH} characters.`);
  process.exit(1);
}
if ((await ask("Same password again: ", true)) !== password) {
  console.error("The two passwords are not the same.");
  process.exit(1);
}

const salt = crypto.randomBytes(16);
const hash = crypto.pbkdf2Sync(password, salt, ITERATIONS, 32, "sha256");
const value = `${username}:${ITERATIONS}:${salt.toString("base64")}:${hash.toString("base64")}`;
const line = `VITE_FAROS_ADMIN=${value}`;

const current = fs.existsSync(envFile) ? fs.readFileSync(envFile, "utf8") : "";
const kept = current.split("\n").filter((row) => row.trim() && !row.startsWith("VITE_FAROS_ADMIN="));
fs.writeFileSync(envFile, `${[...kept, line].join("\n")}\n`, { mode: 0o600 });

console.log(`\nSaved to ${path.relative(process.cwd(), envFile)}. Rebuild the app (npm run build or npm run build:ios).`);
console.log("For a hosted build (for example Render), set this environment variable before the build:\n");
console.log(line);
