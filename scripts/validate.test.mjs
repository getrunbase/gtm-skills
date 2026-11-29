import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validate } from "./validate.mjs";

function fixture(skills) {
  const root = mkdtempSync(join(tmpdir(), "skills-"));
  for (const [path, content] of Object.entries(skills)) {
    const p = join(root, "skills", path);
    mkdirSync(join(p, ".."), { recursive: true });
    writeFileSync(p, content);
  }
  return root;
}

const ok = (name, body = "") => `---\nname: ${name}\ndescription: Does a thing.\n---\n# Title\n${body}\n`;

test("valid skill passes", () => {
  const root = fixture({
    "demo/SKILL.md": ok("demo", "See [ref](references/a.md). Use `workflows.create`, mcp__runbase__records_upsert_batch and `package.json`."),
    "demo/references/a.md": "Back to [skill](../SKILL.md) and [site](https://example.com).",
  });
  assert.deepEqual(validate(root), []);
});

test("missing frontmatter", () => {
  const errs = validate(fixture({ "demo/SKILL.md": "# No frontmatter\n" }));
  assert.match(errs.join("\n"), /frontmatter missing/);
});

test("frontmatter lacks name and description", () => {
  const errs = validate(fixture({ "demo/SKILL.md": "---\ntitle: x\n---\n" })).join("\n");
  assert.match(errs, /lacks name/);
  assert.match(errs, /lacks description/);
});

test("name differs from folder", () => {
  const errs = validate(fixture({ "demo/SKILL.md": ok("other") }));
  assert.match(errs.join("\n"), /does not match folder/);
});

test("too many lines", () => {
  const errs = validate(fixture({ "demo/SKILL.md": ok("demo", "x\n".repeat(500)) }));
  assert.match(errs.join("\n"), /lines, must be under 500/);
});

test("broken relative link in any md", () => {
  const errs = validate(fixture({ "demo/SKILL.md": ok("demo"), "demo/references/a.md": "[x](missing.md)" }));
  assert.match(errs.join("\n"), /references\/a\.md: broken link missing\.md/);
});

test("unknown Runbase tools", () => {
  const errs = validate(fixture({ "demo/SKILL.md": ok("demo", "`workflows.explode` and mcp__runbase__records_nuke") })).join("\n");
  assert.match(errs, /unknown Runbase tool workflows\.explode/);
  assert.match(errs, /unknown Runbase tool mcp__runbase__records_nuke/);
});
