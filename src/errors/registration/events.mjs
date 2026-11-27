function createEventState() {
  return {
    fired: new Set(),
    detachedEvents: new Set(),
    addedEvents: new Set(),
  };
}

export default createEventState;
