import type {
  BindingParser,
  DataModelOptions,
  Player,
  PlayerPlugin,
} from "@player-ui/player";
import { defineContextKey } from "./key";
import { StateContextPluginSymbol } from "./symbols";
import { getContextPlugin, STATES_KEEPING_VIEW } from "./utils";
import { createGetDataAction } from "./createGetDataAction";
import { createGetValidationAction } from "./createGetValidationAction";
import { toContextValidation } from "./toContextValidation";
import type { ContextKey } from "./types";

/** Set a single binding in the Player data model. */
export type SetDataAction = (binding: string, value: unknown) => void;

/**
 * Read a binding from the Player data model. The binding string goes through
 * the player's binding parser, and default values and formatting apply per
 * `options`.
 */
export type GetDataAction = (
  binding: string,
  options?: DataModelOptions,
) => unknown;

/** Transition the running flow using the given transition value. */
export type TransitionAction = (transition: string) => void;

/** A single validation, projected to its serializable fields. */
export type ContextValidation = {
  severity: "error" | "warning";
  message: string;
  displayTarget?: "page" | "section" | "field";
  blocking?: boolean | "once";
};

/** Validation state for the running view, keyed by binding. */
export type ValidationContext = {
  /** Whether the view has no blocking validations (derived, no side effects). */
  canTransition: boolean;
  /** Active validations per binding string. */
  byBinding: Record<string, ReadonlyArray<ContextValidation>>;
};

/**
 * Read the active validations for a binding. The binding string goes through
 * the player's binding parser; returns an empty array when there are none.
 */
export type GetValidationAction = (
  binding: string,
) => ReadonlyArray<ContextValidation>;

/** Identifier of the currently-running flow. */
export const flowIdContextKey: ContextKey<string> = defineContextKey<string>(
  "player.flow.id",
  "Identifier of the running flow",
);

/** Name of the current FSM state within the running flow. */
export const flowStateContextKey: ContextKey<string> = defineContextKey<string>(
  "player.flow.state",
  "Name of the current FSM state in the running flow",
);

/** Identifier of the view currently resolved by the ViewController. */
export const viewIdContextKey: ContextKey<string> = defineContextKey<string>(
  "player.view.id",
  "Identifier of the currently-resolved view",
);

/** Full resolved view object for the current FSM state. */
export const viewContextKey: ContextKey<unknown> = defineContextKey<unknown>(
  "player.view",
  "Full resolved view object for the current FSM state",
);

/** Full data model tree for the running flow. */
export const dataContextKey: ContextKey<unknown> = defineContextKey<unknown>(
  "player.data",
  "Full data model tree for the running flow",
);

/** Player flow status: not-started, in-progress, completed, or error. */
export const playerStatusContextKey: ContextKey<string> =
  defineContextKey<string>(
    "player.status",
    "Player flow status: not-started, in-progress, completed, or error",
  );

/** Validation state for the running view, keyed by binding. */
export const validationContextKey: ContextKey<ValidationContext> =
  defineContextKey<ValidationContext>(
    "player.validation",
    "Validation state for the running view, keyed by binding",
  );

/**
 * Action entry whose value is a callable that sets a binding in the data
 * model. Read via `ctx.get(setDataActionKey)`; absent until a flow is running.
 */
export const setDataActionKey: ContextKey<SetDataAction> =
  defineContextKey<SetDataAction>(
    "player.data.set",
    "Set a value in the Player data model at the given binding",
  );

/**
 * Action entry whose value is a callable that reads a binding from the data
 * model. Read via `ctx.get(getDataActionKey)`; absent until a flow is running.
 */
export const getDataActionKey: ContextKey<GetDataAction> =
  defineContextKey<GetDataAction>(
    "player.data.get",
    "Read a value from the Player data model at the given binding",
  );

/**
 * Action entry whose value is a callable that returns the active validations
 * for a binding. Read via `ctx.get(getValidationActionKey)`; absent until a
 * flow is running.
 */
export const getValidationActionKey: ContextKey<GetValidationAction> =
  defineContextKey<GetValidationAction>(
    "player.validation.get",
    "Get the active validations for the given binding",
  );

/**
 * Action entry whose value is a callable that transitions the running flow.
 * Read via `ctx.get(transitionActionKey)`; absent until a flow is running.
 */
export const transitionActionKey: ContextKey<TransitionAction> =
  defineContextKey<TransitionAction>(
    "player.flow.transition",
    "Transition the current flow using the given transition value",
  );

