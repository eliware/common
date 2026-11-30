import inspectEntries from "./entries.mjs";

function inspectErrorProperties(error, maxKeys = Infinity) {
  const inspected = inspectEntries(error, maxKeys);
  if (inspected.failed) return inspected;
  return {
    ...inspected,
    values: new Map(inspected.entries),
    enumerableKeys: new Set(inspected.keys),
  };
}

export default inspectErrorProperties;
