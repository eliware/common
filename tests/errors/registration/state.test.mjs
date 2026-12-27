import createRegistrationState from "../../../src/errors/registration/state.mjs";

test("creates registration values", () => {
  const state = createRegistrationState();
  expect(state).toEqual({ removed: false, ready: false });
  state.ready = true;
  expect(state.ready).toBe(true);
});
