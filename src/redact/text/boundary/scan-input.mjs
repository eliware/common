function prepareBoundaryScanInput(input, maxLength, processingLimit) {
  const inputTruncated = input.length > maxLength;
  return {
    inputTruncated,
    value: inputTruncated ? input.slice(0, processingLimit) : input,
    inputContinues: input.length > processingLimit,
  };
}

export default prepareBoundaryScanInput;
