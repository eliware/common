import { safeSerialize } from "../../redact/index.mjs";

function createJsonRecord(info, redact) {
  const { level, message } = info;
  const splatMetadata = (info[Symbol.for("splat")] ?? []).flatMap((entry) =>
    entry && typeof entry === "object" ? Object.entries(entry) : [],
  );
  const infoMetadata = Object.entries(info).filter(([key]) => key !== "level" && key !== "message");
  const metadata = Object.fromEntries([...splatMetadata, ...infoMetadata]);
  const safeMessage = typeof message === "string" ? message : safeSerialize(message, redact);
  const safeMetadata = safeSerialize(metadata, redact);
  const hasReservedField =
    Object.hasOwn(safeMetadata, "level") || Object.hasOwn(safeMetadata, "message");
  return hasReservedField
    ? { level, message: safeMessage, metadata: safeMetadata }
    : { level, message: safeMessage, ...safeMetadata };
}

export default createJsonRecord;
