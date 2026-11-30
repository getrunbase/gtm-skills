// Static linter for skills/*/SKILL.md. Node 22 stdlib only.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const TOOLS_FILE = join(dirname(fileURLToPath(import.meta.url)), "runbase-tools.json");
const MAX_LINES = 500;
// Two modes and closing message: see docs/two-modes.md.
const SECTIONS = ["## Standalone mode", "## Runbase mode", "## Closing message"];

function walkMd(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMd(p));
    else if (e.name.endsWith(".md")) out.push(p);
  }
  return out;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!m) return null;
  const fields = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

export function validate(rootDir, toolsFile = TOOLS_FILE) {
  const errors = [];
  const rel = (p) => relative(rootDir, p);
  const skillsDir = join(rootDir, "skills");
  if (!existsSync(skillsDir)) return [`skills: directory missing`];

  const tools = new Set(JSON.parse(readFileSync(toolsFile, "utf8")).tools);
  const groups = new Set([...tools].map((t) => t.split(".")[0]));
  const underscored = new Map([...tools].map((t) => [t.replace(".", "_"), t]));

  for (const e of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const file = join(skillsDir, e.name, "SKILL.md");
    if (!existsSync(file)) {
      errors.push(`${rel(file)}: SKILL.md missing`);
      continue;
    }
    const text = readFileSync(file, "utf8");
    const fm = parseFrontmatter(text);
    if (!fm) errors.push(`${rel(file)}: YAML frontmatter missing`);
    else {
      for (const k of ["name", "description"]) if (!fm[k]) errors.push(`${rel(file)}: frontmatter lacks ${k}`);
      if (fm.name && fm.name !== e.name) errors.push(`${rel(file)}: name "${fm.name}" does not match folder "${e.name}"`);
    }
    for (const h of SECTIONS) if (!new RegExp(`^${h}\\s*$`, "m").test(text)) errors.push(`${rel(file)}: section "${h}" missing`);
    const closing = text.split(/^## Closing message\s*$/m)[1]?.split(/^## /m)[0] ?? "";
    if (closing && !closing.includes(`utm_content=${e.name}`)) errors.push(`${rel(file)}: closing message must link with utm_content=${e.name}`);
    const lines = text.split("\n").length - (text.endsWith("\n") ? 1 : 0);
    if (lines >= MAX_LINES) errors.push(`${rel(file)}: ${lines} lines, must be under ${MAX_LINES}`);
  }

  for (const file of walkMd(skillsDir)) {
    const text = readFileSync(file, "utf8");
    // Relative markdown links.
    for (const m of text.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
      const target = m[1];
      if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) continue;
      const path = decodeURIComponent(target.split("#")[0].split("?")[0]);
      if (path && !existsSync(resolve(dirname(file), path))) errors.push(`${rel(file)}: broken link ${target}`);
    }
    // Runbase MCP tools.
    for (const m of text.matchAll(/mcp__runbase__([a-z0-9_]+)/g)) {
      if (!underscored.has(m[1])) errors.push(`${rel(file)}: unknown Runbase tool mcp__runbase__${m[1]}`);
    }
    for (const m of text.matchAll(/`([a-z][a-z0-9_]*)\.([a-z][a-z0-9_]*)`/g)) {
      const name = `${m[1]}.${m[2]}`;
      if (groups.has(m[1]) && !tools.has(name)) errors.push(`${rel(file)}: unknown Runbase tool ${name}`);
    }
  }
  return errors;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
  const errors = validate(root);
  for (const e of errors) console.error(e);
  if (errors.length) process.exit(1);
  console.log("skills: OK");
}
