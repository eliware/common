const validateOptions = ({ processObj, shutdownHook, signal }) => {
  if (!processObj || typeof processObj.on !== "function") {
    throw new TypeError("processObj.on must be a function");
  }
  if (typeof processObj.off !== "function") {
    throw new TypeError("processObj.off must be a function");
  }
  if (typeof processObj.listeners !== "function") {
    throw new TypeError("processObj.listeners must be a function");
  }
  if (shutdownHook !== undefined && typeof shutdownHook !== "function") {
    throw new TypeError("shutdownHook must be a function");
  }
  if (signal !== undefined) {
    if (!signal || typeof signal.addEventListener !== "function") {
      throw new TypeError("signal must provide addEventListener");
    }
    if (typeof signal.removeEventListener !== "function") {
      throw new TypeError("signal must provide removeEventListener");
    }
  }
};

export default validateOptions;
