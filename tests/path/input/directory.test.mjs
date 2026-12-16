import classifyDirectoryInput from "../../../src/path/input/directory.mjs";

test("classifies directory and import-meta inputs", () => {
  expect(classifyDirectoryInput("C:/work")).toBe("directory");
  expect(classifyDirectoryInput({ url: "file:///work/file.mjs" })).toBe("import-meta");
});
