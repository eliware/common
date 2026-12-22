import readPropertyValue from "../../../../../../src/redact/structured/redact/array/property/value.mjs";

test("reads data descriptors and omits function values", () => {
  expect(readPropertyValue({}, "label", { value: "text" }, false)).toEqual({
    propertyValue: "text",
    omit: false,
  });
  const fn = () => {};
  expect(readPropertyValue({}, "label", { value: fn }, false)).toEqual({
    propertyValue: fn,
    omit: true,
  });
});

test("reads nonsensitive accessors and skips sensitive values", () => {
  const input = {
    get label() {
      return "text";
    },
  };
  const descriptor = Object.getOwnPropertyDescriptor(input, "label");
  expect(readPropertyValue(input, "label", descriptor, false)).toEqual({
    propertyValue: "text",
    omit: false,
  });
  expect(readPropertyValue(input, "label", descriptor, true)).toEqual({
    propertyValue: undefined,
  });
});
