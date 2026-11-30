import removeProcessListener from "../../../errors/cleanup/listener.mjs";

function removeSignalListener({ processObj, event, handler }) {
  return removeProcessListener({
    processObj,
    remove: "off",
    event,
    handler,
    allowMissing: true,
  });
}

export default removeSignalListener;
