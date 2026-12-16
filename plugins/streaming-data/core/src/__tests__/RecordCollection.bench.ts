import { bench, describe } from "vitest";
import type { BenchOptions } from "vitest";
import { RecordCollection } from "../RecordCollection";
import { item, type Item } from "./StreamingDataPlugin.test";

const SIZES = [10_000, 50_000];
const BATCH = 500;

const itemsOf = (count: number, name?: string): Item[] =>
  Array.from({ length: count }, (_, index) => item(`r${index}`, name));

const batchesOf = (items: Item[]): Item[][] =>
  Array.from({ length: Math.ceil(items.length / BATCH) }, (_, index) =>
    items.slice(index * BATCH, (index + 1) * BATCH),
  );

const collectionOf = (items: Item[]) => {
  const collection = new RecordCollection<Item>(
    "items",
    "itemsStatus",
    ({ id }) => id,
  );
  collection.append(items);
  return collection;
};

describe("record collection benchmarks", () => {
  SIZES.forEach((size) => {
    const items = itemsOf(size);
    const batches = batchesOf(items);

    bench(`append ${size} records in batches of ${BATCH}`, () => {
      const collection = new RecordCollection<Item>(
        "items",
        "itemsStatus",
        ({ id }) => id,
      );
      batches.forEach((batch) => collection.append(batch));
    });

    // Merging the same records again does the same work each time, so one collection serves
    // every iteration.
    let merged: RecordCollection<Item>;
    const changed = itemsOf(BATCH, "changed");
    bench(
      `merge ${BATCH} changed records into ${size}`,
      () => {
        merged.merge(changed, []);
      },
      {
        setup: () => {
          merged = collectionOf(items);
        },
      },
    );

    let shrinking: RecordCollection<Item>;
    const setupRemove: BenchOptions["setup"] = (task) => {
      task.opts.beforeEach = () => {
        shrinking = collectionOf(items);
      };
    };
    bench(
      `remove 1 record from ${size}`,
      () => {
        shrinking.merge([], [`r${size / 2}`]);
      },
      { setup: setupRemove },
    );
  });
});
