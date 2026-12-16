import setRegistrationRemoved from "../../../../src/errors/registration/update/removed.mjs";
import createRegistrationState from "../../../../src/errors/registration/state.mjs";

test("updates read-only removed state", () => {
  const state = createRegistrationState();
  setRegistrationRemoved(state, true);
  expect(state.removed).toBe(true);
});

test("updates plain removed state", () => {
  const state = { removed: false };
  setRegistrationRemoved(state, true);
  expect(state.removed).toBe(true);
});
