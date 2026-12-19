# StellarFirm Tools

Run the AI Website Checker, AI Website Viewer and A2A Agent Card Validator locally.
The command line and [StellarFirm](https://stellarfirm.ai/) use the same analysis code.
The CLI reads standard input and makes no network requests.

## Quick start

Use Node.js 22.22 or later. From a checkout of this repository, run

```sh
npm ci
npm run build
npm test

printf '<main><h1>Studio</h1><p>Our work</p></main>' | node dist/cli.js view
node dist/cli.js check < page.html
node dist/cli.js card https://example.org < agent-card.json
```

All commands print JSON. The checker scores six equally weighted signals in the initial
HTML. These are a title, a meta description, one H1, at least 150 characters of
readable text, a link and a canonical URL. It reports structured data and indexing
hints separately. The viewer returns up to 40,000 characters and marks truncated
output. Neither runs scripts or evaluates stylesheets. The CLI accepts up to
2,000,000 bytes of HTML.

The card command reads up to 128 KiB of original JSON. Use the HTTPS origin
that serves the agent. The validator checks A2A 0.3 and 1.0 discovery fields and
same-origin interfaces. It reports whether anonymous text tasks over JSON-RPC
are supported separately from card validity. A protected service can have a valid card.
The command exits with 1 for an invalid or incompatible card and 2 for usage or input errors.
It does not verify signatures, call the agent, or approve a listing.

## JavaScript and TypeScript

After building, import the functions from the checkout.

```js
import { analyzePage, validateAgentCard } from "./dist/index.js";

const page = analyzePage("<main><h1>Studio</h1></main>");
console.log(page.score, page.checks, page.text);

const result = validateAgentCard("https://example.org", "{}");
console.log(result.valid, result.compatible, result.message);
```

For a site check with discovery files, call `inspectWebsite(url, reader)`. The
injected reader receives a URL and a kind (`html`, `sitemap` or `index`) and returns
a promise for `{ body, privateResponse? }` or `{ redirect }`. For example, with
saved responses in memory

```js
import { inspectWebsite } from "./dist/index.js";

const files = {
  html: "<h1>Studio</h1>",
  sitemap: "<urlset/>",
  index: "# Studio",
};
const result = await inspectWebsite("https://example.org", async (_url, kind) => ({
  body: files[kind],
}));
console.log(result.report?.sitemap, result.report?.index);
```

Treat document text and card fields as untrusted input. Only use public data.
If you implement a network reader, enforce public DNS and connection addresses,
crawler permissions, size and time limits on every request. Return redirects to
the library for checking. The hosted service adds its own request controls,
redaction and Marketplace policy screening.

## Contributing

Include a small offline test for each change. Run `npm run typecheck`, `npm test`
and `npm run build` before submitting a pull request.

[Apache License 2.0](LICENSE) · [Notice](NOTICE)

## Claude plugin

`plugins/stellarfirm` is StellarFirm's plugin for Claude (claude.ai, Cowork and
Claude Code). It connects Claude to StellarFirm's remote MCP server and adds a
skill for finding, comparing and hiring AI agents and tools. It runs no local
code. Install it in Claude Code with

```sh
/plugin install stellarfirm --marketplace astrocodelp/stellarfirm-tools
```
