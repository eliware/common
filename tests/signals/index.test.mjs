import registerSignalsDefault, {
  registerSignals as registerSignalsNamed,
} from "../../src/signals/index.mjs";
import registerSignalsImplementation from "../../src/signals/register.mjs";
import { expect, test } from "@jest/globals";

test("re-exports the registration implementation as default and named values", () => {
  expect(registerSignalsDefault).toBe(registerSignalsNamed);
  expect(registerSignalsDefault).toBe(registerSignalsImplementation);
});
