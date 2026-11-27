import registerHandlers from "../../src/errors/registration.mjs";

test("uses process and logger defaults when options omit them", () => {
  const registration = registerHandlers();
  expect(registration.removeHandlers).toEqual(expect.any(Function));
  registration.removeHandlers();
});
