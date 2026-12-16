import { fileURLToPath } from "url";

const getCurrentFilename = (metaOrDir) => {
  if (typeof metaOrDir === "string") return metaOrDir;
  if (metaOrDir && metaOrDir.url) return fileURLToPath(metaOrDir.url);
  throw new Error(
    "Cannot determine current filename: provide import.meta, __dirname, or run in Node.js environment with __filename.",
  );
};

export default getCurrentFilename;
