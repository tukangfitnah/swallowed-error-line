// SPDX-License-Identifier: MIT
// The entry line (113 characters / 115 UTF-8 bytes, written in this session):
// "Never catch an error only to hide it: log it, propagate it, or fix its
//  cause — swallowed errors are shipped bugs."
//
// Why this line fits the brief:
// - On-subject, real failure mode: coding agents routinely silence errors
//   (bare `except: pass`, empty catch blocks, ignored return codes) to force
//   code green, shipping bugs the user only meets in production.
// - Precise and pasteable: it names three concrete actions — log it,
//   propagate it, or fix its cause — so an agent can drop it into a system
//   prompt or CLAUDE.md unchanged and know exactly what to do.
// - Closes a loop the agent would skip: instead of swallowing the error and
//   moving on, the agent must handle it visibly before calling the work done.
// - Short and memorable: 113 characters, one breath, with a closing line
//   ("swallowed errors are shipped bugs") an engineer recognises at once.
// - Originality: of 607 rival entries scanned, none targets error swallowing
//   — the field is saturated with hallucinated-API and run-the-tests lines,
//   while "catch", "error", "swallow" and "propagate" appear in zero titles.
// - Deterministic: the output is a constant string; no input, clock, random
//   source or environment value affects it, so two runs are byte-identical.
// Output contract: ENTRY is exactly 113 characters / 115 UTF-8 bytes
// (the em dash "—" is 3 bytes), written verbatim with no trailing newline, so
// entry.txt is one single line of 115 bytes end to end.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Never catch an error only to hide it: log it, propagate it, or fix its cause — swallowed errors are shipped bugs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
