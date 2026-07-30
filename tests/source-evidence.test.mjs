import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

test("README records the verified SSN Mexican seismic RSS feed evidence", () => {
  assert.match(readme, /Direct feed URL:\s*http:\/\/www\.ssn\.unam\.mx\/rss\/ultimos-sismos\.xml/);
  assert.match(readme, /Source type:\s*RSS 2\.0/i);
  assert.match(readme, /HTTP status:\s*200/);
  assert.match(readme, /Content-Type:\s*application\/xml/i);
  assert.match(readme, /Últimos sismos registrados por el SSN/);
  assert.match(readme, /4\.1, 108 km al SUROESTE de\s+CD HIDALGO, CHIS/);
  assert.match(readme, /2026-07-29 20:41:20/);
});
