import createEventState from "../../../src/errors/registration/events.mjs";

test("creates empty event tracking sets", () => {
  const state = createEventState();
  expect(state.fired.size).toBe(0);
  expect(state.detachedEvents.size).toBe(0);
  expect(state.addedEvents.size).toBe(0);
});
