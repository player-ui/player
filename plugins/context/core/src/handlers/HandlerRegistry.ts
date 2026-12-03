import type { Handler, HandlerEntry } from "./types";
import { UnknownHandlerError } from "./UnknownHandlerError";

type Registration = { owner: string; handler: Handler };

/**
 * Holds handlers by id. Each id belongs to one owner at a time: registering
 * an id that another owner holds replaces it, and the previous owner no
 * longer holds that id.
 */
export class HandlerRegistry {
  private readonly byId = new Map<string, Registration>();
  private readonly idsByOwner = new Map<string, Set<string>>();

  /** Replace everything `owner` registered before with `entries`. */
  register(owner: string, entries: ReadonlyArray<HandlerEntry>): void {
    this.release(owner);

    const ids = new Set<string>();
    entries.forEach(({ id, handler }) => {
      const previous = this.byId.get(id);
      if (previous && previous.owner !== owner) {
        this.idsByOwner.get(previous.owner)?.delete(id);
      }

      this.byId.set(id, { owner, handler });
      ids.add(id);
    });

    this.idsByOwner.set(owner, ids);
  }

  /** Remove the ids `owner` still holds. */
  release(owner: string): void {
    this.idsByOwner.get(owner)?.forEach((id) => {
      if (this.byId.get(id)?.owner === owner) {
        this.byId.delete(id);
      }
    });
    this.idsByOwner.delete(owner);
  }

  clear(): void {
    this.byId.clear();
    this.idsByOwner.clear();
  }

  /** Get the handler for `id`, or throw `UnknownHandlerError`. */
  require(id: string): Handler {
    const registration = this.byId.get(id);
    if (!registration) {
      throw new UnknownHandlerError(id);
    }

    return registration.handler;
  }
}
