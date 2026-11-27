import prepareBoundaryInput from "./input.mjs";
import prepareBoundarySecrets from "./secrets.mjs";
import createBoundaryRedaction from "./redaction.mjs";

function prepareBoundaryRedaction(value, options) {
  const { input, maxLength } = prepareBoundaryInput(value, options.maxOutputLength);
  const { secrets, lookahead } = prepareBoundarySecrets(options.secrets);
  const processingLimit = maxLength + lookahead;
  return {
    secrets,
    processingLimit,
    boundary: createBoundaryRedaction(input, maxLength, processingLimit),
  };
}

export default prepareBoundaryRedaction;
