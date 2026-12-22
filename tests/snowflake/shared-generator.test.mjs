import generate from "../../src/snowflake/shared-generator.mjs";
import { generate as publicGenerate, snowflake } from "../../src/snowflake/index.mjs";

test("shares the generator with the public aliases", () => {
  expect(publicGenerate).toBe(generate);
  expect(snowflake).toBe(generate);
});
