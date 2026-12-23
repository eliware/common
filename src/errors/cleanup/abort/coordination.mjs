function createAbortCoordination(abortListener) {
  let adding = true;
  let firedWhileAdding = false;
  return {
    listener() {
      if (adding) firedWhileAdding = true;
      abortListener();
    },
    finish() {
      adding = false;
      return firedWhileAdding;
    },
  };
}

export default createAbortCoordination;