/**
 * Aggregated snapshot composed from every other StateContextPlugin key.
 *
 * Actions are scoped to the construct they operate on — `transition` lives
 * under `flow`, `set` under `data` — rather than in a flat actions bag. Each
 * is bound to the live controller and is absent until a flow is in-progress.
 */
export type PlayerStateContext = {
  /** Always present — "not-started" before a flow has ever started. */
  status: string;
  /** Absent until a flow has started. */
  flow?: {
    id?: string;
    state?: string;
    /** Transition the running flow (e.g. 'Next'). */
    transition?: TransitionAction;
  };
  /** Absent until a view has resolved. */
  view?: {
    id?: string;
    resolved?: unknown;
  };
  /** Absent until a data controller is bound. */
  data?: {
    /** Full data model tree for the running flow. */
    model?: unknown;
    /** Set a value in the data model at the given binding. */
    set?: SetDataAction;
    /** Read a value from the data model at the given binding. */
    get?: GetDataAction;
  };
  /** Validation state for the running view, keyed by binding. Absent while no
   * view is active (so `get` is absent too; read `getValidationActionKey`
   * directly in that case). */
  validation?: ValidationContext & {
    /** Get the active validations for the given binding. */
    get?: GetValidationAction;
  };
};

/**
 * Single roll-up key that aggregates every other [[StateContextPlugin]] entry
 * into one object. Backed by a transform — reading recomputes from the latest
 * source values, and subscribers fire whenever any source updates.
 */
export const playerStateContextKey: ContextKey<PlayerStateContext> =
  defineContextKey<PlayerStateContext>(
    "player.state",
    "Aggregated snapshot of every Player runtime context entry",
  );

/**
 * A consumer plugin that mirrors Player runtime state into the ContextPlugin
 * store. Registers a small, opinionated set of context entries (flow id,
 * current FSM state, view id, full view, data model, status) so external
 * automation/devtools can observe the running Player without tapping every
 * controller hook themselves.
 *
 * Auto-registers a [[ContextPlugin]] if one isn't already on the player.
 */
export class StateContextPlugin implements PlayerPlugin {
  name = "state-context";

  static Symbol: symbol = StateContextPluginSymbol;
  public readonly symbol: symbol = StateContextPlugin.Symbol;

