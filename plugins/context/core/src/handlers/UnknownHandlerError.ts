/** Thrown when no handler is registered for the requested id. */
export class UnknownHandlerError extends Error {
  readonly id: string;

  constructor(id: string) {
    super(`No handler registered for id "${id}"`);
    this.name = "UnknownHandlerError";
    this.id = id;
  }
}
