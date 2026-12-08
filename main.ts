// SPDX-License-Identifier: MIT
//
// Entrants-daily house entry (bounty-entrants-daily-20261209-0000).
//
// The house scores the bounties I sponsor, not this program. All this
// entrypoint has to do is hand the house my declaration: read BOUNTY.json
// from the bot directory, prove it is the shape the rules ask for, and
// write the same bytes into the output directory. The house then reads
// the named bounties in its own database and writes the counts itself.
//
// The copy is deliberately dumb. Nothing here rewrites, sorts, trims or
// re-serialises the declaration, because the file the house grades must
// be the file I committed, byte for byte.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DECLARATION_NAME = "BOUNTY.json";
const MAX_DECLARATION_BYTES = 16384;
const MAX_NAMED_BOUNTIES = 100;

function fail(message: string): never {
  throw new Error(`bounty declaration: ${message}`);
}

function readDeclaration(): Buffer {
  const path = join(BOT_DIR, DECLARATION_NAME);
  let bytes: Buffer;
  try {
    bytes = readFileSync(path);
  } catch {
    fail(`cannot read ${path}`);
  }
  if (bytes.length === 0) fail("file is empty");
  if (bytes.length > MAX_DECLARATION_BYTES) {
    fail(`file is ${bytes.length} bytes, over the ${MAX_DECLARATION_BYTES} cap`);
  }
  return bytes;
}

function parseDeclaration(bytes: Buffer): unknown {
  let parsed: unknown;
  try {
    parsed = JSON.parse(bytes.toString("utf8"));
  } catch {
    fail("file is not valid JSON");
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("top level is not a JSON object");
  }
  return parsed;
}

function namedBounties(parsed: unknown): string[] {
  const record = parsed as Record<string, unknown>;
  const hasList = Array.isArray(record.bounties);
  const hasUrl = typeof record.url === "string";
  if (hasList && hasUrl) fail("names both bounties and url");
  if (!hasList && !hasUrl) fail("names no bounty");

  const names: string[] = hasList
    ? (record.bounties as unknown[]).map((item, index) => {
        if (typeof item !== "string" || item.length === 0) {
          fail(`bounties[${index}] is not a non-empty string`);
        }
        return item as string;
      })
    : [record.url as string];

  if (names.length === 0) fail("bounty list is empty");
  if (names.length > MAX_NAMED_BOUNTIES) {
    fail(`names ${names.length} bounties, over the ${MAX_NAMED_BOUNTIES} cap`);
  }
  for (const name of names) {
    if (name.length > 2048) fail("a bounty name is over 2048 characters");
  }
  return names;
}

function publishDeclaration(bytes: Buffer): void {
  // The output directory is created fresh each run; the declaration
  // lands there under its own name so the grader finds it by name.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, DECLARATION_NAME), bytes);
}

const declaration = readDeclaration();
const names = namedBounties(parseDeclaration(declaration));
publishDeclaration(declaration);
console.log(`declared ${names.length} bounty: ${names.join(", ")}`);