  apply(player: Player) {
    // Another instance already mirrors state into the store; doing it again
    // would only duplicate every write.
    const existing = player.findPlugin<StateContextPlugin>(
      StateContextPluginSymbol,
    );
    if (existing !== undefined && existing !== this) {
      return;
    }

    const ctx = getContextPlugin(player);

    // The validation controller for the running flow, captured so data/view
    // updates can re-publish a passive (side-effect-free) validation snapshot.
    type ValidationControllerLike = Parameters<
      Parameters<typeof player.hooks.validationController.tap>[1]
    >[0];
    let validationController: ValidationControllerLike | undefined;
    // False while the flow is in a state without a view (e.g. EXTERNAL).
    let viewActive = false;
    // The player's binding parser, captured so string bindings handed to the
    // get actions resolve exactly as they do in the view and data flow.
    let bindingParser: BindingParser | undefined;

    const publishValidation = () => {
      if (!validationController || !viewActive) return;
      const byBinding: Record<string, ReadonlyArray<ContextValidation>> = {};
      let canTransition = true;
      validationController.getBindings().forEach((binding) => {
        const all =
          validationController!.getValidationForBinding(binding)?.getAll() ??
          [];
        if (all.length === 0) return;
        byBinding[binding.asString()] = all.map(toContextValidation);
        if (all.some((v) => v.blocking)) {
          canTransition = false;
        }
      });
      ctx.set(validationContextKey, { canTransition, byBinding });
    };

    ctx.register(flowIdContextKey);
    ctx.register(flowStateContextKey);
    ctx.register(viewIdContextKey);
    ctx.register(viewContextKey);
    ctx.register(dataContextKey);
    ctx.register(playerStatusContextKey);
    ctx.register(validationContextKey);
    ctx.register(setDataActionKey);
    ctx.register(getDataActionKey);
    ctx.register(getValidationActionKey);
    ctx.register(transitionActionKey);

    // Player's own state is synchronously "not-started" from construction —
    // seed it eagerly so `status` is always present, unlike the other
    // sources, which only populate once a flow actually starts.
    ctx.set(playerStatusContextKey, player.getState().status);

    ctx.registerTransform(playerStateContextKey, {
      sources: [
        flowIdContextKey,
        flowStateContextKey,
        viewIdContextKey,
        viewContextKey,
        dataContextKey,
        playerStatusContextKey,
        validationContextKey,
        setDataActionKey,
        getDataActionKey,
        getValidationActionKey,
        transitionActionKey,
      ],
      compute: (read) => {
        const flowId = read(flowIdContextKey);
        const flowState = read(flowStateContextKey);
        const transition = read(transitionActionKey);
        const viewId = read(viewIdContextKey);
        const viewResolved = read(viewContextKey);
        const dataModel = read(dataContextKey);
        const setData = read(setDataActionKey);
        const getData = read(getDataActionKey);
        const getValidation = read(getValidationActionKey);
        const validation = read(validationContextKey);

        return {
          // Always present — seeded eagerly above and kept live by the
          // `player.hooks.state` tap below.
          status: read(playerStatusContextKey) ?? "not-started",
          flow:
            flowId !== undefined ||
            flowState !== undefined ||
            transition !== undefined
              ? { id: flowId, state: flowState, transition }
              : undefined,
          view:
            viewId !== undefined || viewResolved !== undefined
              ? { id: viewId, resolved: viewResolved }
              : undefined,
          data:
            dataModel !== undefined ||
            setData !== undefined ||
            getData !== undefined
              ? { model: dataModel, set: setData, get: getData }
              : undefined,
          validation: validation
            ? { ...validation, get: getValidation }
            : undefined,
        };
      },
    });

    player.hooks.onStart.tap(this.name, (flow) => {
      if (flow?.id) {
        ctx.set(flowIdContextKey, flow.id);
      }
    });

    player.hooks.state.tap(this.name, (state) => {
      ctx.set(playerStatusContextKey, state.status);
    });

    player.hooks.flowController.tap(this.name, (flowController) => {
      // Bind to the concrete controller instance for the running flow.
      const transition: TransitionAction = (value) =>
        flowController.transition(value);
      ctx.set(transitionActionKey, transition);

      flowController.hooks.flow.tap(this.name, (flowInstance) => {
        // A state without a view (e.g. one the host handles) leaves nothing
        // on screen: drop the previous view's entries.
        flowInstance.hooks.transition.tap(this.name, (_from, to) => {
          if (!STATES_KEEPING_VIEW.includes(to.value.state_type)) {
            viewActive = false;
            ctx.delete(viewIdContextKey);
            ctx.delete(viewContextKey);
            ctx.delete(validationContextKey);
          }
        });

        const recordState = () => {
          const name = flowInstance.currentState?.name;
          if (name) {
            ctx.set(flowStateContextKey, name);
          }
        };
        recordState();
        flowInstance.hooks.afterTransition.tap(this.name, recordState);
      });
    });

    player.hooks.bindingParser.tap(this.name, (parser) => {
      bindingParser = parser;
    });

    player.hooks.validationController.tap(this.name, (vc) => {
      validationController = vc;
      // The parser hook always fires before the validation controller hook;
      // the guard only narrows the type.
      if (bindingParser) {
        ctx.set(
          getValidationActionKey,
          createGetValidationAction(vc, bindingParser),
        );
      }
      publishValidation();
    });

    player.hooks.viewController.tap(this.name, (viewController) => {
      viewController.hooks.view.tap(this.name, (view) => {
        viewActive = true;
        const id = view.initialView?.id;
        if (id) {
          ctx.set(viewIdContextKey, id);
        }
        view.hooks.onUpdate.tap(this.name, (resolved) => {
          ctx.set(viewContextKey, resolved);
          if (resolved?.id) {
            ctx.set(viewIdContextKey, resolved.id);
          }
          // Validation resets per view; re-publish for the resolved view.
          publishValidation();
        });
      });
    });

    player.hooks.dataController.tap(this.name, (dataController) => {
      // Bind the set-data action to this concrete controller instance.
      const setData: SetDataAction = (binding, value) => {
        dataController.set([[binding, value]]);
      };
      ctx.set(setDataActionKey, setData);
      ctx.set(getDataActionKey, createGetDataAction(dataController));

      const publish = () => {
        ctx.set(dataContextKey, dataController.serialize());
        // Validation re-evaluates on data change.
        publishValidation();
      };
      dataController.hooks.onUpdate.tap(this.name, publish);
      publish();
    });
  }
}

/**
 * Returns the existing StateContextPlugin or creates and registers a new one.
 * Plugins that read its entries can call this instead of requiring the host to
 * register it.
 */
export function getStateContextPlugin(player: Player): StateContextPlugin {
  const existing = player.findPlugin<StateContextPlugin>(
    StateContextPluginSymbol,
  );
  const plugin = existing ?? new StateContextPlugin();

  if (!existing) {
    player.registerPlugin(plugin);
  }

  return plugin;
}
