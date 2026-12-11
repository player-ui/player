import type { Player } from "@player-ui/player";
import { ContextPlugin } from "./plugin";
import { ContextPluginSymbol } from "./symbols";

/**
 * Returns the existing ContextPlugin or creates and registers a new one.
 */
export function getContextPlugin(player: Player): ContextPlugin {
  const existing = player.findPlugin<ContextPlugin>(ContextPluginSymbol);
  const plugin = existing ?? new ContextPlugin();

  if (!existing) {
    player.registerPlugin(plugin);
  }

  return plugin;
}

/**
 * Flow states that don't clear the current view's entries: a `VIEW` resets
 * them when its view is created, `ACTION` and `FLOW` states pass straight on
 * to another state, and an `END` state keeps them for the flow's history.
 */
export const STATES_KEEPING_VIEW: ReadonlyArray<string> = [
  "VIEW",
  "ACTION",
  "FLOW",
  "END",
];
