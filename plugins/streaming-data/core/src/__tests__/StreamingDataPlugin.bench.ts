import { bench, describe } from "vitest";
import type { BenchOptions } from "vitest";
import type { CollectionStatus } from "..";
import { item, setup, type Item, type Setup } from "./StreamingDataPlugin.test";

const SIZES = [10_000, 50_000];
const BATCH = 500;

const itemsOf = (count: number, name?: string): Item[] =>
  Array.from({ length: count }, (_, index) => item(`r${index}`, name));

/** Resolves once the collection's status passes `done`, checking after each data update */
const whenStatus = (
  test: Setup,
  done: (status: CollectionStatus | undefined) => boolean,
) =>
  new Promise<void>((resolve) => {
    if (done(test.status())) {
      resolve();
      return;
    }
    test.controllers().data.hooks.onUpdate.tap("bench", () => {
      if (done(test.status())) resolve();
    });
  });

/** Queues `items` in batches and ends the load; the source hands them over once a load asks */
const queue = (test: Setup, items: Item[]) => {
  const totalBatches = Math.ceil(items.length / BATCH);
  for (let index = 0; index < totalBatches; index += 1) {
    test.push(items.slice(index * BATCH, (index + 1) * BATCH), totalBatches);
  }
  test.end();
};

const load = (test: Setup) => {
  test.evaluate("loadStreamingData('items')");
  return whenStatus(test, (status) => status?.completed === true);
};

const loaded = async (items: Item[]) => {
  const test = setup();
  queue(test, items);
  await load(test);
  return test;
};

const end = (test: Setup | undefined) => {
  try {
    test?.controllers().flow.transition("Done");
  } catch {
    // The flow already ended.
  }
};

describe("streaming data plugin benchmarks", () => {
  SIZES.forEach((size) => {
    const items = itemsOf(size);

    let loading: Setup | undefined;
    const setupLoad: BenchOptions["setup"] = (task) => {
      task.opts.beforeEach = () => {
        loading = setup();
        queue(loading, items);
      };
      task.opts.afterEach = () => end(loading);
    };
    bench(
      `load ${size} records in batches of ${BATCH}`,
      async () => {
        await load(loading!);
      },
      { setup: setupLoad, throws: true },
    );

    let saving: Setup | undefined;
    const selected = items.slice(0, BATCH).map(({ id }) => id);
    const setupSave: BenchOptions["setup"] = (task) => {
      task.opts.beforeEach = async () => {
        saving = await loaded(items);
        saving.controllers().data.set([["selected", selected]]);
      };
      task.opts.afterEach = () => end(saving);
    };
    bench(
      `save ${BATCH} selected records of ${size}`,
      async () => {
        const test = saving!;
        test.controllers().flow.transition("Rename");
        await whenStatus(
          test,
          (status) =>
            status?.committing === false &&
            status.lastCommit?.outcome === "saved",
        );
      },
      { setup: setupSave, throws: true },
    );

    // Merging the same records again does the same work each time, so one load serves every
    // iteration.
    let merging: Setup | undefined;
    const changed = itemsOf(BATCH, "changed");
    bench(
      `merge ${BATCH} changed records into ${size}`,
      () => {
        merging!.plugin.merge("items", changed);
      },
      {
        setup: async () => {
          merging = await loaded(items);
        },
        teardown: () => end(merging),
        throws: true,
      },
    );
  });
});
