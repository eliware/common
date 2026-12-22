function validEntries(entries, throwOnError = false) {
  try {
    return entries.every(
      (entry) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        typeof entry[0] === "string" &&
        typeof entry[1] === "string",
    );
  } catch (error) {
    if (throwOnError) throw error;
    return false;
  }
}

export default validEntries;
