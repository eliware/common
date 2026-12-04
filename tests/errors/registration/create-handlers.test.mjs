import { expect, jest, test } from "@jest/globals";
import createRegistrationHandlers from "../../../src/errors/registration/create-handlers.mjs";

test("assembles registration state and event handlers", () => {
  const created = createRegistrationHandlers({
    selected: ["warning"],
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    oneShot: false,
    add: "on",
  });

  expect(created.registration).toMatchObject({ removed: false, ready: false });
  expect(created.eventState.fired).toBeInstanceOf(Set);
  expect(created.eventState.detachedEvents).toBeInstanceOf(Set);
  expect(created.eventState.addedEvents).toBeInstanceOf(Set);
  expect(created.handlers.warning).toEqual(expect.any(Function));
  expect(created.setupState.isSetupComplete()).toBe(false);
});
