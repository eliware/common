import { fileURLToPath } from "url";
import { dirname as pathDirname } from "path";
import getCurrentFilename from "../../../src/path/current/filename.mjs";

const testDir = pathDirname(fileURLToPath(import.meta.url));

test("getCurrentFilename resolves module URLs and preserves directory strings", () => {
  expect(
    getCurrentFilename(import.meta)
      .replace(/\\/g, "/")
      .endsWith("/filename.test.mjs"),
  ).toBe(true);
  expect(getCurrentFilename(testDir)).toBe(testDir);
});

test("getCurrentFilename rejects missing and non-file module URLs", () => {
  expect(() => getCurrentFilename()).toThrow("Cannot determine current filename");
  expect(() => getCurrentFilename({})).toThrow("Cannot determine current filename");
  expect(() => getCurrentFilename({ url: "https://example.com/module.mjs" })).toThrow();
});
