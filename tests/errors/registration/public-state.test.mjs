import createRegistrationState from "../../../src/errors/registration/state.mjs";
import createRegistrationPublicState from "../../../src/errors/registration/public-state.mjs";

test("exposes registration values as read-only properties", () => {
  const registration = createRegistrationPublicState(createRegistrationState());
  expect(registration).toEqual({ removed: false, ready: false });
  expect(Reflect.set(registration, "ready", true)).toBe(false);
  expect(Reflect.set(registration, "removed", true)).toBe(false);
  expect(registration).toEqual({ removed: false, ready: false });
});
