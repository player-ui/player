/** A handler invoked with a single value, passed through unchanged. */
export type DataHandler = (value: unknown) => unknown;

/** A handler invoked with no arguments. */
export type ActionHandler = () => unknown;

/** A data handler paired with the id it is registered under. */
export type DataHandlerEntry = { id: string; handler: DataHandler };

/** An action handler paired with the id it is registered under. */
export type ActionHandlerEntry = { id: string; handler: ActionHandler };

/** A handler paired with the id it is registered under. Handlers are synchronous. */
export type HandlerEntry = DataHandlerEntry | ActionHandlerEntry;
