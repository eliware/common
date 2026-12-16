function classifyDirectoryInput(input) {
  return typeof input === "string" ? "directory" : "import-meta";
}

export default classifyDirectoryInput;
