import { strict as assert } from "node:assert";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../convex/_generated/api.js";

const url = process.env.VITE_CONVEX_URL ?? process.env.CONVEX_URL;
if (!url) throw new Error("Start npx convex dev first.");
assert(["localhost", "127.0.0.1", "[::1]"].includes(new URL(url).hostname),
  "Run this test only on a local Convex deployment.");
const a = new ConvexHttpClient(url);
const b = new ConvexHttpClient(url);
const { create, increment, read, remove } = api.counters;
const rounds = 20;
for (let i = 0; i < rounds; i++) {
  const id = await a.mutation(create, {});
  try {
    assert.equal(await a.query(read, { id }), 0);
    // tag::parallel[]
    const results = await Promise.all([
      a.mutation(increment, { id }),
      b.mutation(increment, { id }),
    ]);
    assert.deepEqual(results.sort(), [1, 2]);
    assert.equal(await a.query(read, { id }), 2);
    // end::parallel[]
  } finally {
    await a.mutation(remove, { id });
  }
}
console.log(rounds + "/" + rounds + " rounds passed. Final value in each round: 2.");
