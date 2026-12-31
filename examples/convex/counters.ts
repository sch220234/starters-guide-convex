import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
  args: {},
  returns: v.id("counters"),
  handler: async ctx => await ctx.db.insert("counters", { value: 0 }),
});

export const read = query({
  args: { id: v.id("counters") },
  handler: async (ctx, { id }) => {
    const row = await ctx.db.get("counters", id);
    return row?.value ?? null;
  },
});

// tag::increment[]
export const increment = mutation({
  args: { id: v.id("counters") },
  handler: async (ctx, { id }) => {
    const row = await ctx.db.get("counters", id);
    if (!row) throw new Error("Missing counter");
    const value = row.value + 1;
    await ctx.db.patch("counters", id, { value });
    return value;
  },
});
// end::increment[]

export const remove = mutation({
  args: { id: v.id("counters") },
  handler: async (ctx, { id }) => {
    if (!(await ctx.db.get("counters", id))) return false;
    await ctx.db.delete("counters", id);
    return true;
  },
});
