function validatePart(value, name, mask) {
  const parsed = BigInt(value);
  if (parsed < 0n || parsed > mask) {
    throw new RangeError(`${name} must be between 0 and ${mask}`);
  }
  return parsed;
}

export default validatePart;
