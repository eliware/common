import inspectEntries from "../entries.mjs";

function inspectErrorProperties(error, maxKeys = Infinity, shouldSkipValue) {
  const inspected = inspectEntries(error, maxKeys, shouldSkipValue);
  if (inspected.failed) return inspected;
  return {
    ...inspected,
    values: new Map(inspected.entries),
    enumerableKeys: new Set(inspected.keys),
  };
}

export default inspectErrorProperties;
