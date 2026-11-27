import { DEFAULT_LIMITS } from "../default-limits.mjs";

function normalizeOutputLimit(configured) {
  const value = configured ?? DEFAULT_LIMITS.maxString;
  return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : DEFAULT_LIMITS.maxString;
}

export default normalizeOutputLimit;
