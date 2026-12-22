import selectAttachmentMode from "../../../src/errors/registration/attachment-mode.mjs";

test("selects once when the event source supports it", () => {
  expect(selectAttachmentMode({ once() {} }, true)).toEqual({ add: "once", oneShot: true });
});

test("uses on when once is unavailable or disabled", () => {
  expect(selectAttachmentMode({}, true)).toEqual({ add: "on", oneShot: true });
  expect(selectAttachmentMode({ once() {} }, false)).toEqual({ add: "on", oneShot: false });
});
