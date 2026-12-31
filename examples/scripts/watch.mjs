import { ConvexClient } from "convex/browser";
import { api } from "../convex/_generated/api.js";

const url = process.env.VITE_CONVEX_URL ?? process.env.CONVEX_URL;
if (!url) throw new Error("Start npx convex dev first.");

// tag::watch[]
const client = new ConvexClient(url);
const stop = client.onUpdate(
  api.items.list,
  { active: true },
  rows => console.log(rows.map(row => row.label)),
);
// end::watch[]

process.once("SIGINT", async () => {
  stop();
  await client.close();
});
