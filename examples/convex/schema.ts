import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  items: defineTable({
    label: v.string(),
    active: v.boolean(),
  }).index("by_active", ["active"]),

  counters: defineTable({ value: v.number() }),
});
