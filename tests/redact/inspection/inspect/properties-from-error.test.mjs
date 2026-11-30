import { expect, test } from "@jest/globals";
import inspectErrorProperties from "../../../../src/redact/inspection/inspect/properties-from-error.mjs";

test("returns inspected entries with values and enumerable key lookup", () => {
  const error = Object.assign(new Error("failed"), { detail: "visible", extra: "hidden" });
  const inspected = inspectErrorProperties(error, 1);

  expect(inspected.entries).toEqual([["detail", "visible"]]);
  expect(inspected.values.get("detail")).toBe("visible");
  expect(inspected.enumerableKeys.has("detail")).toBe(true);
  expect(inspected.truncated).toBe(true);
});

test("returns inspection failures without partial entries", () => {
  const error = new Proxy(new Error("failed"), {
    ownKeys() {
      throw new Error("blocked");
    },
  });

  expect(inspectErrorProperties(error)).toMatchObject({
    entries: [],
    failed: true,
    truncated: false,
  });
});
