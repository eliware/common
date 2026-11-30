function isAlreadyAborted(signal) {
  return Boolean(signal?.aborted);
}

export default isAlreadyAborted;
