import validateSupportedEvents from "../../../src/errors/validation/unsupported-events.mjs";

test("rejects selections with no supported events", () => {
  expect(() => validateSupportedEvents(["invalid"])).toThrow(
    "events must include at least one supported process event",
  );
});

test("reports unsupported values in a mixed selection", () => {
  expect(() => validateSupportedEvents(["warning", "invalid"])).toThrow(
    "Unsupported process event(s): invalid",
  );
});
