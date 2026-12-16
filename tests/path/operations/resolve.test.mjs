import resolvePath from "../../../src/path/operations/resolve.mjs";
import { fileURLToPath } from "url";
import { dirname as pathDirname } from "path";

const testDir = pathDirname(fileURLToPath(import.meta.url));

test("resolvePath resolves from the current directory", () => {
  expect(resolvePath(import.meta, "./child/file.txt")).toBe(
    fileURLToPath(new URL("./child/file.txt", import.meta.url)),
  );
  expect(resolvePath(testDir, "..")).toBe(pathDirname(testDir));
});
