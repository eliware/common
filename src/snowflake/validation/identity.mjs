import { PROCESS_MASK, WORKER_MASK } from "../constants.mjs";
import validatePart from "./part.mjs";

function validateIdentity(workerId, processId) {
  return {
    worker: validatePart(workerId, "workerId", WORKER_MASK),
    processNumber: validatePart(processId, "processId", PROCESS_MASK),
  };
}

export default validateIdentity;
