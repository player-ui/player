import type { BindingInstance } from "@player-ui/player";
import type { RecordCollection } from "./RecordCollection";
import type {
  CollectionSourceDeclaration,
  CollectionStatus,
  RecordSource,
} from "./types";

/** One load of a collection: the params it resolved, and how to cancel it */
export interface ActiveLoad {
  params: Readonly<Record<string, unknown>>;
  paramsKey: string;
  controller: AbortController;
  /** Keys saved or removed while the load runs; its later batches hold older copies of them */
  savedKeys: Set<string>;
}

/** A collection's records, kept across flows */
export interface KeptCollection {
  readonly collection: RecordCollection<object>;
  /** The params of the last load that finished without failing or being cancelled */
  completedParams?: string;
  /** The backend may no longer match the records, such as after a save whose outcome is unknown */
  untrusted: boolean;
}

/** Whether a load with these params can serve the kept records instead of calling the source */
export const canServe = (kept: KeptCollection, paramsKey: string): boolean =>
  kept.completedParams === paramsKey && !kept.untrusted;

export const INITIAL_STATUS: CollectionStatus = {
  started: false,
  loading: false,
  completed: false,
  reused: false,
  loadedBatches: 0,
  loadedRecords: 0,
  committing: false,
  untrusted: false,
};

/** The per-flow state of one declared collection, over the records kept across flows */
export class CollectionState {
  readonly binding: BindingInstance;

  readonly declaration: CollectionSourceDeclaration;

  readonly source?: RecordSource<object>;

  readonly kept: KeptCollection;

  private currentStatus: CollectionStatus = INITIAL_STATUS;

  private currentLoad?: ActiveLoad;

  private revisionCount = 0;

  constructor(
    binding: BindingInstance,
    declaration: CollectionSourceDeclaration,
    kept: KeptCollection,
    source?: RecordSource<object>,
  ) {
    this.binding = binding;
    this.declaration = declaration;
    this.kept = kept;
    this.source = source;
  }

  get collection(): RecordCollection<object> {
    return this.kept.collection;
  }

  get status(): CollectionStatus {
    return this.currentStatus;
  }

  get load(): ActiveLoad | undefined {
    return this.currentLoad;
  }

  /** Merges a status change; returns the new status */
  patch(change: Partial<CollectionStatus>): CollectionStatus {
    this.currentStatus = { ...this.currentStatus, ...change };
    return this.currentStatus;
  }

  /** Starts the status over from INITIAL_STATUS, dropping the last load's error and totals */
  reset(change: Partial<CollectionStatus>): CollectionStatus {
    this.currentStatus = { ...INITIAL_STATUS, ...change };
    return this.currentStatus;
  }

  /** Makes `load` the current load, cancelling the one before it */
  begin(load: ActiveLoad): void {
    this.currentLoad?.controller.abort();
    this.currentLoad = load;
  }

  /** A new value for each change notice written to the data model */
  nextRevision(): number {
    this.revisionCount += 1;
    return this.revisionCount;
  }
}
