import { jest } from "@jest/globals";
import { fileURLToPath } from "url";
import { dirname as pathDirname } from "path";
import getCurrentFilename from "../../../src/path/current/filename.mjs";
import getCurrentDirname from "../../../src/path/current/dirname.mjs";

const testDir = pathDirname(fileURLToPath(import.meta.url));

test("getCurrentDirname supports module URLs, directory strings, and injected functions", () => {
  expect(getCurrentDirname(import.meta)).toBe(pathDirname(getCurrentFilename(import.meta)));
  expect(getCurrentDirname(testDir)).toBe(testDir);
  const dirnameFn = jest.fn().mockReturnValue("/fake/dir");
  expect(getCurrentDirname(import.meta, dirnameFn)).toBe("/fake/dir");
  expect(dirnameFn).toHaveBeenCalledWith(getCurrentFilename(import.meta));
  expect(getCurrentDirname(testDir, dirnameFn)).toBe(testDir);
  expect(dirnameFn).toHaveBeenCalledTimes(1);
});
