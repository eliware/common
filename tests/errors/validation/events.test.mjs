import normalizeEvents from "../../../src/errors/validation/events.mjs";

test("uses supported defaults and removes duplicate events", () => {
  expect(normalizeEvents()).toEqual(["uncaughtException", "unhandledRejection", "warning"]);
  expect(normalizeEvents(["warning", "warning"])).toEqual(["warning"]);
});

test("rejects malformed or empty event selections", () => {
  expect(() => normalizeEvents("warning")).toThrow("events must be an array");
  expect(() => normalizeEvents([])).toThrow("at least one");
});
