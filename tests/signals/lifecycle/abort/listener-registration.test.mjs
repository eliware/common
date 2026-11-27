import { jest } from "@jest/globals";
import createAbortListenerRegistration from "../../../../src/signals/lifecycle/abort/listener-registration.mjs";

test("attaches and removes the registered abort listener", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  const registration = createAbortListenerRegistration({ signal, onAbort: jest.fn() });

  registration.attach();
  registration.remove();

  const [, listener, options] = signal.addEventListener.mock.calls[0];
  expect(options).toEqual({ once: true });
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", listener);
});
