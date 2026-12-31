# A Starter’s Guide to Convex

Patrick Schmid, 5EHIF, HTL Spengergasse, 2026/27

The [paper](src/main/asciidoc) covers queries, mutations, subscriptions and transactions in Convex. The [TypeScript examples](examples) run in the terminal.

## Run the examples

Use Node.js 24 and npm. The example functions have no authentication, so use a local deployment with sample data.

```sh
git clone https://github.com/sch220234/starters-guide-convex.git
cd starters-guide-convex/examples
npm ci
npx convex dev
```

If Convex asks you to sign in, choose **Start without an account (run Convex locally)**.

At the **What would you like to configure?** prompt, choose **create a new project** and name it `convex-starter`. Choose **local** if asked where to run it.

At the **Set up Convex AI files?** prompt, type `n` and press Enter. The examples don’t need `AGENTS.md` or agent skills.

If Convex selects a cloud deployment, press Ctrl+C and run `npx convex deployment select local`. If no local deployment exists, run `npx convex deployment create local --select`. Restart `npx convex dev`.

Leave the server running.

In a second terminal, open `examples/` and subscribe to the list of active items.

```sh
npm run watch
```

In a third terminal, run this from `examples/`.

```sh
npx convex run items:add '{"label":"alpha"}'
```

You should see `alpha` appear in the second terminal. To take it off the active list, replace `ID` below with the ID returned by `items:add`.

```sh
npx convex run items:setActive '{"id":"ID","active":false}'
```

## Tests

Run `npm run check` and `npm test` from `examples/`. To test concurrent writes, keep the local server running and run `npm run test:live`.

## Build the PDF

With Java 23 installed, run `./mvnw` from the repository root (`mvnw.cmd` on Windows). The PDF is written to `target/asciidoc/pdf/`.
