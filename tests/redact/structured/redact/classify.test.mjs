import classifyValue from "../../../../src/redact/structured/redact/classify.mjs";

test("classifies arrays, errors, and plain objects", () => {
  expect(classifyValue([])).toEqual({ isArray: true, isError: false, failed: false });
  expect(classifyValue(new Error("failed"))).toEqual({
    isArray: false,
    isError: true,
    failed: false,
  });
  expect(classifyValue({})).toEqual({ isArray: false, isError: false, failed: false });
});

test("reports hostile proxies and preserves an array classification when possible", () => {
  const revoked = Proxy.revocable({}, {});
  revoked.revoke();
  expect(classifyValue(revoked.proxy).failed).toBe(true);
  const array = new Proxy([], {
    getPrototypeOf() {
      throw Error("blocked");
    },
  });
  expect(classifyValue(array)).toEqual({ isArray: true, isError: false, failed: true });
});
