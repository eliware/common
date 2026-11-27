import processBoundaryRedaction from "../../../../src/redact/text/boundary/process.mjs";

test("prepares boundary input and finalizes transformed output", () => {
  const result = processBoundaryRedaction(
    "value",
    { maxOutputLength: 10 },
    (input, secrets, limit) => {
      expect(input).toBe("value");
      expect(secrets).toEqual([]);
      expect(limit).toBe(10);
      return input.toUpperCase();
    },
  );
  expect(result).toBe("VALUE");
});
