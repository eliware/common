import { jest } from "@jest/globals";

function createProcessEventSource() {
  const registered = new Map();
  const processObj = {};
  const attach = (event, listener) => {
    const listeners = registered.get(event) ?? [];
    listeners.push(listener);
    registered.set(event, listeners);
  };
  const detach = (event, listener) => {
    const listeners = registered.get(event) ?? [];
    registered.set(
      event,
      listeners.filter((candidate) => candidate !== listener),
    );
  };
  processObj.on = jest.fn(attach);
  processObj.off = jest.fn(detach);
  processObj.listeners = jest.fn((event) => [...(registered.get(event) ?? [])]);
  processObj.attach = attach;
  processObj.detach = detach;
  processObj.exit = jest.fn();
  return processObj;
}

export default createProcessEventSource;
