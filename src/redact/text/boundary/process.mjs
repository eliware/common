import prepareBoundaryRedaction from "./prepare.mjs";

function processBoundaryRedaction(value, options, processInput) {
  const { secrets, processingLimit, boundary } = prepareBoundaryRedaction(value, options);
  const output = processInput(boundary.input, secrets, processingLimit);
  return boundary.finish(output, options);
}

export default processBoundaryRedaction;
