import { safeSerialize } from "../../redact/index.mjs";
import serializeMessage from "./message.mjs";

const textFormat =
  (redact) =>
  ({ level, message, ...meta }) => {
    const messageText = serializeMessage(message, redact);
    let output = `[${typeof level === "string" ? level.toUpperCase() : "INFO"}] ${messageText}`;
    const safeMeta = safeSerialize(meta, redact);
    const keys = Object.keys(safeMeta);
    if (keys.length > 0) {
      try {
        output += " " + JSON.stringify(safeMeta);
      } catch {
        output += " [Unserializable]";
      }
    }
    return output;
  };

export default textFormat;
