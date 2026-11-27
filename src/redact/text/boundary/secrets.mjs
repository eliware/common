const MAX_SECRET_COUNT = 100;
const MAX_SECRET_CHARACTERS = 10_000;

function prepareBoundarySecrets(configuredSecrets) {
  const source =
    typeof configuredSecrets === "string" ? [configuredSecrets] : (configuredSecrets ?? []);
  const secrets = [];
  let totalCharacters = 0;
  for (const value of source) {
    if (secrets.length === MAX_SECRET_COUNT)
      throw new RangeError("secrets must contain no more than 100 values");
    const secret = String(value);
    totalCharacters += secret.length;
    if (totalCharacters > MAX_SECRET_CHARACTERS)
      throw new RangeError("secrets must contain no more than 10000 total characters");
    secrets.push(secret);
  }
  return { secrets, lookahead: Math.max(0, ...secrets.map((secret) => secret.length)) };
}

export default prepareBoundarySecrets;
