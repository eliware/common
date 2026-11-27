import serializeMessage from "../../../src/log/formats/message.mjs";

test("preserves string messages", () => {
  expect(serializeMessage("hello", { keys: [] })).toBe("hello");
});

test("serializes non-string messages safely", () => {
  expect(serializeMessage({ token: "secret", visible: true }, { keys: ["token"] })).toBe(
    '{"token":"[REDACTED]","visible":true}',
  );
});

test("uses a safe fallback when message serialization fails", () => {
  const original = JSON.stringify;
  JSON.stringify = () => {
    throw new Error("stringify");
  };
  try {
    expect(serializeMessage({ value: 2 }, { keys: [] })).toBe("[Unserializable]");
  } finally {
    JSON.stringify = original;
  }
});
