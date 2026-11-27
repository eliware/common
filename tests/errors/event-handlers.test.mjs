import { jest } from "@jest/globals";
import createEventHandlers from "../../src/errors/event-handlers.mjs";
import createRegistrationState from "../../src/errors/registration/state.mjs";
import createEventState from "../../src/errors/registration/events.mjs";
import createRegistrationSetupState from "../../src/errors/registration/setup-state.mjs";

test("creates handlers for selected process events", () => {
  const registration = createRegistrationState();
  const eventState = createEventState();
  const log = { error: jest.fn(), warn: jest.fn(), debug: jest.fn() };
  const handlers = createEventHandlers({
    selected: ["warning", "unhandledRejection"],
    log,
    oneShot: false,
    add: "on",
    registration,
    eventState,
    setupState: createRegistrationSetupState(),
  });
  expect(Object.keys(handlers)).toEqual(["warning", "unhandledRejection"]);
  expect(handlers.warning).toEqual(expect.any(Function));
  expect(handlers.unhandledRejection).toEqual(expect.any(Function));
});

test("returns an empty handler map for an empty selection", () => {
  expect(
    createEventHandlers({
      selected: [],
      log: { error: jest.fn(), warn: jest.fn(), debug: jest.fn() },
      oneShot: false,
      add: "on",
      registration: createRegistrationState(),
      eventState: createEventState(),
      setupState: createRegistrationSetupState(),
    }),
  ).toEqual({});
});
