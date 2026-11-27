import inputClassification from "../../src/path/input-classification.mjs";
const { classifyDirectoryInput, classifyFileUrlInput } = inputClassification;

test("classifies directory and import-meta inputs", () => {
  expect(classifyDirectoryInput("C:/work")).toBe("directory");
  expect(classifyDirectoryInput({ url: "file:///work/file.mjs" })).toBe("import-meta");
});

test("classifies file URL objects, strings, and other values", () => {
  expect(classifyFileUrlInput(new URL("file:///work/file.mjs"))).toBe("url-object");
  expect(classifyFileUrlInput("file:///work/file.mjs")).toBe("url-string");
  expect(classifyFileUrlInput(7)).toBe("other");
});
