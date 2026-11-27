import {
  fs,
  log,
  createLogger,
  safeSerialize,
  path,
  createPathHelpers,
  pathUrl,
  getCurrentDirname,
  getCurrentFilename,
  resolvePath,
  relativePath,
  fileUrlToPath,
  createSnowflakeGenerator,
  generate,
  snowflake,
  constants as snowflakeConstants,
  createPolicy,
  defaultPolicy,
  redactValue,
  redactHeaders,
  redactText,
  replaceLiteralSecret,
  defaultEvents,
  registerHandlers,
  registerSignals,
} from "../src/index.mjs";
import snowflakeDefault, * as snowflakePackage from "../src/snowflake/index.mjs";
import * as redactPackage from "../src/redact/index.mjs";
import * as errorsPackage from "../src/errors/index.mjs";
import * as logPackage from "../src/log/index.mjs";
import * as pathPackage from "../src/path/index.mjs";
import * as signalsPackage from "../src/signals/index.mjs";
import * as commonPackage from "../src/index.mjs";

test("re-exports the exact dependency API surface", () => {
  const dependencyExports = [
    errorsPackage,
    logPackage,
    pathPackage,
    redactPackage,
    signalsPackage,
    snowflakePackage,
  ].flatMap((dependency) => Object.keys(dependency).filter((key) => key !== "default"));

  expect(Object.keys(commonPackage).sort()).toEqual(
    [...new Set(["fs", ...dependencyExports])].sort(),
  );
});

test("exports the public API", () => {
  expect({
    readFile: typeof fs.readFile,
    logger: typeof log.info,
    createLogger: typeof createLogger,
    safeSerialize: typeof safeSerialize,
    path: typeof path,
    createPathHelpers: typeof createPathHelpers,
    pathUrl: typeof pathUrl,
    getCurrentDirname: typeof getCurrentDirname,
    getCurrentFilename: typeof getCurrentFilename,
    resolvePath: typeof resolvePath,
    relativePath: typeof relativePath,
    fileUrlToPath: typeof fileUrlToPath,
    createSnowflakeGenerator: typeof createSnowflakeGenerator,
    generate: typeof generate,
    registerHandlers: typeof registerHandlers,
    registerSignals: typeof registerSignals,
    defaultEvents: Array.isArray(defaultEvents),
  }).toEqual({
    readFile: "function",
    logger: "function",
    createLogger: "function",
    safeSerialize: "function",
    path: "function",
    createPathHelpers: "function",
    pathUrl: "function",
    getCurrentDirname: "function",
    getCurrentFilename: "function",
    resolvePath: "function",
    relativePath: "function",
    fileUrlToPath: "function",
    createSnowflakeGenerator: "function",
    generate: "function",
    registerHandlers: "function",
    registerSignals: "function",
    defaultEvents: true,
  });

  expect({
    createLogger: createLogger === logPackage.createLogger,
    log: log === logPackage.log,
    safeSerializeRedact: safeSerialize === redactPackage.safeSerialize,
    path: path === pathPackage.path,
    createPathHelpers: createPathHelpers === pathPackage.createPathHelpers,
    pathUrl: pathUrl === pathPackage.pathUrl,
    getCurrentDirname: getCurrentDirname === pathPackage.getCurrentDirname,
    getCurrentFilename: getCurrentFilename === pathPackage.getCurrentFilename,
    resolvePath: resolvePath === pathPackage.resolvePath,
    relativePath: relativePath === pathPackage.relativePath,
    fileUrlToPath: fileUrlToPath === pathPackage.fileUrlToPath,
    snowflake: snowflake === snowflakeDefault,
    generate: generate === snowflakePackage.generate,
    createSnowflakeGenerator:
      createSnowflakeGenerator === snowflakePackage.createSnowflakeGenerator,
    constants: snowflakeConstants === snowflakePackage.constants,
    packageSnowflake: snowflakePackage.snowflake === snowflakeDefault,
    createPolicy: createPolicy === redactPackage.createPolicy,
    defaultPolicy: defaultPolicy === redactPackage.defaultPolicy,
    redactValue: redactValue === redactPackage.redactValue,
    redactHeaders: redactHeaders === redactPackage.redactHeaders,
    redactText: redactText === redactPackage.redactText,
    replaceLiteralSecret: replaceLiteralSecret === redactPackage.replaceLiteralSecret,
    redactSafeSerialize: safeSerialize === redactPackage.safeSerialize,
    errorsDefaultEvents: defaultEvents === errorsPackage.defaultEvents,
    registerHandlers: registerHandlers === errorsPackage.registerHandlers,
    registerSignals: registerSignals === signalsPackage.registerSignals,
  }).toEqual({
    createLogger: true,
    log: true,
    safeSerializeRedact: true,
    path: true,
    createPathHelpers: true,
    pathUrl: true,
    getCurrentDirname: true,
    getCurrentFilename: true,
    resolvePath: true,
    relativePath: true,
    fileUrlToPath: true,
    snowflake: true,
    generate: true,
    createSnowflakeGenerator: true,
    constants: true,
    packageSnowflake: true,
    createPolicy: true,
    defaultPolicy: true,
    redactValue: true,
    redactHeaders: true,
    redactText: true,
    replaceLiteralSecret: true,
    redactSafeSerialize: true,
    errorsDefaultEvents: true,
    registerHandlers: true,
    registerSignals: true,
  });
});

test("creates decimal string IDs through the common API", () => {
  const createId = createSnowflakeGenerator({
    epoch: 0,
    workerId: 1,
    processId: 2,
    now: () => 1,
  });

  expect(createId()).toMatch(/^\d+$/);
});

test("redacts text, objects, and headers through the common API", () => {
  const policy = createPolicy({ keys: [...defaultPolicy.keys, "sessionId"] });

  expect(redactText("sessionId=example-value", { keys: ["sessionId"], marker: "[HIDDEN]" })).toBe(
    "sessionId=[HIDDEN]",
  );
  expect(redactValue({ sessionId: "example-value" }, policy)).toEqual({
    sessionId: "[REDACTED]",
  });
  expect(redactHeaders({ Authorization: "Bearer example-token" })).toEqual({
    Authorization: "[REDACTED]",
  });
  expect(replaceLiteralSecret("token=example-secret", "example-secret")).toBe("token=[REDACTED]");
});

test("exports redaction APIs from the common package entry point", () => {
  expect(createPolicy).toEqual(expect.any(Function));
  expect(defaultPolicy.keys.has("token")).toBe(true);
  expect(redactHeaders({ authorization: "secret" })).toEqual({ authorization: "[REDACTED]" });
  expect(redactText("token=example-token")).toBe("token=[REDACTED]");
  expect(redactValue({ token: "secret" })).toEqual({ token: "[REDACTED]" });
  expect(replaceLiteralSecret("value=secret", "secret")).toBe("value=[REDACTED]");
  expect(safeSerialize({ count: 1n })).toEqual({ count: "1n" });
});
