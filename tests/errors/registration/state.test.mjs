import createRegistrationState from "../../../src/errors/registration/state.mjs";

test("creates empty registration data", () => {
  const state = createRegistrationState();
  expect(state).toEqual({ removed: false, ready: false });
  expect(Reflect.set(state, "ready", true)).toBe(false);
  expect(Reflect.set(state, "removed", true)).toBe(false);
  expect(state).toEqual({ removed: false, ready: false });
  createRegistrationState.setRegistrationReady(state, true);
  createRegistrationState.setRegistrationRemoved(state, true);
  expect(state).toEqual({ removed: true, ready: true });
});

test("updates plain registration objects", () => {
  const state = { removed: false, ready: false };
  createRegistrationState.setRegistrationReady(state, true);
  createRegistrationState.setRegistrationRemoved(state, true);
  expect(state).toEqual({ removed: true, ready: true });
});
