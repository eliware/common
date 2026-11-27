function prepareBoundarySecrets(configuredSecrets) {
  const secrets =
    typeof configuredSecrets === "string"
      ? [configuredSecrets]
      : [...(configuredSecrets ?? [])].map(String);
  return { secrets, lookahead: Math.max(0, ...secrets.map((secret) => secret.length)) };
}

export default prepareBoundarySecrets;
