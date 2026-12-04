import registrationStateUpdates from "../../../src/errors/registration/state-updates.mjs";
import createRegistrationState from "../../../src/errors/registration/state.mjs";

test("updates read-only registration state", () => {
  const state = createRegistrationState();
  registrationStateUpdates.setRegistrationReady(state, true);
  registrationStateUpdates.setRegistrationRemoved(state, true);
  expect(state).toEqual({ removed: true, ready: true });
});

test("updates plain registration objects", () => {
  const state = { removed: false, ready: false };
  registrationStateUpdates.setRegistrationReady(state, true);
  registrationStateUpdates.setRegistrationRemoved(state, true);
  expect(state).toEqual({ removed: true, ready: true });
});
