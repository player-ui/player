// Small helpers for running commands and talking to the user. Shared by
// publish.mjs and github-helpers.mjs.
/* eslint-disable no-undef */
import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline/promises";

export function fail(...lines) {
  console.error(lines.join("\n"));
  process.exit(1);
}

export const capture = (cmd, args, input) =>
  execFileSync(cmd, args, {
    encoding: "utf8",
    input,
    stdio: ["pipe", "pipe", "pipe"],
  }).trim();

// The command is split on spaces, so no argument can contain one. Anything
// longer goes in through stdin.
export const gh = (command, input) => capture("gh", command.split(" "), input);

export const errorText = (error) =>
  String(error.stderr ?? error.message).trim();

export async function confirm(question) {
  if (!process.stdin.isTTY) return false;
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(question);
  rl.close();
  return /^y(es)?$/i.test(answer.trim());
}

// Prints lines between rows of "!" so a question that follows is hard to miss.
export function warnBanner(...lines) {
  const bar = "!".repeat(72);
  console.warn(["", bar, ...lines, bar, ""].join("\n"));
}
