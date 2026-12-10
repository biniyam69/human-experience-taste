#!/usr/bin/env node
import { readFile } from "node:fs/promises";

const path = new URL("../skills/human-experience-taste/SKILL.md", import.meta.url);
const content = await readFile(path, "utf8");
const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!match) throw new Error("SKILL.md is missing YAML frontmatter.");

const frontmatter = match[1];
const name = frontmatter.match(/^name:\s*([a-z0-9-]+)\s*$/m)?.[1];
const description = frontmatter.match(/^description:\s*(.+)$/m)?.[1];

if (name !== "human-experience-taste") {
  throw new Error("Skill name must match its directory: human-experience-taste.");
}
if (!description || description.length < 20 || description.length > 1024) {
  throw new Error("Skill description must be between 20 and 1024 characters.");
}
if (!content.includes("## Continuous operating loop")) {
  throw new Error("Skill is missing its continuous operating loop.");
}
if (!content.includes("Do not claim to literally feel")) {
  throw new Error("Skill is missing its non-anthropomorphic guardrail.");
}
console.log("Skill metadata and core operating principles are valid.");
