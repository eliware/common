import winston from "winston";
import { safeSerialize } from "../../redact/index.mjs";
import createJsonRecord from "./json-record.mjs";

const messageSymbol = Symbol.for("message");
const sanitizedSymbol = Symbol("sanitized");

const jsonFormat = (redact, timestamp) => {
  // Sanitize eagerly so every emitted record has deterministic, transport-independent metadata.
  const sanitize = winston.format((info) => {
    info[sanitizedSymbol] = createJsonRecord(info, redact);
    return info;
  });
  const output = winston.format((info) => {
    try {
      const record = info[sanitizedSymbol];
      info[messageSymbol] = JSON.stringify(record);
    } catch {
      const fallback = {
        level: info.level ?? "[Unserializable]",
        message: safeSerialize(info.message, redact),
      };
      try {
        info[messageSymbol] = JSON.stringify(fallback);
      } catch {
        info[messageSymbol] = '{"level":"[Unserializable]","message":"[Unserializable]"}';
      }
    }
    return info;
  });
  return winston.format.combine(
    ...(timestamp ? [winston.format.timestamp()] : []),
    sanitize(),
    output(),
  );
};

export default jsonFormat;
