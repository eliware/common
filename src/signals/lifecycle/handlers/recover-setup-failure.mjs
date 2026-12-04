import rollbackHandlers from "./rollback.mjs";
import attachFailure from "../../../errors/failure.mjs";

function recoverHandlerSetup({ error, processObj, listeners, beforeExitListener }) {
  const recovery = rollbackHandlers(processObj, listeners, beforeExitListener);
  try {
    recovery.removeHandlers();
  } catch (cleanupError) {
    attachFailure(error, "cleanupError", cleanupError);
    attachFailure(error, "registration", recovery);
  }
  throw error;
}

export default recoverHandlerSetup;
