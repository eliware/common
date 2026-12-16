import { PROCESS_MASK, WORKER_MASK } from "../../../src/snowflake/constants.mjs";
import validatePart from "../../../src/snowflake/validation/part.mjs";

test("validates identity parts and accepts BigInts", () => {
  expect(validatePart(3n, "workerId", WORKER_MASK)).toBe(3n);
  expect(() => validatePart(-1, "processId", PROCESS_MASK)).toThrow(RangeError);
  expect(() => validatePart(32, "workerId", WORKER_MASK)).toThrow(RangeError);
});
