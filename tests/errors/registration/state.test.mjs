import createRegistrationState from "../../../src/errors/registration/state.mjs";

test("creates empty registration data", () => {
  const state = createRegistrationState();
  expect(state).toEqual({ removed: false, ready: false });
});
