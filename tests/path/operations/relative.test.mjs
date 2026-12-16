import relativePath from "../../../src/path/operations/relative.mjs";
import { fileURLToPath } from "url";
import { dirname as pathDirname, join as pathJoin } from "path";

const testDir = pathDirname(fileURLToPath(import.meta.url));

test("relativePath resolves from the current directory", () => {
  expect(relativePath(import.meta, "./child/file.txt")).toBe(pathJoin("child", "file.txt"));
  expect(relativePath(testDir, "..")).toBe("..");
});
