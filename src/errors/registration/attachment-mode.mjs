function selectAttachmentMode(processObj, once) {
  return {
    add: once && typeof processObj.once === "function" ? "once" : "on",
    oneShot: once,
  };
}

export default selectAttachmentMode;
