function validateProcessObject(processObj) {
  if (typeof processObj.on !== "function")
    throw new TypeError("processObj must provide an on method");
  if (typeof processObj.off !== "function")
    throw new TypeError("processObj must provide an off method");
  if (typeof processObj.listeners !== "function")
    throw new TypeError("processObj must provide a listeners method");
  return "off";
}

export default validateProcessObject;
