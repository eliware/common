import registerHandlers from "../../src/errors/registration.mjs";

test("exports a handler registration function", () => {
  expect(registerHandlers).toEqual(expect.any(Function));
});
