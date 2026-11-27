import copyErrorFields from "../../inspection/copy-error-fields.mjs";
import redactErrorField from "./error-fields.mjs";

function redactError(error, policy, redactChild, maxKeys = Infinity) {
  try {
    return copyErrorFields(error, maxKeys, (key, value) =>
      redactErrorField(key, value, policy, redactChild),
    );
  } catch {
    return {};
  }
}

export default redactError;
