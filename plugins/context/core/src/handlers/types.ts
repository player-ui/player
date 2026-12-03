/**
 * A registered handler. Handlers are synchronous and their return value is
 * passed through unchanged.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- needed so DataHandler and ActionHandler are assignable to Handler
export type Handler = (...args: any[]) => unknown;

/** A handler invoked with a single value, passed through unchanged. */
export type DataHandler = (value: unknown) => unknown;

/** A handler invoked with no arguments. */
export type ActionHandler = () => unknown;

/** A handler paired with the id it is registered under. */
export type HandlerEntry = { id: string; handler: Handler };
