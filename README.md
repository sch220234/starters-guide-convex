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

If prompted, choose **Start without an account**. Leave the server running.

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
