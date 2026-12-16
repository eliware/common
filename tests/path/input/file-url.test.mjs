import classifyFileUrlInput from "../../../src/path/input/file-url.mjs";

test("classifies file URL objects, strings, and other values", () => {
  expect(classifyFileUrlInput(new URL("file:///work/file.mjs"))).toBe("url-object");
  expect(classifyFileUrlInput("file:///work/file.mjs")).toBe("url-string");
  expect(classifyFileUrlInput(7)).toBe("other");
});
