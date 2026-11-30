import createAbortCoordination from "./coordination.mjs";

const createAbortRegistration = (options) => createAbortCoordination(options);

export default createAbortRegistration;
