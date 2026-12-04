import createRegistrationState from "../../../src/errors/registration/state.mjs";

test("creates empty registration data", () => {
  const state = createRegistrationState();
  expect(state).toEqual({ removed: false, ready: false });
  expect(Reflect.set(state, "ready", true)).toBe(false);
  expect(Reflect.set(state, "removed", true)).toBe(false);
  expect(state).toEqual({ removed: false, ready: false });
});
