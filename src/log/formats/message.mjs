import { safeSerialize } from "../../redact/index.mjs";

function serializeMessage(message, redact) {
  if (typeof message === "string") return message;

  try {
    return JSON.stringify(safeSerialize(message, redact));
  } catch {
    return "[Unserializable]";
  }
}

export default serializeMessage;
