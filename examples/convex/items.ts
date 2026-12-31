import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

// tag::add[]
export const add = mutation({
  args: { label: v.string() },
  returns: v.id("items"),
  handler: async (ctx, { label }) => {
    const text = label.trim();
    if (!text) throw new ConvexError("Label is empty");
    return await ctx.db.insert("items", { label: text, active: true });
  },
});
// end::add[]

// tag::get[]
export const get = query({
  args: { id: v.id("items") },
  handler: async (ctx, { id }) => {
    return await ctx.db.get("items", id);
  },
});
// end::get[]

// tag::list[]
export const list = query({
  args: { active: v.boolean() },
  handler: async (ctx, { active }) => {
    return await ctx.db.query("items")
      .withIndex("by_active", q => q.eq("active", active))
      .order("desc")
      .take(5);
  },
});
// end::list[]

// tag::page[]
export const page = query({
  args: { active: v.boolean(), paginationOpts: paginationOptsValidator },
  handler: async (ctx, { active, paginationOpts }) => {
    return await ctx.db.query("items")
      .withIndex("by_active", q => q.eq("active", active))
      .order("desc")
      .paginate(paginationOpts);
  },
});
// end::page[]

// tag::setActive[]
export const setActive = mutation({
  args: { id: v.id("items"), active: v.boolean() },
  returns: v.boolean(),
  handler: async (ctx, { id, active }) => {
    if (!(await ctx.db.get("items", id))) return false;
    await ctx.db.patch("items", id, { active });
    return true;
  },
});
// end::setActive[]

// tag::remove[]
export const remove = mutation({
  args: { id: v.id("items") },
  returns: v.boolean(),
  handler: async (ctx, { id }) => {
    if (!(await ctx.db.get("items", id))) return false;
    await ctx.db.delete("items", id);
    return true;
  },
});
// end::remove[]
