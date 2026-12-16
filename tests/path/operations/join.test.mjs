import path from "../../../src/path/operations/join.mjs";
import { fileURLToPath } from "url";
import { dirname as pathDirname, join as pathJoin } from "path";

const testDir = pathDirname(fileURLToPath(import.meta.url));

test("path preserves default and named exports and handles directories and segments", () => {
  expect(path("")).toBe(".");
  expect(path(import.meta, "index.mjs")).toBe(pathJoin(testDir, "index.mjs"));
  expect(path(testDir, "index.mjs")).toBe(pathJoin(testDir, "index.mjs"));
  expect(path(testDir)).toBe(testDir);
});
