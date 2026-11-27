function createChildLoggerWrapper(original, target, patchLoggerLevels) {
  return (...args) => patchLoggerLevels(original.apply(target, args));
}

export default createChildLoggerWrapper;
