import removeProcessListener from "../../../errors/cleanup/listener.mjs";

function removeSignalListener({ processObj, event, handler, markDetached }) {
  return removeProcessListener({
    processObj,
    remove: "off",
    event,
    handler,
    markDetached,
    allowMissing: true,
  });
}

export default removeSignalListener;
