import selectArrayProperties from "../../../../../../src/redact/structured/redact/array/property/selection.mjs";
import normalizePolicy from "../../../../../../src/redact/policy/normalize-policy.mjs";
import { DEFAULT_LIMITS } from "../../../../../../src/redact/limits/default-limits.mjs";

test("selects enumerable named properties within the shared key limit", () => {
  const input = [];
  input.label = "visible";
  input.token = "secret";

  const result = selectArrayProperties(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 1 },
    0,
  );

  expect(result.properties).toHaveLength(1);
  expect(result.properties[0].key).toBe("label");
  expect(result.truncated).toBe(true);
});

test("reports a failed property enumeration as truncated", () => {
  const input = new Proxy([], {
    ownKeys() {
      throw new Error("blocked");
    },
  });

  expect(selectArrayProperties(input, normalizePolicy(), DEFAULT_LIMITS, 0)).toEqual({
    properties: [],
    truncated: true,
  });
});
