function createShutdownState({ setShuttingDown, setShutdownPromise }) {
  return () => {
    let resolve;
    let reject;
    setShuttingDown(true);
    const promise = new Promise((resolvePromise, rejectPromise) => {
      resolve = resolvePromise;
      reject = rejectPromise;
    });
    setShutdownPromise(promise);
    return { promise, resolve, reject };
  };
}

export default createShutdownState;
