import setRegistrationReady from "../../../../src/errors/registration/update/ready.mjs";
import createRegistrationState from "../../../../src/errors/registration/state.mjs";

test("updates read-only ready state", () => {
  const state = createRegistrationState();
  setRegistrationReady(state, true);
  expect(state.ready).toBe(true);
});

test("updates plain ready state", () => {
  const state = { ready: false };
  setRegistrationReady(state, true);
  expect(state.ready).toBe(true);
});
