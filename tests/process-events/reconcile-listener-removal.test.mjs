import reconcileListenerRemoval from "../../src/process-events/reconcile-listener-removal.mjs";

test("accepts a listener that the removal operation detached", () => {
  reconcileListenerRemoval({
    processObj: { listeners: () => [] },
    event: "warning",
    handler: () => {},
    removal: { failed: false },
  });
});
