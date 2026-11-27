export type ProcessEvent = "uncaughtException" | "unhandledRejection" | "warning";
export declare const defaultEvents: readonly ProcessEvent[];
export type ProcessListener = (...args: unknown[]) => void;
export interface Logger {
  error(message: string, metadata: unknown): unknown;
  warn(message: string, metadata: unknown): unknown;
  debug(message: string): unknown;
}
export type ProcessLike = {
  on(event: ProcessEvent, listener: ProcessListener): unknown;
  off(event: ProcessEvent, listener: ProcessListener): unknown;
  listeners(event: ProcessEvent): ProcessListener[];
  once?(event: ProcessEvent, listener: (...args: any[]) => void): unknown;
};
export interface RegisterHandlersOptions {
  processObj?: ProcessLike;
  log?: Logger;
  events?: ProcessEvent[];
  once?: boolean;
  signal?: AbortSignal;
}
export interface RegisteredHandlers {
  readonly ready: boolean;
  readonly removed: boolean;
  removeHandlers(): void;
}
export declare function registerHandlers(options?: RegisterHandlersOptions): RegisteredHandlers;
export default registerHandlers;
