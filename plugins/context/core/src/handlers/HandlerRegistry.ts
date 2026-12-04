import type { ActionHandler, DataHandler } from "./types";
import { UnknownHandlerError } from "./UnknownHandlerError";

type Registration<H> = { owner: string; handler: H };

/**
 * Holds handlers by id. Each id belongs to one owner at a time: registering
 * an id that another owner holds replaces it, and the previous owner no
 * longer holds that id.
 */
export class HandlerRegistry<H extends DataHandler | ActionHandler> {
  private readonly byId = new Map<string, Registration<H>>();
  private readonly idsByOwner = new Map<string, Set<string>>();

  /** Replace everything `owner` registered before with `entries`. */
  register(
    owner: string,
    entries: ReadonlyArray<{ id: string; handler: H }>,
  ): void {
    this.release(owner);

    const ids = new Set<string>();
    for (const { id, handler } of entries) {
      const previous = this.byId.get(id);
      if (previous && previous.owner !== owner) {
        this.dropId(previous.owner, id);
      }

      this.byId.set(id, { owner, handler });
      ids.add(id);
    }

    if (ids.size > 0) {
      this.idsByOwner.set(owner, ids);
    }
  }

  /** Remove the ids `owner` still holds. */
  release(owner: string): void {
    for (const id of this.idsByOwner.get(owner) ?? []) {
      if (this.byId.get(id)?.owner === owner) {
        this.byId.delete(id);
      }
    }
    this.idsByOwner.delete(owner);
  }

  /** Forget that `owner` holds `id`, dropping the owner's set once empty. */
  private dropId(owner: string, id: string): void {
    const ids = this.idsByOwner.get(owner);
    ids?.delete(id);
    if (ids?.size === 0) {
      this.idsByOwner.delete(owner);
    }
  }

  /** Remove every handler from every owner. */
  clear(): void {
    this.byId.clear();
    this.idsByOwner.clear();
  }

  /** Get the handler for `id`, or throw `UnknownHandlerError`. */
  require(id: string): H {
    const registration = this.byId.get(id);
    if (!registration) {
      throw new UnknownHandlerError(id);
    }

    return registration.handler;
  }
}
