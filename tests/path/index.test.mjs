import defaultPath, * as api from "../../src/path/index.mjs";

test("root entrypoint exposes the complete public API", () => {
  expect(defaultPath).toBe(api.path);
  expect(Object.keys(api).sort()).toEqual([
    "createPathHelpers",
    "default",
    "fileUrlToPath",
    "getCurrentDirname",
    "getCurrentFilename",
    "path",
    "pathUrl",
    "relativePath",
    "resolvePath",
  ]);
});
