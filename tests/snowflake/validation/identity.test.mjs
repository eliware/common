import validateIdentity from "../../../src/snowflake/validation/identity.mjs";

test("validates identity parts", () => {
  expect(validateIdentity(31n, 7n)).toEqual({ worker: 31n, processNumber: 7n });
});
