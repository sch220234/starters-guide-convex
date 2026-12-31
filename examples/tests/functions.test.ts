import { expect, test } from "vitest";
import { convexTest } from "convex-test";
import { api } from "../convex/_generated/api";
import schema from "../convex/schema";

const modules = import.meta.glob("../convex/**/*.*s");
const { add, get, list, page, setActive, remove } = api.items;

test("no matching items gives an empty array", async () => {
  const t = convexTest(schema, modules);
  expect(await t.query(list, { active: true })).toEqual([]);
});

test("insertion trims a label and sets the default", async () => {
  const t = convexTest(schema, modules);
  const id = await t.mutation(add, { label: "  alpha " });
  expect(await t.query(get, { id })).toMatchObject({
    _id: id, label: "alpha", active: true,
  });
});

test("an empty label produces no write", async () => {
  const t = convexTest(schema, modules);
  await expect(t.mutation(add, { label: "  " })).rejects.toThrow("Label is empty");
  expect(await t.query(list, { active: true })).toEqual([]);
});

test("a string is not a Boolean", async () => {
  const t = convexTest(schema, modules);
  // @ts-expect-error Deliberately test the runtime validator.
  await expect(t.query(list, { active: "false" })).rejects.toThrow();
});

// tag::patch[]
test("a patch changes the query result but keeps the label", async () => {
  const t = convexTest(schema, modules);
  const id = await t.mutation(add, { label: "alpha" });
  await t.mutation(setActive, { id, active: false });
  expect(await t.query(list, { active: true })).toEqual([]);
  const rows = await t.query(list, { active: false });
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({ _id: id, label: "alpha" });
});
// end::patch[]

test("deletion targets an ID even if two labels match", async () => {
  const t = convexTest(schema, modules);
  const id = await t.mutation(add, { label: "x" });
  const other = await t.mutation(add, { label: "x" });
  expect(await t.mutation(remove, { id })).toBe(true);
  expect(await t.query(get, { id })).toBeNull();
  expect(await t.mutation(remove, { id })).toBe(false);
  expect(await t.mutation(setActive, { id, active: false })).toBe(false);
  expect(await t.query(get, { id: other })).toMatchObject({ label: "x" });
});

test("the sixth document is still accessible by ID", async () => {
  const t = convexTest(schema, modules);
  const ids = [];
  for (const label of ["a", "b", "c", "d", "e", "f"]) {
    ids.push(await t.mutation(add, { label }));
  }
  const firstFive = await t.query(list, { active: true });
  expect(firstFive.map(row => row.label)).toEqual(["f", "e", "d", "c", "b"]);
  expect(await t.query(get, { id: ids[0] })).toMatchObject({ label: "a" });
});

test("a cursor continues after the first page", async () => {
  const t = convexTest(schema, modules);
  for (const label of ["a", "b", "c"]) await t.mutation(add, { label });
  const first = await t.query(page, {
    active: true, paginationOpts: { cursor: null, numItems: 2 },
  });
  expect(first.page.map(row => row.label)).toEqual(["c", "b"]);
  expect(first.isDone).toBe(false);
  const next = await t.query(page, {
    active: true, paginationOpts: { cursor: first.continueCursor, numItems: 2 },
  });
  expect(next.page.map(row => row.label)).toEqual(["a"]);
  expect(next.isDone).toBe(true);
});

test("increment returns the stored value", async () => {
  const t = convexTest(schema, modules);
  const { create, increment, read, remove } = api.counters;
  const id = await t.mutation(create, {});
  expect(await t.query(read, { id })).toBe(0);
  expect(await t.mutation(increment, { id })).toBe(1);
  expect(await t.query(read, { id })).toBe(1);
  await t.mutation(remove, { id });
  await expect(t.mutation(increment, { id })).rejects.toThrow("Missing counter");
});
